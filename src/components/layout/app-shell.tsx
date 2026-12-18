"use client";

import { usePathname } from "next/navigation";
import { MainNav } from "@/components/navigation/main-nav";
import { SiteFooter } from "@/components/layout/site-footer";
import { BackToTop } from "@/components/layout/back-to-top";

export function AppShell({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const isLogin = pathname === "/login";

  if (isLogin) {
    return (
      <>
        <main className="flex-1">{children}</main>
      </>
    );
  }

  return (
    <>
      <MainNav />
      <main className="min-w-0 flex-1 snap-y snap-proximity overflow-x-clip">{children}</main>
      <SiteFooter />
      <BackToTop />
    </>
  );
}