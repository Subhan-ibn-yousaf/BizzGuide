import { Suspense } from "react";
import { LoginForm } from "@/components/auth/login-form";

export const metadata = {
  title: "Login",
  robots: { index: false, follow: false },
};

export default function LoginPage() {
  return (
    <section className="flex min-h-[calc(100svh-var(--site-header-height))] flex-col items-center justify-center px-4 py-12">
      <Suspense fallback={<LoginSkeleton />}>
        <LoginForm />
      </Suspense>
    </section>
  );
}

function LoginSkeleton() {
  return (
    <div
      className="panel-surface h-[420px] w-full max-w-md animate-pulse rounded-2xl border"
      aria-hidden
    />
  );
}