"use client";

import { useEffect } from "react";
import { usePathname, useRouter } from "next/navigation";
import { useAppSelector } from "@/store/hooks";

export function AuthGate({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const router = useRouter();
  const { sessionChecked, isAuthenticated } = useAppSelector((s) => s.auth);
  const isLogin = pathname === "/login";

  useEffect(() => {
    if (!sessionChecked) return;

    if (isAuthenticated && isLogin) {
      router.replace("/");
      return;
    }

    if (!isAuthenticated && !isLogin) {
      const loginUrl =
        pathname !== "/"
          ? `/login?from=${encodeURIComponent(pathname)}`
          : "/login";
      router.replace(loginUrl);
    }
  }, [sessionChecked, isAuthenticated, isLogin, pathname, router]);

  if (!sessionChecked) {
    return null;
  }

  if (!isAuthenticated && !isLogin) {
    return null;
  }

  return <>{children}</>;
}