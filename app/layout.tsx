// package
import type { Metadata, Viewport } from "next";
import { Inter, Poppins } from "next/font/google";

// lib
import { Suspense } from "react";

import { COMPANY_NAME, COMPANY_PHONE } from "@/lib/company";
import { cn } from "@/lib/utils";
import ScrollToTop from "@/components/scrollToTop";
import PageLoader from "@/components/pageLoader";

// css
import "./globals.css";

const poppins = Poppins({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  variable: "--font-poppins",
});

const inter = Inter({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-inter",
});

export const metadata: Metadata = {
  title: `${COMPANY_NAME} | ${COMPANY_PHONE}`,
  description: `${COMPANY_NAME}. Call ${COMPANY_PHONE}.`,
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  maximumScale: 5,
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={cn(inter.variable, poppins.variable)}>
      <head>
        <link rel="preload" href="/images/load.gif" as="image" />
      </head>
      <body>
        <Suspense fallback={null}>
          <PageLoader />
        </Suspense>
        <ScrollToTop />
        {children}
      </body>
    </html>
  );
}
