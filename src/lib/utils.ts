import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export const OFFICIAL_SITE = "https://bizskills.in/";

export const LAST_VERIFIED_DEFAULT = "2026-12-16";