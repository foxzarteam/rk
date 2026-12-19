import type { Metadata } from "next";

import PageLayout from "@/layouts/pageLayout";
import { COMPANY_NAME, COMPANY_PHONE } from "@/lib/company";

export const metadata: Metadata = {
  title: `${COMPANY_NAME} | ${COMPANY_PHONE}`,
  description: `${COMPANY_NAME}. Call ${COMPANY_PHONE}.`,
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <PageLayout root={false}>{children}</PageLayout>;
}
