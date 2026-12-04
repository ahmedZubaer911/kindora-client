
"use client";

import { useState } from "react";

export default function NewsletterSection() {
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    if (!email.trim()) {
      setMessage("Please enter your email address.");
      return;
    }

    setMessage(
      "Newsletter registration is not connected yet. Please check back soon!"
    );
  };

  return (
    <section className="bg-[#e9eee7] px-5 py-20 dark:bg-[#223328]">
      <div className="mx-auto max-w-4xl rounded-3xl bg-[#315c43] px-6 py-14 text-center shadow-sm sm:px-12">
        <span className="text-sm font-semibold uppercase tracking-[0.2em] text-[#c6d8c2]">
          Stay Connected
        </span>

        <h2 className="mt-4 font-(family-name:--font-playfair) text-3xl font-bold text-white md:text-4xl">
          A Little Kindness in Your Inbox
        </h2>

        <p className="mx-auto mt-5 max-w-xl leading-7 text-[#e1ebe0]">
          Stay inspired with community stories, upcoming events, and
          opportunities to make a positive difference.
        </p>

        <form
          onSubmit={handleSubmit}
          className="mx-auto mt-9 flex max-w-xl flex-col gap-3 sm:flex-row"
        >
          <input
            type="email"
            required
            value={email}
            onChange={(e) => {
              setEmail(e.target.value);
              setMessage("");
            }}
            placeholder="Enter your email address"
            aria-label="Email address"
            className="min-w-0 flex-1 rounded-xl border border-white/20 bg-white px-5 py-3.5 text-sm text-[#24352b] outline-none placeholder:text-[#89958b] focus:border-[#c69b59] focus:ring-2 focus:ring-[#c69b59]/30"
          />

          <button
            type="submit"
            className="rounded-xl bg-[#c69b59] px-7 py-3.5 text-sm font-semibold text-white transition hover:bg-[#b58949] focus:outline-none focus:ring-2 focus:ring-white focus:ring-offset-2 focus:ring-offset-[#315c43]"
          >
            Subscribe
          </button>
        </form>

        <p
          aria-live="polite"
          className="mt-4 min-h-5 text-sm text-[#f2e6cf]"
        >
          {message}
        </p>

        <p className="mt-3 text-xs text-[#c6d8c2]">
          Growing kindness, together. 🌿
        </p>
      </div>
    </section>
  );
}
