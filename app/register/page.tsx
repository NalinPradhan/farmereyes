"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import React from "react";
import { AuthForm } from "@/components/app/AuthForm";
import { signUp } from "@/lib/firebase/auth";

export default function RegisterPage() {
  const router = useRouter();

  return (
    <AuthForm
      title="Create your account"
      subtitle="Start exploring climate patterns for smarter planning."
      submitLabel="Create account"
      footer={
        <>
          Already have an account?{" "}
          <Link href="/login" className="font-medium text-zinc-900">
            Sign in
          </Link>
        </>
      }
      onSubmit={async ({ email, password }) => {
        await signUp(email, password);
        router.replace("/dashboard");
      }}
    />
  );
}
