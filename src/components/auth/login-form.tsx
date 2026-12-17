"use client";

import { useEffect, useState } from "react";
import { useSearchParams } from "next/navigation";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { Eye, EyeOff, Loader2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { clearAuthError, login } from "@/store/slices/auth-slice";
import { useAppDispatch, useAppSelector } from "@/store/hooks";
import { cn } from "@/lib/utils";

const loginSchema = z.object({
  email: z.string().email("Valid email likho"),
  password: z.string().min(1, "Password zaroori hai"),
  uniqueKey: z.string().min(1, "Unique key zaroori hai"),
});

type LoginFormValues = z.infer<typeof loginSchema>;

function SecretInput({
  id,
  placeholder,
  autoComplete,
  visible,
  onToggleVisible,
  error,
  label,
  ...inputProps
}: {
  id: string;
  placeholder: string;
  autoComplete?: string;
  visible: boolean;
  onToggleVisible: () => void;
  error?: string;
  label: string;
} & ReturnType<ReturnType<typeof useForm<LoginFormValues>>["register"]>) {
  return (
    <div>
    <div className="relative">
      <Input
        id={id}
        type={visible ? "text" : "password"}
        autoComplete={autoComplete}
        placeholder={placeholder}
        className="pr-11"
        {...inputProps}
      />
      <button
        type="button"
        onClick={onToggleVisible}
        className="absolute right-1 top-1/2 flex h-9 w-9 -translate-y-1/2 items-center justify-center rounded-lg text-[var(--text-muted)] transition-colors hover:bg-muted hover:text-white"
        aria-label={visible ? `${label} chhupao` : `${label} dikhao`}
      >
        {visible ? <EyeOff className="h-4 w-4" aria-hidden /> : <Eye className="h-4 w-4" aria-hidden />}
      </button>
    </div>
    {error ? <p className="mt-1 text-xs text-red-400">{error}</p> : null}
    </div>
  );
}

export function LoginForm({ className }: { className?: string }) {
  const dispatch = useAppDispatch();
  const searchParams = useSearchParams();
  const { status, error } = useAppSelector((s) => s.auth);
  const [submitted, setSubmitted] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [showPassword, setShowPassword] = useState(true);
  const [showUniqueKey, setShowUniqueKey] = useState(true);

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<LoginFormValues>({
    resolver: zodResolver(loginSchema),
    defaultValues: { email: "", password: "", uniqueKey: "" },
  });

  useEffect(() => {
    return () => {
      dispatch(clearAuthError());
    };
  }, [dispatch]);

  const onSubmit = handleSubmit(async (values) => {
    setSubmitted(true);
    setIsSubmitting(true);
    await new Promise((resolve) => setTimeout(resolve, 1000));
    const result = await dispatch(login(values));
    setIsSubmitting(false);
    if (login.fulfilled.match(result)) {
      const from = searchParams.get("from");
      const target =
        from && from.startsWith("/") && from !== "/login" ? from : "/#home";
      window.location.assign(target.includes("#") ? target : `${target}#home`);
    }
  });

  const loading = isSubmitting || (status === "loading" && submitted);

  return (
    <form
      onSubmit={onSubmit}
      className={cn("panel-surface w-full max-w-md rounded-2xl border p-6 sm:p-8", className)}
    >
      <div className="flex flex-col items-center">
        <span
          className="flex h-14 w-14 items-center justify-center rounded-2xl border border-[color-mix(in_srgb,var(--accent)_35%,var(--border))] bg-[var(--accent-surface)] text-2xl shadow-[var(--shadow-accent)]"
          aria-hidden
        >
          🔐
        </span>
        <p className="mt-4 text-center text-[10px] font-bold uppercase tracking-[0.2em] text-accent">
          Private access
        </p>
      </div>
      <h1 className="mt-2 text-center text-2xl font-bold text-white">Login karein</h1>
      <p className="mt-2 text-center text-sm text-[var(--text-muted)]">
        Yeh guide sirf authorized members ke liye hai. Email, password aur unique key se sign in karo.
      </p>

      <div className="mt-8 space-y-5">
        <div className="space-y-2">
          <Label htmlFor="email" className="text-[var(--text-muted)]">
            Email
          </Label>
          <Input
            id="email"
            type="email"
            autoComplete="email"
            placeholder="Mentor se mili hui email"
            {...register("email")}
          />
          {errors.email ? <p className="text-xs text-red-400">{errors.email.message}</p> : null}
        </div>

        <div className="space-y-2">
          <Label htmlFor="password" className="text-[var(--text-muted)]">
            Password
          </Label>
          <SecretInput
            id="password"
            autoComplete="current-password"
            placeholder="Mentor se mila hua password"
            visible={showPassword}
            onToggleVisible={() => setShowPassword((v) => !v)}
            label="Password"
            error={errors.password?.message}
            {...register("password")}
          />
        </div>

        <div className="space-y-2">
          <Label htmlFor="uniqueKey" className="text-[var(--text-muted)]">
            Unique key
          </Label>
          <SecretInput
            id="uniqueKey"
            autoComplete="off"
            placeholder="Mentor se mili hui key"
            visible={showUniqueKey}
            onToggleVisible={() => setShowUniqueKey((v) => !v)}
            label="Unique key"
            error={errors.uniqueKey?.message}
            {...register("uniqueKey")}
          />
        </div>

        {error ? (
          <p className="rounded-xl border border-red-500/30 bg-red-500/10 px-3 py-2 text-sm text-red-300">
            {error}
          </p>
        ) : null}

        <Button
          type="submit"
          variant="glow"
          className="w-full"
          disabled={loading}
          aria-busy={loading}
          aria-label={loading ? "Verifying login" : "Guide open karo"}
        >
          {loading ? (
            <Loader2 className="h-5 w-5 animate-spin text-black/85" aria-hidden />
          ) : (
            "Guide open karo"
          )}
        </Button>
      </div>
    </form>
  );
}