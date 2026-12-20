"use client";

import { FormEvent, useState } from "react";
import { Check } from "lucide-react";

import Input from "@/form/input";
import Button from "@/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogTitle,
} from "@/ui/dialog";

export default function ContactForm() {
  const [open, setOpen] = useState(false);

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    event.currentTarget.reset();
    setOpen(true);
  };

  return (
    <>
      <form
        className="space-y-6 rounded-md border border-[#6C7275] p-6"
        onSubmit={handleSubmit}
      >
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 sm:gap-6">
          <Input
            name="name"
            placeholder="Your name"
            required
            autoComplete="name"
            className="w-full min-w-0"
          />
          <Input
            name="email"
            type="email"
            placeholder="Email address"
            required
            autoComplete="email"
            className="w-full min-w-0"
          />
        </div>
        <textarea
          name="message"
          required
          placeholder="Your message"
          className="min-h-[140px] w-full rounded-md border border-[#CBCBCB] px-4 py-2 font-inter text-base font-normal text-[#6C7275] outline-none placeholder:text-[#6C7275] placeholder:opacity-100 focus:text-[#141718]"
        />
        <Button type="submit" width="full" className="py-2.5">
          Send Message
        </Button>
      </form>

      <Dialog open={open} onOpenChange={setOpen}>
        <DialogContent className="z-[140] w-[calc(100%-2rem)] max-w-[420px] gap-0 rounded-xl border-0 border-t-4 border-t-[#0B3D91] bg-white p-8 text-center shadow-2xl [&>button]:z-10">
          <div className="mx-auto mb-5 flex h-16 w-16 items-center justify-center rounded-full bg-[#FFDE21] ring-8 ring-[#FFDE21]/15">
            <Check className="h-8 w-8 text-[#141718]" strokeWidth={2.5} />
          </div>
          <DialogTitle className="font-poppins text-2xl font-medium text-[#141718]">
            Message sent
          </DialogTitle>
          <DialogDescription className="mt-3 font-inter text-base leading-relaxed text-[#6C7275]">
            Thank you for reaching out. We will get in touch with you soon.
          </DialogDescription>
          <Button
            type="button"
            width="full"
            className="mt-6 py-2.5"
            onClick={() => setOpen(false)}
          >
            Done
          </Button>
        </DialogContent>
      </Dialog>
    </>
  );
}
