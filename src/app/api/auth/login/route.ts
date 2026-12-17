import { NextResponse } from "next/server";
import {
  AUTH_COOKIE_NAME,
  AUTH_SESSION_MAX_AGE_SEC,
  createSessionToken,
  getAuthConfig,
  verifyCredentials,
} from "@/lib/auth/session";

export async function POST(request: Request) {
  const config = getAuthConfig();
  if (!config) {
    return NextResponse.json({ error: "Auth is not configured on the server." }, { status: 503 });
  }

  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: "Invalid request body." }, { status: 400 });
  }

  const email = typeof (body as { email?: unknown }).email === "string" ? (body as { email: string }).email.trim() : "";
  const password =
    typeof (body as { password?: unknown }).password === "string"
      ? (body as { password: string }).password
      : "";
  const uniqueKey =
    typeof (body as { uniqueKey?: unknown }).uniqueKey === "string"
      ? (body as { uniqueKey: string }).uniqueKey.trim()
      : "";

  if (!email || !password || !uniqueKey) {
    return NextResponse.json({ error: "Email, password, and unique key are required." }, { status: 400 });
  }

  if (!verifyCredentials(email, password, uniqueKey)) {
    return NextResponse.json({ error: "Invalid email, password, or unique key." }, { status: 401 });
  }

  const token = await createSessionToken(config.secret);
  const response = NextResponse.json({ ok: true, email: config.email });
  response.cookies.set(AUTH_COOKIE_NAME, token, {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "lax",
    path: "/",
    maxAge: AUTH_SESSION_MAX_AGE_SEC,
  });
  return response;
}