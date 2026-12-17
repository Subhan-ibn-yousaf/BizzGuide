import { createSessionToken as createToken, verifySessionToken as verifyToken } from "@/lib/auth/session-crypto";

export const AUTH_COOKIE_NAME = "bizguide_session";
export const AUTH_SESSION_MAX_AGE_SEC = 60 * 60 * 24 * 30;

type AuthConfig = {
  email: string;
  password: string;
  uniqueKey: string;
  secret: string;
};

export function getAuthConfig(): AuthConfig | null {
  const email = process.env.AUTH_EMAIL;
  const password = process.env.AUTH_PASSWORD;
  const uniqueKey = process.env.AUTH_UNIQUE_KEY;
  const secret = process.env.AUTH_SECRET;
  if (!email || !password || !uniqueKey || !secret) return null;
  return { email, password, uniqueKey, secret };
}

export function verifyCredentials(
  email: string,
  password: string,
  uniqueKey: string
): boolean {
  const config = getAuthConfig();
  if (!config) return false;
  return (
    email === config.email &&
    password === config.password &&
    uniqueKey === config.uniqueKey
  );
}

export async function createSessionToken(secret: string): Promise<string> {
  return createToken(secret, AUTH_SESSION_MAX_AGE_SEC);
}

export async function verifySessionToken(token: string, secret: string): Promise<boolean> {
  return verifyToken(token, secret);
}