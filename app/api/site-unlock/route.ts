import { NextResponse } from "next/server";

import {
  SITE_LOCK_COOKIE,
  SITE_LOCK_PASSWORD,
  SITE_LOCK_TOKEN,
} from "@/lib/siteLock";

export async function POST(request: Request) {
  let password = "";
  try {
    const body = await request.json();
    password = typeof body?.password === "string" ? body.password.trim() : "";
  } catch {
    password = "";
  }

  if (password !== SITE_LOCK_PASSWORD) {
    return NextResponse.json(
      { ok: false, message: "Wrong password. Please try again." },
      { status: 401 },
    );
  }

  const response = NextResponse.json({ ok: true });
  response.cookies.set({
    name: SITE_LOCK_COOKIE,
    value: SITE_LOCK_TOKEN,
    httpOnly: true,
    sameSite: "lax",
    path: "/",
    maxAge: 60 * 60 * 24 * 30,
  });
  return response;
}
