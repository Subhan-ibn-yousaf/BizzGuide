"use client";

import { useEffect, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import { ChevronDown, Loader2, LogOut } from "lucide-react";
import { cn } from "@/lib/utils";
import { emailDisplayInitials } from "@/lib/auth/client-auth";
import { logout } from "@/store/slices/auth-slice";
import { useAppDispatch, useAppSelector } from "@/store/hooks";

const triggerClassName =
  "flex max-w-[11rem] cursor-pointer items-center gap-2 rounded-full border border-[color-mix(in_srgb,var(--accent)_35%,var(--border))] bg-elevated/80 py-1.5 pl-1.5 pr-2.5 text-left shadow-[0_12px_32px_rgba(0,0,0,0.45)] transition-colors hover:border-[color-mix(in_srgb,var(--accent)_30%,var(--border))] hover:bg-elevated sm:max-w-none sm:pr-3";

const shellBorder =
  "border border-[color-mix(in_srgb,var(--accent)_35%,var(--border))] bg-elevated/95 shadow-[0_12px_32px_rgba(0,0,0,0.45)]";

export function UserNavMenu() {
  const dispatch = useAppDispatch();
  const router = useRouter();
  const email = useAppSelector((s) => s.auth.email);
  const [open, setOpen] = useState(false);
  const [loggingOut, setLoggingOut] = useState(false);
  const rootRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!open) return;
    const onPointerDown = (e: PointerEvent) => {
      if (loggingOut) return;
      if (!rootRef.current?.contains(e.target as Node)) {
        setOpen(false);
      }
    };
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    document.addEventListener("pointerdown", onPointerDown);
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("pointerdown", onPointerDown);
      document.removeEventListener("keydown", onKey);
    };
  }, [open, loggingOut]);

  if (!email) return null;

  const initials = emailDisplayInitials(email);
  const localPart = email.split("@")[0] ?? email;

  const onLogout = async () => {
    setLoggingOut(true);
    await new Promise((resolve) => setTimeout(resolve, 1000));
    await dispatch(logout());
    setOpen(false);
    router.replace("/login");
    setLoggingOut(false);
  };

  const triggerContent = (
    <>
      <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-gradient-to-br from-[var(--accent-bright)] to-[var(--accent-deep)] text-xs font-bold text-black shadow-[var(--shadow-accent)]">
        {initials}
      </span>
      <span className="hidden min-w-0 flex-1 flex-col sm:flex">
        <span className="truncate text-xs font-semibold text-white">{localPart}</span>
        <span className="truncate text-[10px] text-[var(--text-muted)]">Member</span>
      </span>
      <ChevronDown
        className={cn(
          "ml-auto h-4 w-4 shrink-0 text-[var(--text-muted)] transition-transform",
          open && "rotate-180"
        )}
        aria-hidden
      />
    </>
  );

  return (
    <div ref={rootRef} className="relative shrink-0 justify-self-end">
      {/* Same size slot in the header grid — dropdown does not stretch nav height */}
      <button
        type="button"
        tabIndex={open ? -1 : 0}
        onClick={() => !loggingOut && setOpen((v) => !v)}
        disabled={loggingOut}
        className={cn(triggerClassName, open && "pointer-events-none invisible")}
        aria-expanded={open}
        aria-haspopup="menu"
      >
        {triggerContent}
      </button>

      {open ? (
        <div
          className={cn(
            "absolute right-0 top-0 z-[60] min-w-full w-max rounded-2xl p-1.5",
            shellBorder
          )}
        >
          <button
            type="button"
            onClick={() => !loggingOut && setOpen(false)}
            disabled={loggingOut}
            className="flex w-full cursor-pointer items-center gap-2 rounded-xl py-1.5 pl-1.5 pr-2.5 text-left transition-colors hover:bg-muted/40 sm:pr-3"
            aria-expanded={open}
          >
            {triggerContent}
          </button>

          <div role="menu" className="mt-1 border-t border-border/60 pt-1">
            <button
              type="button"
              role="menuitem"
              disabled={loggingOut}
              onClick={() => void onLogout()}
              className="flex h-10 w-full cursor-pointer items-center justify-center gap-2 rounded-xl text-sm font-semibold text-white transition-colors hover:bg-muted/50 disabled:cursor-not-allowed disabled:opacity-60"
              aria-busy={loggingOut}
              aria-label={loggingOut ? "Logging out" : "Logout"}
            >
              {loggingOut ? (
                <Loader2 className="h-5 w-5 animate-spin text-[var(--accent-bright)]" aria-hidden />
              ) : (
                <>
                  <LogOut className="h-4 w-4" aria-hidden />
                  Logout
                </>
              )}
            </button>
          </div>
        </div>
      ) : null}
    </div>
  );
}