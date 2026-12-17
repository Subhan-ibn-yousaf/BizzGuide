"use client";

import dynamic from "next/dynamic";
import { AppShell } from "@/components/layout/app-shell";

const ReduxProvider = dynamic(
  () => import("@/components/providers/redux-provider").then((mod) => mod.ReduxProvider),
  { ssr: false }
);

export function ClientProviders({ children }: { children: React.ReactNode }) {
  return (
    <ReduxProvider>
      <AppShell>{children}</AppShell>
    </ReduxProvider>
  );
}