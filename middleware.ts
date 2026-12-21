import { NextResponse, type NextRequest } from "next/server";

import {
  SITE_LOCK_COOKIE,
  SITE_LOCK_PATH,
  SITE_LOCK_TOKEN,
} from "@/lib/siteLock";

export function middleware(request: NextRequest) {
  const unlocked =
    request.cookies.get(SITE_LOCK_COOKIE)?.value === SITE_LOCK_TOKEN;
  const { pathname } = request.nextUrl;

  if (pathname === SITE_LOCK_PATH) {
    if (unlocked) {
      return NextResponse.redirect(new URL("/", request.url));
    }
    return NextResponse.next();
  }

  if (unlocked || pathname === "/api/site-unlock") {
    return NextResponse.next();
  }

  if (pathname === "/images/logo.webp") {
    return NextResponse.next();
  }

  if (pathname === "/_next/image") {
    const imageUrl = request.nextUrl.searchParams.get("url");
    if (imageUrl === "/images/logo.webp") {
      return NextResponse.next();
    }
    return new NextResponse("Locked", { status: 401 });
  }

  if (pathname.startsWith("/api/") || pathname.startsWith("/images/")) {
    return new NextResponse("Locked", { status: 401 });
  }

  const url = request.nextUrl.clone();
  url.pathname = SITE_LOCK_PATH;
  url.search = "";
  return NextResponse.rewrite(url);
}

export const config = {
  matcher: [
    "/((?!_next/static|favicon.ico|icon.png|apple-icon.png).*)",
  ],
};
