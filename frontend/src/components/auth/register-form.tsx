"use client";

import Link from "next/link";
import { useTransition } from "react";
import { zodResolver } from "@hookform/resolvers/zod";
import {
  ArrowRight,
  LockKeyhole,
  Mail,
  UserRound,
} from "lucide-react";
import { useRouter } from "next/navigation";
import { useForm } from "react-hook-form";
import { toast } from "sonner";
import { BrandMark } from "@/components/common/brand-mark";
import { ThemeToggle } from "@/components/theme/theme-toggle";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { registerUser } from "@/lib/auth-client";
import { getApiErrorMessage } from "@/lib/api-errors";
import { registerSchema, type RegisterSchemaValues } from "@/lib/validations/auth";

const highlights = [
  {
    icon: UserRound,
    title: "Personal workspace",
    description: "Each account gets its own task board and task history.",
  },
  {
    icon: LockKeyhole,
    title: "Cookie-based refresh",
    description: "Refresh tokens stay in an HttpOnly cookie, not in local storage.",
  },
  {
    icon: Mail,
    title: "Email login",
    description: "Use your email address as the main sign-in identity.",
  },
];

export function RegisterForm() {
  const router = useRouter();
  const [isPending, startTransition] = useTransition();
  const form = useForm<RegisterSchemaValues>({
    resolver: zodResolver(registerSchema),
    defaultValues: {
      name: "",
      email: "",
      password: "",
      confirmPassword: "",
    },
  });

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = form;

  const onSubmit = handleSubmit(async (values) => {
    try {
      await registerUser(values);
      toast.success("Account created. Opening your dashboard.");
      startTransition(() => {
        router.replace("/dashboard");
      });
    } catch (error) {
      toast.error(getApiErrorMessage(error, "Couldn't create your account."));
    }
  });

  const isBusy = isPending || isSubmitting;

  return (
    <main className="min-h-screen px-4 py-6 sm:px-6 lg:px-8">
      <div className="mx-auto grid min-h-[calc(100vh-3rem)] max-w-6xl gap-6 lg:grid-cols-[1.08fr_0.92fr]">
        <section className="flex flex-col rounded-[calc(var(--radius)+0.45rem)] border bg-card p-8 shadow-[var(--surface-shadow)] sm:p-10">
          <div className="flex items-start justify-between gap-4">
            <BrandMark href="/register" />
            <ThemeToggle />
          </div>

          <div className="mt-12 max-w-2xl space-y-4">
            <p className="text-sm font-semibold uppercase tracking-[0.16em] text-muted-foreground">
              Backend-backed workspace
            </p>
            <h1 className="text-4xl font-semibold leading-tight tracking-tight text-foreground sm:text-5xl">
              Create an account and keep your tasks synced properly.
            </h1>
            <p className="text-base leading-7 text-muted-foreground sm:text-lg">
              This version uses Django, JWT access tokens, and an HttpOnly
              refresh cookie. Your tasks are stored in the backend, not inside
              the browser.
            </p>
          </div>

          <div className="mt-auto grid gap-3 pt-10 sm:grid-cols-3">
            {highlights.map(({ icon: Icon, title, description }) => (
              <div
                key={title}
                className="rounded-[calc(var(--radius)+0.1rem)] border bg-secondary/35 p-5"
              >
                <span className="mb-4 flex size-10 items-center justify-center rounded-lg bg-primary/10 text-primary">
                  <Icon className="size-5" />
                </span>
                <h2 className="text-sm font-semibold text-foreground">{title}</h2>
                <p className="mt-2 text-sm leading-6 text-muted-foreground">
                  {description}
                </p>
              </div>
            ))}
          </div>
        </section>

        <Card className="self-center p-2">
          <CardHeader className="pb-2">
            <p className="text-sm font-semibold uppercase tracking-[0.16em] text-muted-foreground">
              Register
            </p>
            <CardTitle className="text-3xl">Create your account</CardTitle>
          </CardHeader>
          <CardContent className="space-y-6">
            <div className="rounded-[calc(var(--radius)+0.05rem)] border bg-secondary/50 px-4 py-3 text-sm leading-6 text-muted-foreground">
              A starter set of sample tasks will be added automatically so the
              dashboard is ready right away.
            </div>

            <form className="space-y-5" onSubmit={onSubmit}>
              <div className="space-y-2">
                <Label htmlFor="name">Full name</Label>
                <Input
                  id="name"
                  type="text"
                  placeholder="Alex Johnson"
                  autoComplete="name"
                  {...register("name")}
                />
                {errors.name ? (
                  <p className="text-sm text-destructive">{errors.name.message}</p>
                ) : null}
              </div>

              <div className="space-y-2">
                <Label htmlFor="email">Email address</Label>
                <Input
                  id="email"
                  type="email"
                  placeholder="alex@bridgeon.dev"
                  autoComplete="email"
                  {...register("email")}
                />
                {errors.email ? (
                  <p className="text-sm text-destructive">{errors.email.message}</p>
                ) : null}
              </div>

              <div className="grid gap-5 sm:grid-cols-2">
                <div className="space-y-2">
                  <Label htmlFor="password">Password</Label>
                  <Input
                    id="password"
                    type="password"
                    placeholder="At least 6 characters"
                    autoComplete="new-password"
                    {...register("password")}
                  />
                  {errors.password ? (
                    <p className="text-sm text-destructive">
                      {errors.password.message}
                    </p>
                  ) : null}
                </div>

                <div className="space-y-2">
                  <Label htmlFor="confirm-password">Confirm password</Label>
                  <Input
                    id="confirm-password"
                    type="password"
                    placeholder="Repeat the password"
                    autoComplete="new-password"
                    {...register("confirmPassword")}
                  />
                  {errors.confirmPassword ? (
                    <p className="text-sm text-destructive">
                      {errors.confirmPassword.message}
                    </p>
                  ) : null}
                </div>
              </div>

              <Button
                type="submit"
                size="lg"
                className="w-full justify-center"
                disabled={isBusy}
              >
                Create account
                <ArrowRight className="size-4" />
              </Button>
            </form>

            <p className="text-sm text-muted-foreground">
              Already have an account?{" "}
              <Link
                href="/login"
                className="font-semibold text-foreground underline decoration-border underline-offset-4"
              >
                Sign in
              </Link>
            </p>
          </CardContent>
        </Card>
      </div>
    </main>
  );
}
