
"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { authClient } from "@/lib/auth-client";
import { toast } from "sonner";

export default function LoginPage() {
  const router = useRouter();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [isLoading, setIsLoading] = useState(false);

  const handleLogin = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setIsLoading(true);

    try {
      const { error } = await authClient.signIn.email({
        email,
        password,
        callbackURL: "/",
      });

      if (error) {
        toast.error(error.message || "Login failed. Please try again.");
        return;
      }

      toast.success("Welcome back!");
      router.push("/");
      router.refresh();
    } catch {
      toast.error("Something went wrong. Please try again.");
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <section className="flex min-h-screen items-center justify-center bg-[#faf9f6] px-5 py-16 dark:bg-[#17251c]">
      <div className="w-full max-w-md rounded-3xl bg-white p-8 shadow-lg dark:bg-[#223328] sm:p-10">
        <div className="mb-8 text-center">
          <Link
            href="/"
            className="font-(family-name:--font-playfair) text-3xl font-bold text-[#315c43] dark:text-[#a5c5a5]"
          >
            Kindora<span className="text-[#c69b59]">.</span>
          </Link>

          <h1 className="mt-6 text-2xl font-bold text-[#24352b] dark:text-[#edf3ed]">
            Welcome Back
          </h1>

          <p className="mt-2 text-sm text-gray-500 dark:text-[#b0beb1]">
            Sign in to continue making a difference.
          </p>
        </div>

        <form onSubmit={handleLogin} className="space-y-5">
          <div>
            <label
              htmlFor="email"
              className="mb-2 block text-sm font-medium dark:text-[#e8eee8]"
            >
              Email Address
            </label>
            <input
              id="email"
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="you@example.com"
              required
              autoComplete="email"
              className="w-full rounded-xl border border-gray-200 bg-transparent px-4 py-3 outline-none focus:border-[#315c43] dark:border-[#49604d] dark:text-white"
            />
          </div>

          <div>
            <label
              htmlFor="password"
              className="mb-2 block text-sm font-medium dark:text-[#e8eee8]"
            >
              Password
            </label>
            <input
              id="password"
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="Enter your password"
              required
              autoComplete="current-password"
              className="w-full rounded-xl border border-gray-200 bg-transparent px-4 py-3 outline-none focus:border-[#315c43] dark:border-[#49604d] dark:text-white"
            />
          </div>

          <button
            type="submit"
            disabled={isLoading}
            className="w-full rounded-xl bg-[#315c43] px-5 py-3 font-semibold text-white transition hover:bg-[#264a35] disabled:cursor-not-allowed disabled:opacity-60"
          >
            {isLoading ? "Signing In..." : "Sign In"}
          </button>
        </form>

        <p className="mt-6 text-center text-sm text-gray-500 dark:text-[#b0beb1]">
          Don&apos;t have an account?{" "}
          <Link
            href="/register"
            className="font-semibold text-[#315c43] hover:underline dark:text-[#a5c5a5]"
          >
            Create Account
          </Link>
        </p>
      </div>
    </section>
  );
}
