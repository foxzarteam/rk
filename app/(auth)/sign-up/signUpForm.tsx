"use client";

import { FormEvent, useState } from "react";
import { useRouter } from "next/navigation";

import Text from "@/ui/text";
import Button from "@/ui/button";
import Input from "@/form/input";

export default function SignUpForm() {
  const router = useRouter();
  const [error, setError] = useState("");

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const formData = new FormData(event.currentTarget);
    const name = String(formData.get("name") || "").trim();
    const username = String(formData.get("username") || "").trim();
    const email = String(formData.get("email") || "").trim();
    const password = String(formData.get("password") || "").trim();
    const agreed = formData.get("agree");

    if (!name || !username || !email || !password) {
      setError("Please fill in all fields.");
      return;
    }

    if (!agreed) {
      setError("Please agree to the Privacy Policy and Terms of Use.");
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
            type="text"
            name="name"
            placeholder="Your name"
            required
          />
        </div>
        <div className="border-b border-[#E8ECEF] pb-2 focus-within:border-[#141718]">
          <Input
            intent="secondary"
            type="text"
            name="username"
            placeholder="Username"
            required
          />
        </div>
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
        <label className="flex items-center gap-3">
          <input
            type="checkbox"
            name="agree"
            className="h-6 w-6 rounded-md border border-[#6C7275]"
          />
          <Text size="xs" weight={400} color="gray" className="md:text-sm">
            I agree with{" "}
            <span className="font-semibold text-[#141718]">Privacy Policy</span>{" "}
            and{" "}
            <span className="font-semibold text-[#141718]">Terms of Use</span>
          </Text>
        </label>
      </div>

      {error ? (
        <p className="font-inter text-sm text-red-600">{error}</p>
      ) : null}

      <Button type="submit" width="full" className="py-2.5">
        Sign Up
      </Button>
    </form>
  );
}
