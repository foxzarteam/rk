"use client";

import { FormEvent, useState } from "react";
import { useRouter } from "next/navigation";

import Text from "@/ui/text";
import Button from "@/ui/button";
import Input from "@/form/input";

export default function SignInForm() {
  const router = useRouter();
  const [error, setError] = useState("");

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const formData = new FormData(event.currentTarget);
    const email = String(formData.get("email") || "").trim();
    const password = String(formData.get("password") || "").trim();

    if (!email || !password) {
      setError("Email and password are required.");
      return;
    }

    setError("");
    router.push("/");
  };

  return (
    <form className="space-y-8" onSubmit={handleSubmit}>
      <div className="space-y-8">
        <div className="border-b border-[#E8ECEF] pb-2 focus-within:border-[#141718]">
          <Input
            intent="secondary"
            type="email"
            name="email"
            placeholder="Email address"
            required
          />
        </div>
        <div className="border-b border-[#E8ECEF] pb-2 focus-within:border-[#141718]">
          <Input
            intent="secondary"
            type="password"
            name="password"
            placeholder="Password"
            required
          />
        </div>
        <div className="flex items-center justify-between">
          <label className="flex items-center gap-3">
            <input
              type="checkbox"
              name="remember"
              className="h-6 w-6 rounded-md border border-[#6C7275]"
            />
            <Text color="gray" size="xs" className="md:text-sm">
              Remember me
            </Text>
          </label>

          <Text
            weight={600}
            size="xs"
            color="black/800"
            className="md:text-sm"
          >
            Forgot password?
          </Text>
        </div>
      </div>

      {error ? (
        <p className="font-inter text-sm text-red-600">{error}</p>
      ) : null}

      <Button type="submit" width="full" className="py-2.5">
        Sign In
      </Button>
    </form>
  );
}
