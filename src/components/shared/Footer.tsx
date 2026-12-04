
import Link from "next/link";

const quickLinks = [
  { label: "Home", href: "/" },
  { label: "Upcoming Events", href: "/events" },
];

const communityLinks = [
  { label: "Create Event", href: "/create-event" },
  { label: "Join Our Community", href: "/register" },
];

const socialLinks = [
  { label: "Facebook", href: "https://www.facebook.com/" },
  { label: "Instagram", href: "https://www.instagram.com/" },
  { label: "LinkedIn", href: "https://www.linkedin.com/" },
  { label: "X", href: "https://x.com/" },
];

export default function Footer() {
  return (
    <footer className="bg-[#24352b] text-[#e8eee8]">
      <div className="mx-auto max-w-7xl px-5 py-14 lg:px-8">
        <div className="grid gap-12 sm:grid-cols-2 lg:grid-cols-4">
          {/* Brand */}
          <div>
            <Link
              href="/"
              className="font-(family-name:--font-playfair) text-3xl font-bold text-white"
            >
              Kindora<span className="text-[#c69b59]">.</span>
            </Link>

            <p className="mt-5 max-w-xs text-sm leading-7 text-[#b7c5b8]">
              Discover meaningful events, connect with inspiring people,
              and make a positive difference in your community.
            </p>

            <p className="mt-5 text-xs font-semibold uppercase tracking-[0.15em] text-[#c69b59]">
              Small actions. Stronger communities.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-lg font-semibold text-white">
              Quick Links
            </h3>

            <ul className="mt-5 space-y-3">
              {quickLinks.map((link) => (
                <li key={link.label}>
                  <Link
                    href={link.href}
                    className="text-sm text-[#b7c5b8] transition hover:text-[#c69b59]"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Community */}
          <div>
            <h3 className="text-lg font-semibold text-white">
              Get Involved
            </h3>

            <ul className="mt-5 space-y-3">
              {communityLinks.map((link) => (
                <li key={link.label}>
                  <Link
                    href={link.href}
                    className="text-sm text-[#b7c5b8] transition hover:text-[#c69b59]"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Social Links */}
          <div>
            <h3 className="text-lg font-semibold text-white">
              Connect With Us
            </h3>

            <ul className="mt-5 space-y-3">
              {socialLinks.map((link) => (
                <li key={link.label}>
                  <a
                    href={link.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-sm text-[#b7c5b8] transition hover:text-[#c69b59]"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="mt-14 border-t border-white/15 pt-7 text-center">
          <p className="text-sm text-[#b7c5b8]">
            © 2026 Kindora. All rights reserved.
          </p>
          <p className="mt-2 text-xs text-[#8fa393]">
            Growing kindness, together. 🌿
          </p>
        </div>
      </div>
    </footer>
  );
}
