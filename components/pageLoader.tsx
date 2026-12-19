"use client";

import { useEffect, useState } from "react";
import { usePathname, useSearchParams } from "next/navigation";

import PageLoaderView from "@/components/pageLoaderView";

export default function PageLoader() {
  const pathname = usePathname();
  const searchParams = useSearchParams();
  const search = searchParams.toString();
  const [visible, setVisible] = useState(true);

  useEffect(() => {
    setVisible(true);
    const timer = window.setTimeout(() => setVisible(false), 320);

    return () => window.clearTimeout(timer);
  }, [pathname, search]);

  if (!visible) return null;

  return <PageLoaderView />;
}
