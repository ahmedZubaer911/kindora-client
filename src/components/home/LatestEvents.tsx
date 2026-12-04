import Image from "next/image";
import Link from "next/link";

const sampleEvents = [
  {
    id: "1",
    title: "Community Tree Plantation",
    type: "Environment",
    date: "December 12, 2026",
    location: "Dhaka, Bangladesh",
    image: "https://images.unsplash.com/photo-1441974231531-c6227db76b6e",
  },
  {
    id: "2",
    title: "Food Distribution Drive",
    type: "Social Welfare",
    date: "December 15, 2026",
    location: "Rangpur, Bangladesh",
    image: "https://images.unsplash.com/photo-1593113598332-cd288d649433",
  },
  {
    id: "3",
    title: "Community Cleanup",
    type: "Environment",
    date: "December 18, 2026",
    location: "Chattogram, Bangladesh",
    image: "https://images.unsplash.com/photo-1618477461853-cf6ed80faba5",
  },
  {
    id: "4",
    title: "Free Education Workshop",
    type: "Education",
    date: "December 20, 2026",
    location: "Dhaka, Bangladesh",
    image: "https://images.unsplash.com/photo-1509062522246-3755977927d7",
  },
  {
    id: "5",
    title: "Winter Clothes Donation",
    type: "Social Welfare",
    date: "December 22, 2026",
    location: "Rajshahi, Bangladesh",
    image: "https://images.unsplash.com/photo-1489987707025-afc232f7ea0f",
  },
  {
    id: "6",
    title: "Animal Care Volunteer Day",
    type: "Animal Welfare",
    date: "December 25, 2026",
    location: "Sylhet, Bangladesh",
    image: "https://images.unsplash.com/photo-1450778869180-41d0601e046e",
  },
];

export default function LatestEvents() {
  return (
    <section className="bg-white px-5 py-20 lg:px-8 dark:bg-[#17251c]">
      <div className="mx-auto max-w-7xl">
        {/* Section Heading */}
        <div className="mb-12 text-center">
          <span className="text-sm font-semibold uppercase tracking-[0.2em] text-[#6f9471] dark:text-[#edf3ed]">
            Make an Impact
          </span>

          <h2 className="mt-3 font-(family-name:--font-playfair) text-4xl font-bold text-[#24352b] md:text-5xl dark:text-green-200">
            Upcoming Events
          </h2>

          <p className="mx-auto mt-4 max-w-2xl text-[#68766c] dark:text-[#a6b8a8]">
            Find meaningful opportunities to connect, contribute, and make your
            community a better place.
          </p>
        </div>

        {/* Event Cards */}
        <div className="grid gap-7 sm:grid-cols-2 lg:grid-cols-3">
          {sampleEvents.map((event) => (
            <article
              key={event.id}
              className="group overflow-hidden rounded-2xl border border-[#e8ece5] bg-[#faf9f6] transition duration-300 hover:-translate-y-1 hover:shadow-xl dark:bg-[#223328] 	dark:border-[#34483a]"
            >
              <div className="relative h-52 overflow-hidden">
                <Image
                  src={event.image}
                  alt={event.title}
                  fill
                  unoptimized
                  loading="eager"
                  sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                  className="object-cover transition duration-500 group-hover:scale-105"
                />

                <span className="absolute left-4 top-4 rounded-full bg-white/95 px-3 py-1.5 text-xs font-semibold text-[#315c43] dark:bg-[#26392d] dark:text-[#b7d2b8]">
                  {event.type}
                </span>
              </div>

              <div className="p-5">
                <h3 className="font-(family-name:--font-playfair) text-xl font-bold text-[#24352b] dark:text-[#e8eee8]">
                  {event.title}
                </h3>

                <div className="mt-4 space-y-2 text-sm text-[#68766c] dark:text-[#a6b8a8]">
                  <p>📅 {event.date}</p>
                  <p>📍 {event.location}</p>
                </div>

                <div className="mt-5 flex justify-center">
                  <Link
                    href="/events"
                    className="inline-flex items-center gap-2 rounded-lg border border-[#315c43] px-5 py-2.5 text-sm font-semibold bg-[#315c43] text-white transition hover:bg-[#244832 dark:border-[#8eae91] dark:text-[#b7d2b8] dark:hover:bg-[#26392d]"
                  >
                    View Details <span>→</span>
                  </Link>
                </div>
              </div>
            </article>
          ))}
        </div>

        {/* View All Button */}
        <div className="mt-12 text-center">
          <Link
            href="/events"
            className="inline-flex items-center gap-2 rounded-lg bg-[#315c43] px-7 py-3.5 text-sm font-semibold text-white transition hover:bg-[#244832]"
          >
            Explore All Events <span>→</span>
          </Link>
        </div>
      </div>
    </section>
  );
}
