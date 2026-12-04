import Image from "next/image";
import Link from "next/link";

export default function HeroSection() {
  return (
    <div className="bg-[#f6f4ec] dark:bg-[#17251c]">
      {/* Hero Section */}
      <section className="mx-auto grid max-w-7xl items-center gap-12 px-5 py-20 md:grid-cols-2 md:py-28 lg:px-8">
        <div>
          <span className="inline-block rounded-full bg-[#e9eee7] px-4 py-2 text-sm font-medium text-[#315c43] dark:text-[#b7d2b8] dark:bg-[#26392d]">
            ✦ Small actions create big changes
          </span>
 
          <h1 className="mt-6 font-(family-name:--font-playfair) text-5xl font-bold leading-tight text-[#24352b] md:text-6xl dark:text-[#edf3ed]">
            Make a Difference,
            <span className="block text-[#6f9471] dark:text-[#a5c5a5]">One Event at a Time.</span>
          </h1>

          <p className="mt-6 max-w-lg text-base leading-8 text-[#68766c] dark:text-[#b0beb1]">
            Discover meaningful community events, meet inspiring people, and
            turn small acts of kindness into lasting positive change.
          </p>

          <div className="mt-9 flex flex-wrap gap-4">
            <Link
              href="/events"
              className="rounded-lg bg-[#315c43] px-7 py-3.5 text-sm font-semibold text-white transition hover:bg-[#244832]"
            >
              Explore Events →
            </Link>

            <Link
              href="/register"
              className="rounded-lg border border-[#315c43] px-7 py-3.5 text-sm font-semibold text-[#315c43] transition hover:bg-[#e9eee7] dark:text-green-400"
            >
              Join Our Community
            </Link>
          </div>

          <p className="mt-8 text-sm text-[#68766c] dark:text-[#b0beb1]">
            Together, we grow kindness and strengthen communities.
          </p>
        </div>

        {/* Hero Image */}
        <div className="relative">
          <div className="absolute -inset-4 rounded-4xl bg-[#e9eee7] dark:bg-[#26392d]" />

          <div className="relative aspect-4/3 overflow-hidden rounded-3xl">
            <Image
              src="https://images.unsplash.com/photo-1778864875183-9a89ea0ac26f?w=1000&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D"
              alt="Volunteers working together for their community"
              fill
              unoptimized
              loading="eager"
              sizes="(max-width: 768px) 100vw, 50vw"
              className="object-cover opacity-80"
            />

            <div className="absolute inset-0 bg-linear-to-t from-[#24352b]/30 to-transparent" />
          </div>
        </div>
      </section>
    </div>
  );
}
