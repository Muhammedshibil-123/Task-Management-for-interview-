"use client";

import Link from "next/link";
import { useTransition } from "react";
import { zodResolver } from "@hookform/resolvers/zod";
import {
  ArrowRight,
  LayoutDashboard,
  ShieldCheck,
  Smartphone,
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
import { loginWithPassword } from "@/lib/auth-client";
import { getApiErrorMessage } from "@/lib/api-errors";
import { loginSchema, type LoginSchemaValues } from "@/lib/validations/auth";

const highlights = [
  {
    icon: LayoutDashboard,
    title: "Clear task board",
    description: "Create, sort, and update work from one place.",
  },
  {
    icon: ShieldCheck,
    title: "Secure auth flow",
    description: "Access tokens stay in memory while refresh happens through cookies.",
  },
  {
    icon: Smartphone,
    title: "Responsive layout",
    description: "The same flow works cleanly on desktop and mobile.",
  },
];

export function LoginForm() {
  const router = useRouter();
  const [isPending, startTransition] = useTransition();
  const form = useForm<LoginSchemaValues>({
    resolver: zodResolver(loginSchema),
    defaultValues: {
      email: "",
      password: "",
    },
  });

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = form;

  const onSubmit = handleSubmit(async (values) => {
    try {
      await loginWithPassword(values);
      toast.success("Signed in successfully. Opening your dashboard.");
      startTransition(() => {
        router.replace("/dashboard");
      });
    } catch (error) {
      toast.error(getApiErrorMessage(error, "Couldn't sign you in."));
    }
  });

  const isBusy = isPending || isSubmitting;

  return (
    <main className="min-h-screen px-4 py-6 sm:px-6 lg:px-8">
      <div className="mx-auto grid min-h-[calc(100vh-3rem)] max-w-6xl gap-6 lg:grid-cols-[1.08fr_0.92fr]">
        <section className="flex flex-col rounded-[calc(var(--radius)+0.45rem)] border bg-card p-8 shadow-[var(--surface-shadow)] sm:p-10">
          <div className="flex items-start justify-between gap-4">
            <BrandMark href="/login" />
            <ThemeToggle />
          </div>

          <div className="mt-12 max-w-2xl space-y-4">
            <p className="text-sm font-semibold uppercase tracking-[0.16em] text-muted-foreground">
              Task management platform
            </p>
            <h1 className="text-4xl font-semibold leading-tight tracking-tight text-foreground sm:text-5xl">
              Keep work clear, current, and easy to move forward.
            </h1>
            <p className="text-base leading-7 text-muted-foreground sm:text-lg">
              Sign in with a real backend-backed account. Tasks live in Django,
              the access token stays in memory, and refresh uses an HttpOnly
              cookie like your reference project.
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
              Sign in
            </p>
            <CardTitle className="text-3xl">Open your dashboard</CardTitle>
          </CardHeader>
          <CardContent className="space-y-6">
            <div className="rounded-[calc(var(--radius)+0.05rem)] border bg-secondary/50 px-4 py-3 text-sm leading-6 text-muted-foreground">
              Use the account you created on the register screen, or create a
              new one first.
            </div>

            <form className="space-y-5" onSubmit={onSubmit}>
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

              <div className="space-y-2">
                <Label htmlFor="password">Password</Label>
                <Input
                  id="password"
                  type="password"
                  placeholder="Enter your account password"
                  autoComplete="current-password"
                  {...register("password")}
                />
                {errors.password ? (
                  <p className="text-sm text-destructive">
                    {errors.password.message}
                  </p>
                ) : null}
              </div>

              <Button
                type="submit"
                size="lg"
                className="w-full justify-center"
                disabled={isBusy}
              >
                Continue to dashboard
                <ArrowRight className="size-4" />
              </Button>
            </form>

            <p className="text-sm text-muted-foreground">
              Need an account?{" "}
              <Link
                href="/register"
                className="font-semibold text-foreground underline decoration-border underline-offset-4"
              >
                Create one
              </Link>
            </p>
          </CardContent>
        </Card>
      </div>
    </main>
  );
}
