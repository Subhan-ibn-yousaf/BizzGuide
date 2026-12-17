import { NextResponse } from "next/server";
import { cookies } from "next/headers";
import { AUTH_COOKIE_NAME, getAuthConfig, verifySessionToken } from "@/lib/auth/session";

export async function GET() {
  const config = getAuthConfig();
  if (!config) {
    return NextResponse.json({ authenticated: false });
  }

  const cookieStore = await cookies();
  const token = cookieStore.get(AUTH_COOKIE_NAME)?.value;
  const authenticated = token ? await verifySessionToken(token, config.secret) : false;

  return NextResponse.json({
    authenticated,
    email: authenticated ? config.email : null,
  });
}