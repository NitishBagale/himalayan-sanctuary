import Link from "next/link";
import { ArrowUpRight } from "lucide-react";

const destinations = [
  {
    name: "Bhutan",
    description:
      "Discover peaceful valleys, traditional architecture and Himalayan heritage.",
    image: "/images/1.jpg",
    link: "/destination/bhutan",
  },
  {
    name: "India",
    description:
      "Experience fascinating history, vibrant traditions and beautiful landscapes.",
    image: "/images/2.jpg",
    link: "/destination/india",
  },
  {
    name: "Tibet",
    description:
      "Explore ancient monasteries, dramatic landscapes and Tibetan culture.",
    image: "/images/3.jpg",
    link: "/destination/tibet",
  },
];

export default function ExploreBeyondBorders() {
  return (
    <section className="bg-white px-5 py-16 sm:px-8 md:py-20 lg:px-10">
      <div className="mx-auto max-w-300">
        <div className="mb-10 flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between">
          <div className="max-w-2xl">
            <span className="text-sm font-semibold uppercase tracking-widest text-[#64D721]">
              Beyond Nepal
            </span>

            <h2 className="mt-3 text-3xl font-semibold leading-tight text-[#003B73] sm:text-4xl">
              Explore Beyond Borders
            </h2>

            <p className="mt-4 text-base leading-7 text-gray-600">
              Discover remarkable destinations, diverse cultures and
              unforgettable journeys beyond Nepal.
            </p>
          </div>

          <Link
            href="/destination"
            className="inline-flex w-fit shrink-0 items-center gap-2 text-sm font-semibold text-[#003B73] transition-colors duration-300 hover:text-[#64D721]"
          >
            Explore All Destinations
            <ArrowUpRight size={18} />
          </Link>
        </div>

        <div className="grid items-stretch gap-6 lg:grid-cols-2">
          {/* Featured destination */}
          <Link
            href="/destination/nepal"
            className="group relative min-h-100 overflow-hidden rounded-2xl"
          >
            <img
              src="/images/2.jpg"
              alt="Explore Nepal"
              className="absolute inset-0 h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
            />

            <div className="absolute inset-0 bg-linear-to-t from-black/80 via-black/20 to-transparent" />

            <div className="absolute bottom-0 left-0 p-5 sm:p-6">

              <h3 className="text-2xl font-semibold leading-tight text-white sm:text-3xl">
                Nepal
              </h3>

              <p className="mt-2 max-w-sm text-sm leading-6 text-white/85">
                Discover the Himalayas, beautiful landscapes and unforgettable
                cultural experiences.
              </p>

              <span className="mt-5 inline-flex items-center gap-2 text-sm font-semibold text-white transition-all group-hover:gap-3">
                Explore Nepal
                <ArrowUpRight size={18} />
              </span>
            </div>
          </Link>

          {/* Other destinations */}
          <div className="flex min-h-100 flex-col justify-between gap-3">
            {destinations.map((destination) => (
              <Link
                key={destination.name}
                href={destination.link}
                className="group flex min-h-0 flex-1 items-center gap-5 rounded-2xl p-3 transition-colors duration-300 hover:bg-slate-50"
              >
                <div className="h-28 w-28 shrink-0 overflow-hidden rounded-xl sm:h-32 sm:w-36">
                  <img
                    src={destination.image}
                    alt={destination.name}
                    className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-110"
                  />
                </div>

                <div className="flex-1">
                  <h3 className="text-lg font-semibold leading-snug text-[#003B73] transition-colors duration-300 group-hover:text-[#64D721]">
                    {destination.name}
                  </h3>

                  <p className="mt-2 text-sm leading-6 text-gray-600">
                    {destination.description}
                  </p>

                  <span className="mt-3 inline-flex items-center gap-2 text-sm font-semibold text-[#003B73]">
                    Discover More
                    <ArrowUpRight size={16} />
                  </span>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}