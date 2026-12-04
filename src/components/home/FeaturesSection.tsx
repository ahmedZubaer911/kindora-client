const features = [
  {
    icon: "🔎",
    title: "Discover Events",
    description:
      "Explore meaningful events and find opportunities to contribute to your community.",
  },
  {
    icon: "🤝",
    title: "Connect with People",
    description:
      "Meet like-minded people who share your passion for helping others.",
  },
  {
    icon: "🌱",
    title: "Make an Impact",
    description:
      "Turn small acts of kindness into meaningful and lasting community changes.",
  },
  {
    icon: "📅",
    title: "Track Participation",
    description:
      "Keep your joined events organized and never miss an opportunity to participate.",
  },
];

export default function FeaturesSection() {
  return (
    <section className="bg-[#f6f4ec] px-5 py-20 lg:px-8 dark:bg-[#17251c]">
      <div className="mx-auto max-w-7xl">
        {/* Section Heading */}
        <div className="mx-auto mb-14 max-w-2xl text-center">
          <span className="text-sm font-semibold uppercase tracking-[0.2em] text-[#6f9471] dark:text-[#edf3ed]">
            Why Kindora?
          </span>

          <h2 className="mt-3 font-(family-name:--font-playfair) text-4xl font-bold text-[#24352b] md:text-5xl dark:text-green-200">
            Small Actions, Big Possibilities
          </h2>

          <p className="mt-4 leading-7 text-[#68766c] dark:text-[#a6b8a8]">
            Everything you need to discover opportunities, connect with others,
            and create positive change.
          </p>
        </div>

        {/* Feature Cards */}
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4 ">
          {features.map((feature) => (
            <article
              key={feature.title}
              className="group rounded-2xl border border-[#e5e9e2] bg-white p-7 text-center transition duration-300 hover:-translate-y-2 hover:shadow-xl dark:text-[#e8eee8] dark:bg-[#223328] dark:border-[#34483a]"
            >
              <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-2xl bg-[#e9eee7] text-3xl transition duration-300 group-hover:scale-110 dark:bg-[#26392d]">
                {feature.icon}
              </div>

              <h3 className="mt-6 font-(family-name:--font-playfair) text-xl font-bold text-[#315c43] dark:text-[#e8eee8]">
                {feature.title}
              </h3>

              <p className="mt-3 text-sm leading-7 text-[#68766c] dark:text-[#a6b8a8]">
                {feature.description}
              </p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
