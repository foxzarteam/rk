"use client";

import Image from "next/image";
import { useRouter } from "next/navigation";
import { FormEvent, useState } from "react";

import { COMPANY_NAME } from "@/lib/company";

export default function ComingSoonPage() {
  const router = useRouter();
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const submit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (!password.trim()) {
      setError("Please enter the password.");
      return;
    }

    setLoading(true);
    setError("");
    try {
      const response = await fetch("/api/site-unlock", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ password }),
      });
      const data = await response.json();
      if (!response.ok || !data.ok) {
        setError(data.message || "Wrong password. Please try again.");
        setPassword("");
        return;
      }
      router.replace("/");
      router.refresh();
    } catch {
      setError("Something went wrong. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <main className="flex min-h-screen items-center justify-center bg-[#0B3D91] px-4 py-10">
      <div className="w-full max-w-md rounded-2xl border-t-4 border-[#FFDE21] bg-white px-6 py-10 text-center shadow-xl sm:px-10">
        <Image
          src="/images/logo.webp"
          alt={COMPANY_NAME}
          width={960}
          height={320}
          priority
          className="mx-auto h-16 w-auto object-contain"
        />

        <p className="mt-8 font-poppins text-sm font-semibold uppercase tracking-[0.3em] text-[#0B3D91]">
          Coming Soon
        </p>
        <h1 className="mt-2 font-poppins text-3xl font-semibold text-[#141718] sm:text-4xl">
          Under Construction
        </h1>
        <p className="mt-3 font-inter text-sm text-[#6C7275]">
          Enter the password to open the website.
        </p>

        <form onSubmit={submit} className="mt-6 space-y-3">
          <label htmlFor="site-password" className="sr-only">
            Password
          </label>
          <input
            id="site-password"
            type="password"
            inputMode="numeric"
            autoComplete="off"
            value={password}
            onChange={(event) => {
              setPassword(event.target.value);
              setError("");
            }}
            placeholder="Enter password"
            aria-invalid={Boolean(error)}
            aria-describedby={error ? "site-password-error" : undefined}
            className="h-12 w-full rounded-lg border-2 border-[#D9DDE3] px-4 text-center font-inter text-lg tracking-widest text-[#141718] outline-none focus:border-[#0B3D91]"
          />
          {error && (
            <p
              id="site-password-error"
              role="alert"
              className="font-inter text-sm font-medium text-[#D93025]"
            >
              {error}
            </p>
          )}
          <button
            type="submit"
            disabled={loading}
            className="h-12 w-full rounded-lg bg-[#FFDE21] font-inter text-base font-semibold text-[#141718] transition-colors hover:bg-[#F2CE12] disabled:opacity-60"
          >
            {loading ? "Checking..." : "Enter"}
          </button>
        </form>
      </div>
    </main>
  );
}
