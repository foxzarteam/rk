"use client";

import { FormEvent, useState } from "react";

import Input from "@/form/input";
import Button from "@/ui/button";

export default function ContactForm() {
  const [sent, setSent] = useState(false);

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setSent(true);
  };

  if (sent) {
    return (
      <p className="rounded-md border border-[#6C7275] p-6 font-inter text-base text-[#141718]">
        Thanks. We received your message and will get back to you soon.
      </p>
    );
  }

  return (
    <form
      className="space-y-6 rounded-md border border-[#6C7275] p-6"
      onSubmit={handleSubmit}
    >
      <Input name="name" placeholder="Your name" required />
      <Input name="email" type="email" placeholder="Email address" required />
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
  );
}
