"use client";

import { useRouter, useSearchParams } from "next/navigation";
import { ChevronDown } from "lucide-react";

import Text from "@/ui/text";
import {
  Select,
  SelectContent,
  SelectIcon,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/ui/select";
import { cn } from "@/lib/utils";
import { categories } from "@/lib/categories";

const options = [
  { value: "all", text: "All Categories" },
  ...categories.map((category) => ({
    value: category.slug,
    text: category.name,
  })),
];

export default function ShopCategorySelect() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const current = searchParams.get("category") ?? "all";

  return (
    <div className="w-full space-y-2">
      <Text size="sm" weight={600} color="gray" transform="uppercase">
        categories
      </Text>

      <Select
        value={options.some((option) => option.value === current) ? current : "all"}
        onValueChange={(value) => {
          router.push(value === "all" ? "/shop" : `/shop?category=${value}`);
        }}
      >
        <SelectTrigger
          className={cn(
            "group",
            "h-auto",
            "rounded-lg",
            "border-2 border-[#6C7275]",
            "p-2 pl-4",
            "font-inter font-semibold",
            "text-sm text-[#141718]",
            "focus:ring-0 focus:ring-offset-0",
          )}
        >
          <SelectValue />

          <SelectIcon asChild>
            <ChevronDown
              color="#6C7275"
              className="h-6 w-6 transition-transform duration-200 group-data-[state=open]:rotate-180"
            />
          </SelectIcon>
        </SelectTrigger>

        <SelectContent className="rounded-xl">
          {options.map((category) => (
            <SelectItem
              key={category.value}
              value={category.value}
              className={cn(
                "cursor-pointer",
                "rounded-lg",
                "p-2",
                "font-inter font-normal",
                "text-sm text-[#6C7275]",
                "focus:bg-[#F3F5F7] focus:text-[#141718]",
                "data-[state=checked]:font-semibold data-[state=checked]:text-[#141718]",
              )}
            >
              {category.text}
            </SelectItem>
          ))}
        </SelectContent>
      </Select>
    </div>
  );
}
