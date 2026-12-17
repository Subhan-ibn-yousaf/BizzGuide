const AUTH_STORAGE_KEY = "bizguide_client_auth";

const STATIC_EMAIL = "subhanofficial2k5@gmail.com";
const STATIC_PASSWORD = "Subh@n@.123";
const STATIC_UNIQUE_KEY = "284247";

export type StoredCredentials = {
  email: string;
  password: string;
  uniqueKey: string;
};

export function verifyStaticCredentials(
  email: string,
  password: string,
  uniqueKey: string
): boolean {
  return (
    email.trim().toLowerCase() === STATIC_EMAIL.toLowerCase() &&
    password === STATIC_PASSWORD &&
    uniqueKey.trim() === STATIC_UNIQUE_KEY
  );
}

export function readClientSession(): { authenticated: boolean; email: string | null } {
  if (typeof window === "undefined") {
    return { authenticated: false, email: null };
  }
  try {
    const raw = localStorage.getItem(AUTH_STORAGE_KEY);
    if (!raw) return { authenticated: false, email: null };
    const parsed = JSON.parse(raw) as Partial<StoredCredentials>;
    const email = typeof parsed.email === "string" ? parsed.email : "";
    const password = typeof parsed.password === "string" ? parsed.password : "";
    const uniqueKey = typeof parsed.uniqueKey === "string" ? parsed.uniqueKey : "";

    if (verifyStaticCredentials(email, password, uniqueKey)) {
      return { authenticated: true, email: email.trim().toLowerCase() };
    }
    localStorage.removeItem(AUTH_STORAGE_KEY);
  } catch {
    localStorage.removeItem(AUTH_STORAGE_KEY);
  }
  return { authenticated: false, email: null };
}

export function saveClientSession(credentials: StoredCredentials): void {
  localStorage.setItem(
    AUTH_STORAGE_KEY,
    JSON.stringify({
      email: credentials.email.trim().toLowerCase(),
      password: credentials.password,
      uniqueKey: credentials.uniqueKey.trim(),
    })
  );
}

export function clearClientSession(): void {
  localStorage.removeItem(AUTH_STORAGE_KEY);
}

export function emailDisplayInitials(email: string): string {
  const local = email.split("@")[0] ?? "";
  if (!local) return "?";
  const parts = local.split(/[._-]/).filter(Boolean);
  if (parts.length >= 2) {
    return (parts[0][0] + parts[1][0]).toUpperCase();
  }
  return local.slice(0, 2).toUpperCase();
}