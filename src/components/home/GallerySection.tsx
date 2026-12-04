import Image from "next/image";

const galleryImages = [
  {
    src: "https://images.unsplash.com/photo-1531206715517-5c0ba140b2b8",
    alt: "Volunteers working together",
    title: "Community Togetherness",
  },
  {
    src: "https://images.unsplash.com/photo-1559027615-cd4628902d4a",
    alt: "People participating in a community activity",
    title: "Making a Difference",
  },
  {
    src: "https://images.unsplash.com/photo-1469571486292-0ba58a3f068b",
    alt: "Volunteers helping others",
    title: "Spreading Kindness",
  },
  {
    src: "https://images.unsplash.com/photo-1511632765486-a01980e01a18",
    alt: "People enjoying time together",
    title: "Building Connections",
  },
];

export default function GallerySection() {
  return (
    <section className="bg-[#faf9f6] py-20 dark:bg-[#17251c]">
      <div className="mx-auto max-w-7xl px-5 lg:px-8">
        <div className="mx-auto mb-12 max-w-2xl text-center">
          <span className="text-sm font-semibold uppercase tracking-[0.2em] text-[#6f9471]">
            Moments That Matter
          </span>

          <h2 className="mt-3 font-(family-name:--font-playfair) text-3xl font-bold text-[#24352b] md:text-4xl dark:text-[#edf3ed]">
            Kindness in Action
          </h2>

          <p className="mt-4 leading-7 text-[#68766c] dark:text-[#a6b8a8]">
            Every small action creates a meaningful story. Take a look at the
            people and moments making our communities stronger.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {galleryImages.map((image) => (
            <div
              key={image.title}
              className="group relative h-72 overflow-hidden rounded-2xl"
            >
              <Image
                src={image.src}
                alt={image.alt}
                fill
                unoptimized
                loading="lazy"
                sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                className="object-cover transition duration-500 group-hover:scale-110"
              />

              <div className="absolute inset-0 bg-linear-to-t from-[#17251c]/80 via-transparent to-transparent" />

              <h3 className="absolute inset-0 flex items-baseline-last justify-center px-4 text-center text-lg font-semibold text-white pb-4">
                {image.title}
              </h3>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
