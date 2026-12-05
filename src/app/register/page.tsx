"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { authClient } from "@/lib/auth-client";
import { toast } from "sonner";
import { FcGoogle } from "react-icons/fc";
import { FaGithub } from "react-icons/fa";

export default function RegisterPage() {
  const router = useRouter();

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [photoURL, setPhotoURL] = useState("");
  const [password, setPassword] = useState("");
  const [isLoading, setIsLoading] = useState(false);

  const getRedirectTo = () => {
    const params = new URLSearchParams(window.location.search);
    const callbackUrl = params.get("callbackUrl");

    return callbackUrl?.startsWith("/") && !callbackUrl.startsWith("//")
      ? callbackUrl
      : "/";
  };

  const validatePassword = (value: string) => {
    return (
      value.length >= 6 &&
      /[A-Z]/.test(value) &&
      /[a-z]/.test(value) &&
      /[0-9]/.test(value)
    );
  };

  const handleRegister = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    const redirectTo = getRedirectTo();

    if (!validatePassword(password)) {
      toast.error(
        "Password must contain 6 characters, uppercase, lowercase, and a number.",
      );
      return;
    }

    setIsLoading(true);

    try {
      const { error } = await authClient.signUp.email({
        name,
        email,
        password,
        image: photoURL || undefined,
        callbackURL: redirectTo,
      });

      if (error) {
        toast.error(error.message || "Registration failed.");
        return;
      }

      toast.success("Account created successfully!");
      router.push(redirectTo);
      router.refresh();
      // eslint-disable-next-line @typescript-eslint/no-unused-vars
    } catch (error) {
      toast.error("Something went wrong. Please try again.");
    } finally {
      setIsLoading(false);
    }
  };

  const handleGoogleRegister = async () => {
    try {
      const result = await authClient.signIn.social({
        provider: "google",
        callbackURL: getRedirectTo(),
      });

      console.log("Google login response:", result);

      if (result.error) {
        console.error("Google login error:", result.error);
        toast.error(result.error.message || "Google login failed.");
      }
    } catch (error) {
      console.error("Google login exception:", error);
      toast.error("Something went wrong with Google login.");
    }
  };

  const handleGitHubRegister = async () => {
    try {
      const { error } = await authClient.signIn.social({
        provider: "github",
        callbackURL: getRedirectTo(),
      });

      if (error) {
        toast.error(error.message || "GitHub login failed.");
      }
    } catch (error) {
      console.error("GitHub login exception:", error);
      toast.error("Something went wrong with GitHub login.");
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
            Create Your Account
          </h1>

          <p className="mt-2 text-sm text-gray-500 dark:text-[#b0beb1]">
            Join your community and start making a difference.
          </p>
        </div>

        <form onSubmit={handleRegister} className="space-y-5">
          <div>
            <label
              htmlFor="name"
              className="mb-2 block text-sm font-medium dark:text-[#e8eee8]"
            >
              Full Name
            </label>
            <input
              id="name"
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="Enter your full name"
              required
              autoComplete="name"
              className="w-full rounded-xl border border-gray-200 bg-transparent px-4 py-3 outline-none focus:border-[#315c43] dark:border-[#49604d] dark:text-white"
            />
          </div>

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
              htmlFor="photoURL"
              className="mb-2 block text-sm font-medium dark:text-[#e8eee8]"
            >
              Profile Photo URL{" "}
              <span className="text-gray-400">(Optional)</span>
            </label>
            <input
              id="photoURL"
              type="url"
              value={photoURL}
              onChange={(e) => setPhotoURL(e.target.value)}
              placeholder="https://example.com/photo.jpg"
              autoComplete="url"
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
              placeholder="Create a strong password"
              required
              autoComplete="new-password"
              className="w-full rounded-xl border border-gray-200 bg-transparent px-4 py-3 outline-none focus:border-[#315c43] dark:border-[#49604d] dark:text-white"
            />

            <p className="mt-2 text-xs leading-5 text-gray-500 dark:text-[#b0beb1]">
              At least 6 characters, including uppercase, lowercase, and a
              number.
            </p>
          </div>

          <button
            type="submit"
            disabled={isLoading}
            className="w-full rounded-xl bg-[#315c43] px-5 py-3 font-semibold text-white transition hover:bg-[#264a35] disabled:cursor-not-allowed disabled:opacity-60"
          >
            {isLoading ? "Creating Account..." : "Create Account"}
          </button>
        </form>

        <p className="mt-6 text-center text-sm text-gray-500 dark:text-[#b0beb1]">
          Already have an account?{" "}
          <Link
            href={
              typeof window !== "undefined" &&
              new URLSearchParams(window.location.search).get("callbackUrl")
                ? `/login?callbackUrl=${encodeURIComponent(
                    new URLSearchParams(window.location.search).get(
                      "callbackUrl",
                    )!,
                  )}`
                : "/login"
            }
            className="font-semibold text-[#315c43] hover:underline dark:text-[#a5c5a5]"
          >
            Sign In
          </Link>
        </p>
        <div className="mt-5 flex justify-center gap-4">
          <button
            type="button"
            onClick={handleGoogleRegister}
            aria-label="Continue with Google"
            title="Continue with Google"
            className="flex h-12 w-12 items-center justify-center rounded-xl border border-gray-200 bg-white transition hover:bg-gray-50 dark:border-[#49604d] dark:bg-[#223328]"
          >
            <FcGoogle size={25} />
          </button>

          <button
            type="button"
            onClick={handleGitHubRegister}
            aria-label="Continue with GitHub"
            title="Continue with GitHub"
            className="flex h-12 w-12 items-center justify-center rounded-xl border border-gray-200 bg-white text-gray-800 transition hover:bg-gray-50 dark:border-[#49604d] dark:bg-[#223328] dark:text-white dark:hover:bg-[#36503f]"
          >
            <FaGithub size={25} />
          </button>
        </div>
      </div>
    </section>
  );
}
