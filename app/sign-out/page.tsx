
"use client";

import { authClient } from "@/lib/auth-client";
import { useRouter } from "next/navigation";
import { useState } from "react";

export default function SignOutPage() {
  const router = useRouter();
  const [loading, setLoading] = useState(false);

  const handleSignOut = async () => {
    setLoading(true);

    try {
      await authClient.signOut({
        fetchOptions: {
          onSuccess: () => {
            router.push("/sign-in");
            router.refresh();
          },
        },
      });
    } catch (error) {
      console.error("Sign out failed:", error);
      setLoading(false);
    }
  };

  return (
    <section className="mx-auto flex max-w-6xl flex-col gap-3 px-4 py-16 sm:px-6 lg:px-8">
      <p className="text-[10px] font-medium tracking-[0.22em] text-amber-700 uppercase">
        Account
      </p>

      <h1 className="text-3xl font-semibold tracking-tight text-neutral-950 sm:text-4xl">
        Sign out
      </h1>

      <p className="max-w-xl text-neutral-600">
        Are you sure you want to sign out of your PizzaHub account?
      </p>

      <button
        onClick={handleSignOut}
        disabled={loading}
        className="mt-4 w-fit rounded-lg bg-red-600 px-6 py-3 text-white font-medium transition hover:bg-red-700 disabled:opacity-50"
      >
        {loading ? "Signing out..." : "Confirm Sign Out"}
      </button>
    </section>
  );
}
