"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import React from "react";
import { AuthForm } from "@/components/app/AuthForm";
import { signIn } from "@/lib/firebase/auth";

export default function LoginPage() {
  const router = useRouter();

  return (
    <AuthForm
      title="Welcome back"
      subtitle="Sign in to access your climate dashboard."
      submitLabel="Sign in"
      footer={
        <>
          Don’t have an account?{" "}
          <Link href="/register" className="font-medium text-zinc-900">
            Create one
          </Link>
        </>
      }
      onSubmit={async ({ email, password }) => {
        await signIn(email, password);
        router.replace("/dashboard");
      }}
    />
  );
}
