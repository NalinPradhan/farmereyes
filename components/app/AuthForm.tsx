"use client";

import Link from "next/link";
import React from "react";
import { Button } from "@/components/ui/button";
import { Card, CardDescription, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Spinner } from "@/components/ui/spinner";

export function AuthForm({
  title,
  subtitle,
  submitLabel,
  footer,
  onSubmit,
}: {
  title: string;
  subtitle: string;
  submitLabel: string;
  footer: React.ReactNode;
  onSubmit: (args: { email: string; password: string }) => Promise<void>;
}) {
  const [email, setEmail] = React.useState("");
  const [password, setPassword] = React.useState("");
  const [pending, setPending] = React.useState(false);
  const [error, setError] = React.useState<string | null>(null);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError(null);
    setPending(true);
    try {
      await onSubmit({ email, password });
    } catch (err) {
      setError(err instanceof Error ? err.message : "Authentication failed");
      setPending(false);
    }
  }

  return (
    <div className="min-h-screen bg-zinc-100 px-4 py-10">
      <div className="mx-auto w-full max-w-md">
        <div className="mb-6 text-center">
          <Link href="/" className="text-2xl font-semibold">
            FarmerEyes
          </Link>
        </div>

        <Card>
          <CardTitle className="text-base">{title}</CardTitle>
          <CardDescription>{subtitle}</CardDescription>

          <form className="mt-5 space-y-3" onSubmit={handleSubmit}>
            <div>
              <label className="mb-1 block text-xs font-medium text-zinc-700">
                Email
              </label>
              <Input
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                type="email"
                autoComplete="email"
                placeholder="you@example.com"
                required
              />
            </div>

            <div>
              <label className="mb-1 block text-xs font-medium text-zinc-700">
                Password
              </label>
              <Input
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                type="password"
                autoComplete="current-password"
                placeholder="••••••••"
                required
                minLength={6}
              />
              <p className="mt-1 text-xs text-zinc-500">
                Minimum 6 characters.
              </p>
            </div>

            {error ? (
              <p className="rounded-xl bg-red-50 px-3 py-2 text-sm text-red-700 ring-1 ring-red-200">
                {error}
              </p>
            ) : null}

            <Button className="w-full" type="submit" disabled={pending}>
              {pending ? (
                <>
                  <Spinner className="h-4 w-4" />
                  Working…
                </>
              ) : (
                submitLabel
              )}
            </Button>

            <div className="text-center text-sm text-zinc-600">{footer}</div>
          </form>
        </Card>

        <p className="mt-6 text-center text-xs text-zinc-500">
          Made with ♥ in Chandigarh University.
        </p>
      </div>
    </div>
  );
}
