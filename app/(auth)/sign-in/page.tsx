// package
import Link from "next/link";
import Image from "next/image";

// ui
import Text from "@/ui/text";
import Logo from "@/ui/assets/logo";
import SignInForm from "@/app/(auth)/sign-in/signInForm";

// lib
import { cn } from "@/lib/utils";

export default function Page() {
  return (
    <div className="relative min-h-screen bg-[#F3F5F7] px-0 lg:px-6 lg:py-8">
      <div
        className={cn([
          "grid min-h-screen lg:min-h-0 lg:grid-cols-2",
          "mx-auto max-w-[1440px]",
          "overflow-hidden",
          "lg:rounded-lg lg:shadow-2xl",
          "lg:max-h-[720px]",
        ])}
      >
        <div className="relative flex items-center justify-center bg-[#F3F5F7] p-4 pt-24 sm:p-8 sm:pt-28 lg:h-full">
          <div className="absolute left-0 top-4 flex w-full justify-center px-4 sm:top-6">
            <Logo variant="auth" priority />
          </div>

          <Image
            src="/images/promo.webp"
            width={1536}
            height={1024}
            alt="All types of hardware products"
            className="h-auto w-full max-w-[240px] object-contain sm:max-w-[320px] lg:max-h-[430px] lg:w-full lg:max-w-[645px]"
          />
        </div>

        <div className="flex justify-center bg-white">
          <div
            className={cn([
              "w-full",
              "flex flex-col gap-8 lg:justify-center",
              "px-4 py-8 sm:px-8 sm:py-10 lg:px-[88px]",
              "sm:max-w-[480px] md:max-w-[520px] lg:max-w-[560px]",
            ])}
          >
            <div className="space-y-4 sm:space-y-6">
              <h1 className="font-poppins text-[32px] font-medium text-[#121212] sm:text-[40px]">
                Sign In
              </h1>
              <Text weight={400} color="gray">
                Don&apos;t have an account yet?{" "}
                <span className="font-semibold text-[#0B3D91] hover:underline">
                  <Link href="/sign-up">Sign Up</Link>
                </span>
              </Text>
            </div>
            <SignInForm />
          </div>
        </div>
      </div>
    </div>
  );
}
