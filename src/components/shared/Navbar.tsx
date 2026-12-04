"use client";

import Link from "next/link";
import Image from "next/image";
import { authClient } from "@/lib/auth-client";
import { useState } from "react";
import { useTheme } from "next-themes";

export default function Navbar() {
  const { data: session, isPending } = authClient.useSession();

  const [menuOpen, setMenuOpen] = useState(false);
  const [profileOpen, setProfileOpen] = useState(false);

  const user = session?.user;

  const { resolvedTheme, setTheme } = useTheme();

  const toggleTheme = () => {
    setTheme(resolvedTheme === "dark" ? "light" : "dark");
  };

  const handleLogout = async () => {
    await authClient.signOut();
    setMenuOpen(false);
    setProfileOpen(false);
  };

  const closeMenus = () => {
    setMenuOpen(false);
    setProfileOpen(false);
  };

  return (
    <header className="sticky top-0 z-50 border-b border-[#e5e9e2] bg-[#faf9f6]/95 backdrop-blur dark:border-[#34483a] dark:bg-[#17251c]/95">
      <nav className="mx-auto max-w-7xl px-5 lg:px-8">
        {/* Main Navbar */}
        <div className="flex items-center justify-between py-4">
          {/* Logo */}

          <Link
            href="/"
            onClick={closeMenus}
            className="group flex items-center gap-3"
          >
            {/* Botanical logo mark */}
            <div className="flex h-11 w-11 items-center justify-center rounded-full bg-[#e9eee7] transition duration-300 group-hover:scale-105 dark:hover:bg-[#26392d]">
              <svg
                viewBox="0 0 48 48"
                className="h-8 w-8"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
                aria-hidden="true"
              >
                <path
                  d="M23 39C22 25 27 13 39 7C43 21 37 33 23 39Z"
                  fill="#315C43"
                />
                <path
                  d="M22 34C20 22 12 16 5 18C5 29 12 36 22 34Z"
                  fill="#6F9471"
                />
                <path
                  d="M23 40C24 27 30 16 38 9M22 34C18 27 12 22 8 21"
                  stroke="#F6F4EC"
                  strokeWidth="1.5"
                  strokeLinecap="round"
                />
                <circle cx="39" cy="7" r="2" fill="#C69B59" />
              </svg>
            </div>

            {/* Brand name and tagline */}
            <div className="flex flex-col">
              <span className="font-(family-name:--font-playfair) text-2xl font-semibold tracking-tight text-[#315c43] dark:text-gray-500">
                Kindora<span className="text-[#c69b59]">.</span>
              </span>

              <span className="hidden text-[10px] tracking-[0.12em] text-[#68766c] sm:block dark:text-[#a6b8a8]">
                SMALL ACTIONS. STRONGER COMMUNITIES.
              </span>
            </div>
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden items-center gap-8 md:flex">
            <Link
              href="/events"
              className="text-sm font-medium text-[#405448] transition hover:text-[#315c43] dark:text-[#d1dfd2]"
            >
              Upcoming Events
            </Link>
          </div>

          {/* Desktop Authentication */}
          <div className="hidden items-center gap-3 md:flex">
            {isPending ? (
              <div className="h-9 w-20 animate-pulse rounded-lg bg-[#e9eee7] dark:hover:bg-[#26392d]" />
            ) : user ? (
              <div className="relative">
                <button
                  onClick={() => setProfileOpen(!profileOpen)}
                  aria-expanded={profileOpen}
                  className="flex items-center gap-2 rounded-full border border-[#e5e9e2] p-1 pr-3 transition hover:bg-[#e9eee7] dark:hover:bg-[#26392d]"
                >
                  {user.image ? (
                    <Image
                      src={user.image}
                      alt={user.name || "Profile"}
                      width={36}
                      height={36}
                      unoptimized
                      className="h-9 w-9 rounded-full object-cover"
                    />
                  ) : (
                    <div className="flex h-9 w-9 items-center justify-center rounded-full bg-[#315c43] font-semibold text-white">
                      {user.name?.charAt(0).toUpperCase() || "U"}
                    </div>
                  )}

                  <span className="max-w-28 truncate text-sm font-medium text-[#315c43]">
                    {user.name || "My Account"}
                  </span>
                  <span className="text-xs text-[#68766c] dark:text-[#a6b8a8]">▼</span>
                </button>

                {profileOpen && (
                  <div className="absolute right-0 mt-3 w-56 rounded-xl border border-[#e5e9e2] bg-white p-2 shadow-lg dark:hover:bg-[#26392d]">
                    <div className="border-b border-[#e5e9e2] px-3 py-2">
                      <p className="truncate text-sm font-semibold text-[#315c43] dark:hover:bg-[#26392d]">
                        {user.name}
                      </p>
                      <p className="truncate text-xs text-gray-500">
                        {user.email}
                      </p>
                    </div>

                    <Link
                      href="/events/create"
                      onClick={closeMenus}
                      className="block rounded-lg px-3 py-2 text-sm text-gray-700 hover:bg-[#e9eee7] dark:hover:bg-[#26392d]"
                    >
                      Create Event
                    </Link>

                    <Link
                      href="/my-events"
                      onClick={closeMenus}
                      className="block rounded-lg px-3 py-2 text-sm text-gray-700 hover:bg-[#e9eee7] dark:hover:bg-[#26392d]"
                    >
                      Manage Events
                    </Link>

                    <Link
                      href="/joined-events"
                      onClick={closeMenus}
                      className="block rounded-lg px-3 py-2 text-sm text-gray-700 hover:bg-[#e9eee7] dark:hover:bg-[#26392d]"
                    >
                      Joined Events
                    </Link>

                    <button
                      onClick={handleLogout}
                      className="mt-1 w-full rounded-lg px-3 py-2 text-left text-sm font-medium text-red-600 hover:bg-red-50"
                    >
                      Logout
                    </button>
                  </div>
                )}
              </div>
            ) : (
              <>
                <button
                  onClick={toggleTheme}
                  aria-label="Toggle theme"
                  title="Toggle theme"
                  className="flex h-10 w-10 items-center justify-center rounded-full border border-[#e5e9e2] text-lg transition hover:bg-[#e9eee7] dark:border-[#34483a] dark:hover:bg-[#26392d]"
                >
                  {resolvedTheme === "dark" ? "☀️" : "🌙"}
                </button>
                <Link
                  href="/login"
                  className="rounded-lg px-4 py-2 text-sm font-medium text-[#315c43] transition hover:bg-[#e9eee7] dark:hover:bg-[#26392d] dark:text-white"
                >
                  Login
                </Link>

                <Link
                  href="/register"
                  className="rounded-lg bg-[#315c43] px-4 py-2 text-sm font-medium text-white transition hover:bg-[#244832]"
                >
                  Register
                </Link>
              </>
            )}
          </div>

          {/* Mobile Hamburger Button */}
          <button
            onClick={() => setMenuOpen(!menuOpen)}
            aria-label={
              menuOpen ? "Close navigation menu" : "Open navigation menu"
            }
            aria-expanded={menuOpen}
            className="flex h-10 w-10 items-center justify-center rounded-lg border border-[#e5e9e2] text-[#315c43] transition hover:bg-[#e9eee7] dark:hover:bg-[#26392d] dark:text-gray-400 md:hidden"
          >
            {menuOpen ? (
              <span className="text-2xl leading-none">×</span>
            ) : (
              <span className="text-xl leading-none">☰</span>
            )}
          </button>
        </div>

        {/* Mobile Navigation Menu */}
        {menuOpen && (
          <div className="border-t border-[#e5e9e2] py-4 md:hidden">
            <div className="flex flex-col gap-2">
              <Link
                href="/events"
                onClick={closeMenus}
                className="rounded-lg px-3 py-3 text-sm font-medium text-[#405448] hover:bg-[#e9eee7] dark:text-[#d1dfd2] dark:hover:bg-[#26392d]"
              >
                Upcoming Events
              </Link>
              <button
                onClick={toggleTheme}
                className="flex items-center gap-3 rounded-lg px-3 py-3 text-left text-sm font-medium text-[#405448] hover:bg-[#e9eee7] dark:text-[#e5eee5] dark:hover:bg-[#26392d] md:hidden"
              >
                <span>{resolvedTheme === "dark" ? "☀️" : "🌙"}</span>
                {resolvedTheme === "dark"
                  ? "Switch to Light Mode"
                  : "Switch to Dark Mode"}
              </button>

              {isPending ? (
                <div className="mx-3 h-9 animate-pulse rounded-lg bg-[#e9eee7] dark:hover:bg-[#26392d]" />
              ) : user ? (
                <>
                  <div className="flex items-center gap-3 border-t border-[#e5e9e2] px-3 py-4">
                    {user.image ? (
                      <Image
                        src={user.image}
                        alt={user.name || "Profile"}
                        width={40}
                        height={40}
                        unoptimized
                        className="h-10 w-10 rounded-full object-cover"
                      />
                    ) : (
                      <div className="flex h-10 w-10 items-center justify-center rounded-full bg-[#315c43] font-semibold text-white">
                        {user.name?.charAt(0).toUpperCase() || "U"}
                      </div>
                    )}

                    <div className="min-w-0">
                      <p className="truncate text-sm font-semibold text-[#315c43]">
                        {user.name || "My Account"}
                      </p>
                      <p className="truncate text-xs text-gray-500">
                        {user.email}
                      </p>
                    </div>
                  </div>

                  <Link
                    href="/events/create"
                    onClick={closeMenus}
                    className="rounded-lg px-3 py-3 text-sm text-gray-700 hover:bg-[#e9eee7] dark:hover:bg-[#26392d]"
                  >
                    Create Event
                  </Link>

                  <Link
                    href="/my-events"
                    onClick={closeMenus}
                    className="rounded-lg px-3 py-3 text-sm text-gray-700 hover:bg-[#e9eee7] dark:hover:bg-[#26392d]"
                  >
                    Manage Events
                  </Link>

                  <Link
                    href="/joined-events"
                    onClick={closeMenus}
                    className="rounded-lg px-3 py-3 text-sm text-gray-700 hover:bg-[#e9eee7] dark:hover:bg-[#26392d]"
                  >
                    Joined Events
                  </Link>

                  <button
                    onClick={handleLogout}
                    className="rounded-lg px-3 py-3 text-left text-sm font-medium text-red-600 hover:bg-red-50"
                  >
                    Logout
                  </button>
                </>
              ) : (
                <div className="flex gap-3 border-t border-[#e5e9e2] pt-4">
                  <Link
                    href="/login"
                    onClick={closeMenus}
                    className="flex-1 rounded-lg border border-[#315c43] px-4 py-2.5 text-center text-sm font-medium text-[#315c43] hover:bg-[#e9eee7] dark:hover:bg-[#26392d] dark:text-white"
                  >
                    Login
                  </Link>

                  <Link
                    href="/register"
                    onClick={closeMenus}
                    className="flex-1 rounded-lg bg-[#315c43] px-4 py-2.5 text-center text-sm font-medium text-white hover:bg-[#244832]"
                  >
                    Register
                  </Link>
                </div>
              )}
            </div>
          </div>
        )}
      </nav>
    </header>
  );
}
