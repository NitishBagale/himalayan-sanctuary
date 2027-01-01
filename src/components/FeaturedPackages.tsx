"use client";

import { useState } from "react";
import Link from "next/link";
import {
  ArrowRight,
  Clock,
  Mountain,
  MapPin,
  ChevronDown,
  ChevronUp,
} from "lucide-react";

const morePackages = [
  {
    name: "Ghorepani Poon Hill Trek",
    image: "/images/1.jpg",
    description:
      "Enjoy beautiful mountain views and a memorable sunrise over the Annapurna range.",
    duration: "11 Days / 10 Nights",
    difficulty: "Easy",
    price: "$1,085",
    link: "/packages/ghorepani-poon-hill-trek",
  },
  {
    name: "Mardi Base Camp Trek",
    image: "/images/2.jpg",
    description:
      "Explore peaceful forest trails, traditional villages and spectacular Himalayan scenery.",
    duration: "11 Days / 10 Nights",
    difficulty: "Moderate",
    price: "$1,085",
    link: "/packages/mardi-base-camp-trek",
  },
  {
    name: "Annapurna Base Camp Trek",
    image: "/images/3.jpg",
    description:
      "Discover the beauty of the Annapurna Sanctuary surrounded by towering mountains.",
    duration: "14 Days / 13 Nights",
    difficulty: "Moderate",
    price: "$1,335",
    link: "/packages/annapurna-base-camp-trek",
  },
];

export default function FeaturedPackages() {
  const [showMore, setShowMore] = useState(false);

  return (
    <section className="bg-white px-5 py-16 sm:px-8 md:py-20 lg:px-10">
      <div className="mx-auto max-w-300">

        {/* Section Heading */}
        <div className="mb-10 flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <span className="text-sm font-semibold uppercase tracking-widest text-[#64D721]">
              Handpicked for You
            </span>

            <h2 className="mt-3 text-3xl font-semibold leading-tight text-[#003B73] sm:text-4xl">
              Featured Adventure
            </h2>

            <p className="mt-4 text-base leading-7 text-gray-600">
              Discover unforgettable journeys through the beautiful Himalayas.
            </p>
          </div>

          <Link
            href="/packages"
            className="inline-flex w-fit shrink-0 items-center gap-2 text-sm font-semibold text-[#003B73] transition-colors duration-300 hover:text-[#64D721]"
          >
            View All Packages
            <ArrowRight size={17} />
          </Link>
        </div>

        {/* Main Featured Package */}
        <div className="grid overflow-hidden rounded-2xl border border-gray-100 bg-white shadow-sm md:grid-cols-5">

          {/* Image */}
          <div className="group relative min-h-64 overflow-hidden md:col-span-3 md:min-h-80">
            <img
              src="/images/2.jpg"
              alt="Everest Base Camp Trek"
              className="absolute inset-0 h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
            />

            <span className="absolute left-4 top-4 rounded-full bg-[#F28C18] px-4 py-2 text-xs font-semibold text-white shadow-sm">
              Most Popular
            </span>
          </div>

          {/* Details */}
          <div className="flex flex-col justify-center p-5 sm:p-6 md:col-span-2">
            <span className="text-xs font-semibold uppercase tracking-widest text-[#003B73]">
              Nepal Adventure
            </span>

            <h3 className="mt-2 text-2xl font-semibold leading-tight text-[#003B73] sm:text-3xl">
              Everest Base Camp Trek
            </h3>

            <p className="mt-3 text-sm leading-6 text-gray-600">
              Journey through stunning Himalayan landscapes, traditional Sherpa
              villages and breathtaking mountain scenery.
            </p>

            <div className="mt-5 space-y-3 border-y border-gray-100 py-4">
              <div className="flex items-center gap-3 text-sm text-gray-600">
                <Clock size={17} className="shrink-0 text-[#64D721]" />
                <span>16 Days / 15 Nights</span>
              </div>

              <div className="flex items-center gap-3 text-sm text-gray-600">
                <Mountain size={17} className="shrink-0 text-[#64D721]" />
                <span>Moderate Difficulty</span>
              </div>

              <div className="flex items-center gap-3 text-sm text-gray-600">
                <MapPin size={17} className="shrink-0 text-[#64D721]" />
                <span>Everest Region, Nepal</span>
              </div>
            </div>

            <div className="mt-4">
              <p className="text-xs text-gray-500">Starting from</p>

              <p className="mt-1 text-2xl font-bold text-[#003B73]">
                $1,985
                <span className="ml-1 text-xs font-normal text-gray-500">
                  / person
                </span>
              </p>
            </div>

            <Link
              href="/packages/everest-base-camp-trek"
              className="mt-5 inline-flex items-center justify-center gap-2 rounded-md bg-[linear-gradient(110deg,#075477_0%,#126B78_55%,#3D9870_100%)] px-6 py-3 text-sm font-semibold text-white transition-all duration-300 hover:brightness-110"
            >
              Explore Package
              <ArrowRight size={17} />
            </Link>
          </div>
        </div>

        {/* Additional Packages - Smooth Expand */}
        <div
          className={`grid gap-6 overflow-hidden transition-all duration-700 ease-in-out sm:grid-cols-2 lg:grid-cols-3 ${
            showMore
              ? "mt-6 max-h-500 translate-y-0 opacity-100"
              : "mt-0 max-h-0 translate-y-3 opacity-0 pointer-events-none"
          }`}
        >
          {morePackages.map((pkg) => (
            <div
              key={pkg.name}
              className="overflow-hidden rounded-2xl border border-gray-100 bg-white shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-[#64D721]/50 hover:shadow-xl"
            >
              {/* Image */}
              <Link
                href={pkg.link}
                className="group relative block h-48 overflow-hidden"
              >
                <img
                  src={pkg.image}
                  alt={pkg.name}
                  className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                />

                <span className="absolute left-4 top-4 rounded-full bg-[#F28C18] px-4 py-2 text-xs font-semibold text-white shadow-sm">
                  Nepal Trek
                </span>
              </Link>

              {/* Card Content */}
              <div className="p-5 sm:p-6">
                <h3 className="text-lg font-semibold leading-snug text-[#003B73]">
                  {pkg.name}
                </h3>

                <p className="mt-2 text-sm leading-6 text-gray-600">
                  {pkg.description}
                </p>

                {/* Details */}
                <div className="mt-4 flex flex-wrap gap-2">
                  <span className="inline-flex items-center gap-2 rounded-md bg-slate-50 px-3 py-2 text-xs text-gray-600">
                    <span className="flex h-7 w-7 items-center justify-center rounded-md bg-[#64D721]/15">
                      <Clock size={15} className="text-[#64D721]" />
                    </span>
                    {pkg.duration}
                  </span>

                  <span className="inline-flex items-center gap-2 rounded-md bg-slate-50 px-3 py-2 text-xs text-gray-600">
                    <span className="flex h-7 w-7 items-center justify-center rounded-md bg-[#003B73]/10">
                      <Mountain size={15} className="text-[#003B73]" />
                    </span>
                    {pkg.difficulty}
                  </span>
                </div>

                {/* Price and Link */}
                <div className="mt-5 flex items-center justify-between border-t border-gray-100 pt-4">
                  <div>
                    <p className="text-xs text-gray-500">Starting from</p>
                    <p className="mt-1 text-xl font-bold text-[#003B73]">
                      {pkg.price}
                    </p>
                  </div>

                  <Link
                    href={pkg.link}
                    className="inline-flex items-center gap-2 text-sm font-semibold text-[#003B73] transition-colors duration-300 hover:text-[#64D721]"
                  >
                    View Details
                    <ArrowRight size={16} />
                  </Link>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* View More / Show Less */}
        <div className="mt-10 flex justify-center">
          <button
            onClick={() => setShowMore((previous) => !previous)}
            className="inline-flex items-center gap-2 rounded-md border border-[#003B73] px-6 py-3 text-sm font-semibold text-[#003B73] transition-all duration-300 hover:bg-[#003B73] hover:text-white"
          >
            {showMore ? "Show Less" : "View More Adventures"}

            {showMore ? (
              <ChevronUp size={17} />
            ) : (
              <ChevronDown size={17} />
            )}
          </button>
        </div>

      </div>
    </section>
  );
}