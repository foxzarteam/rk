"use client";

import { FormEvent, useState } from "react";
import { Check, MessageSquareText, Minus, Plus } from "lucide-react";

import Input from "@/form/input";
import Button from "@/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogTitle,
} from "@/ui/dialog";
import { cn } from "@/lib/utils";

const fieldClassName = "w-full min-w-0";

type EnquiryButtonProps = {
  className?: string;
  productName?: string;
  showQuantity?: boolean;
  defaultQuantity?: number;
  description?: string;
  showIcon?: boolean;
};

export default function EnquiryButton({
  className,
  productName,
  showQuantity = false,
  defaultQuantity = 1,
  description,
  showIcon = false,
}: EnquiryButtonProps) {
  const [formOpen, setFormOpen] = useState(false);
  const [successOpen, setSuccessOpen] = useState(false);
  const [quantity, setQuantity] = useState(Math.max(1, defaultQuantity));

  const handleFormOpenChange = (open: boolean) => {
    if (open) setQuantity(Math.max(1, defaultQuantity));
    setFormOpen(open);
  };

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    event.currentTarget.reset();
    setQuantity(Math.max(1, defaultQuantity));
    setFormOpen(false);
    setSuccessOpen(true);
  };

  const descriptionText =
    description ??
    (productName
      ? `Fill in your details and we will contact you about ${productName}.`
      : "Fill in your details and we will contact you about the items in your cart.");

  return (
    <>
      <button
        type="button"
        onClick={() => handleFormOpenChange(true)}
        className={cn(
          "block w-full rounded-lg bg-[#0B3D91] px-6 py-2.5 text-center font-inter text-lg font-medium text-white hover:bg-[#082F73]",
          className,
        )}
      >
        {showIcon && <MessageSquareText className="h-4 w-4 shrink-0" aria-hidden="true" />}
        Send Enquiry
      </button>

      <Dialog open={formOpen} onOpenChange={handleFormOpenChange}>
        <DialogContent className="z-[140] grid-cols-[minmax(0,1fr)] max-h-[calc(100dvh-2rem)] w-[calc(100%-2rem)] max-w-[480px] gap-0 overflow-y-auto overflow-x-hidden rounded-xl border-0 border-t-4 border-t-[#0B3D91] bg-white p-6 shadow-2xl sm:p-8 [&>button]:z-10">
          <DialogTitle className="font-poppins text-2xl font-medium text-[#141718]">
            Send Enquiry
          </DialogTitle>
          <DialogDescription className="mt-2 font-inter text-sm leading-relaxed text-[#6C7275]">
            {descriptionText}
          </DialogDescription>

          <form className="mt-6 space-y-4" onSubmit={handleSubmit}>
            {productName && (
              <input type="hidden" name="product" value={productName} />
            )}

            <label className="block space-y-1.5">
              <span className="font-inter text-sm font-medium text-[#141718]">
                Name
              </span>
              <Input
                name="name"
                placeholder="Your name"
                required
                autoComplete="name"
                className={fieldClassName}
              />
            </label>

            <label className="block space-y-1.5">
              <span className="font-inter text-sm font-medium text-[#141718]">
                Mobile number
              </span>
              <Input
                name="mobile"
                type="tel"
                inputMode="numeric"
                placeholder="10-digit mobile number"
                required
                pattern="[6-9][0-9]{9}"
                title="Enter a valid 10-digit mobile number"
                maxLength={10}
                autoComplete="tel"
                className={fieldClassName}
              />
            </label>

            <label className="block space-y-1.5">
              <span className="font-inter text-sm font-medium text-[#141718]">
                Location
              </span>
              <Input
                name="location"
                placeholder="Your city or area"
                required
                autoComplete="address-level2"
                className={fieldClassName}
              />
            </label>

            {showQuantity && (
              <div className="space-y-1.5">
                <label
                  htmlFor="enquiry-quantity"
                  className="block font-inter text-sm font-medium text-[#141718]"
                >
                  Quantity
                </label>
                <div className="flex items-stretch gap-2">
                  <button
                    type="button"
                    aria-label="Decrease quantity"
                    disabled={quantity <= 1}
                    onClick={() => setQuantity((value) => Math.max(1, value - 1))}
                    className="flex w-11 shrink-0 items-center justify-center rounded-md bg-[#DC2626] text-white transition-colors hover:bg-[#B91C1C] disabled:cursor-not-allowed disabled:opacity-50"
                  >
                    <Minus className="h-5 w-5" strokeWidth={2.5} aria-hidden="true" />
                  </button>
                  <Input
                    id="enquiry-quantity"
                    name="quantity"
                    type="number"
                    inputMode="numeric"
                    min={1}
                    step={1}
                    value={quantity}
                    onChange={(event) => {
                      const next = Number.parseInt(event.target.value, 10);
                      setQuantity(Number.isNaN(next) ? 1 : Math.max(1, next));
                    }}
                    placeholder="Required quantity"
                    required
                    className="min-w-0 flex-1 text-center text-[#141718] [appearance:textfield] [&::-webkit-inner-spin-button]:appearance-none [&::-webkit-outer-spin-button]:appearance-none"
                  />
                  <button
                    type="button"
                    aria-label="Increase quantity"
                    onClick={() => setQuantity((value) => value + 1)}
                    className="flex w-11 shrink-0 items-center justify-center rounded-md bg-[#16A34A] text-white transition-colors hover:bg-[#15803D]"
                  >
                    <Plus className="h-5 w-5" strokeWidth={2.5} aria-hidden="true" />
                  </button>
                </div>
              </div>
            )}

            <label className="block space-y-1.5">
              <span className="font-inter text-sm font-medium text-[#141718]">
                Requirement
              </span>
              <textarea
                name="requirement"
                required
                placeholder={
                  productName
                    ? `Tell us what you need for ${productName}`
                    : "Tell us what you need"
                }
                className="min-h-[110px] w-full rounded-md border border-[#CBCBCB] px-4 py-2 font-inter text-base font-normal text-[#6C7275] outline-none placeholder:text-[#6C7275] placeholder:opacity-100 focus:text-[#141718]"
              />
            </label>

            <Button type="submit" width="full" className="py-2.5">
              Submit Enquiry
            </Button>
          </form>
        </DialogContent>
      </Dialog>

      <Dialog open={successOpen} onOpenChange={setSuccessOpen}>
        <DialogContent className="z-[140] w-[calc(100%-2rem)] max-w-[420px] gap-0 rounded-xl border-0 border-t-4 border-t-[#0B3D91] bg-white p-8 text-center shadow-2xl [&>button]:z-10">
          <div className="mx-auto mb-5 flex h-16 w-16 items-center justify-center rounded-full bg-[#FFDE21] ring-8 ring-[#FFDE21]/15">
            <Check className="h-8 w-8 text-[#141718]" strokeWidth={2.5} />
          </div>
          <DialogTitle className="font-poppins text-2xl font-medium text-[#141718]">
            Enquiry sent
          </DialogTitle>
          <DialogDescription className="mt-3 font-inter text-base leading-relaxed text-[#6C7275]">
            Thank you for your enquiry. We will get in touch with you soon.
          </DialogDescription>
          <Button
            type="button"
            width="full"
            className="mt-6 py-2.5"
            onClick={() => setSuccessOpen(false)}
          >
            Done
          </Button>
        </DialogContent>
      </Dialog>
    </>
  );
}
