"use client";

import { useState } from "react";
import Link from "next/link";
import {
  ArrowRight,
  Mountain,
  Star,
  CalendarDays,
} from "lucide-react";

const treks = [
  {
    id: 1,
    name: "Ghorepani Poon Hill Trek",
    image: "/images/1.jpg",
    tag: "Great for Beginners",
    description:
      "Discover beautiful mountain villages, peaceful forest trails and unforgettable sunrise views over the Annapurna range.",
    difficulty: "Easy",
    duration: "11 Days / 10 Nights",
    price: "$1,085",
  },
  {
    id: 2,
    name: "Mardi Base Camp Trek",
    image: "/images/2.jpg",
    tag: "Hidden Gem",
    description:
      "Explore scenic trails through lush forests and traditional villages with breathtaking views of the Annapurna Himalayas.",
    difficulty: "Moderate",
    duration: "11 Days / 10 Nights",
    price: "$1,085",
  },
  {
    id: 3,
    name: "Annapurna Base Camp Trek",
    image: "/images/3.jpg",
    tag: "Popular",
    description:
      "Journey into the spectacular Annapurna Sanctuary, surrounded by some of the most impressive Himalayan peaks.",
    difficulty: "Moderate",
    duration: "14 Days / 13 Nights",
    price: "$1,335",
  },
  {
    id: 4,
    name: "Everest Base Camp Trek",
    image: "/images/4.jpg",
    tag: "Bestseller",
    description:
      "Experience the legendary Everest region, Sherpa culture and incredible views of the world's highest mountain.",
    difficulty: "Moderate",
    duration: "16 Days / 15 Nights",
    price: "$1,985",
  },
  {
    id: 5,
    name: "Upper Mustang Trek",
    image: "/images/5.jpg",
    tag: "Unique Experience",
    description:
      "Explore fascinating landscapes, ancient monasteries and traditional Tibetan-influenced culture.",
    difficulty: "Moderate",
    duration: "15 Days / 14 Nights",
    price: "$1,085",
  },
  {
    id: 6,
    name: "Annapurna Circuit Trek",
    image: "/images/6.jpg",
    tag: "Classic Adventure",
    description:
      "Travel through diverse landscapes, remote mountain settlements and spectacular Himalayan passes.",
    difficulty: "Moderate",
    duration: "18 Days / 17 Nights",
    price: "$1,985",
  },
];

function TrekCard({ trek }: { trek: (typeof treks)[number] }) {
  return (
    <article className="group overflow-hidden rounded-2xl border border-gray-100 bg-white shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-[#64D721]/50 hover:shadow-xl">
      <div className="relative h-52 overflow-hidden">
        <img
          src={trek.image}
          alt={trek.name}
          className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
        />

        <span className="absolute left-4 top-4 rounded-full bg-[#F28C18] px-4 py-2 text-xs font-semibold text-white shadow-sm">
          {trek.tag}
        </span>
      </div>

      <div className="p-5 sm:p-6">
        <h3 className="text-lg font-semibold leading-snug text-[#003B73] transition-colors group-hover:text-[#64D721]">
          {trek.name}
        </h3>

        <p className="mt-2 line-clamp-2 text-sm leading-6 text-gray-600">
          {trek.description}
        </p>

        <div className="mt-3 flex items-center gap-1">
          {Array.from({ length: 5 }).map((_, index) => (
            <Star
              key={index}
              size={15}
              className="fill-[#F28C18] text-[#F28C18]"
            />
          ))}
        </div>

        <div className="mt-3 flex flex-wrap gap-2">
          <span className="inline-flex items-center gap-1.5 rounded-md bg-slate-50 px-3 py-2 text-xs font-medium text-[#003B73]">
            <Mountain size={14} className="text-[#64D721]" />
            {trek.difficulty}
          </span>

          <span className="inline-flex items-center gap-1.5 rounded-md bg-slate-50 px-3 py-2 text-xs font-medium text-[#003B73]">
            <CalendarDays size={14} className="text-[#64D721]" />
            {trek.duration}
          </span>
        </div>

        <div className="mt-4 flex items-center justify-between border-t border-gray-100 pt-4">
          <div>
            <p className="text-xs text-gray-500">Starting from</p>
            <p className="mt-0.5 text-xl font-bold text-[#003B73]">
              {trek.price}
            </p>
          </div>

          <Link
            href={`/trekking-in-nepal/${trek.name
              .toLowerCase()
              .replaceAll(" ", "-")}`}
            className="inline-flex items-center gap-1.5 rounded-md bg-[linear-gradient(110deg,#075477_0%,#126B78_55%,#3D9870_100%)] px-4 py-2.5 text-sm font-semibold text-white transition-all duration-300 hover:brightness-110"
          >
            Details
            <ArrowRight size={15} />
          </Link>
        </div>
      </div>
    </article>
  );
}

export default function TopNepalTreks() {
  const [showAll, setShowAll] = useState(false);

  return (
    <section className="bg-slate-50 px-5 py-16 sm:px-8 md:py-20 lg:px-10">
      <div className="mx-auto max-w-300">
        <div className="mb-10 flex flex-col justify-between gap-5 md:flex-row md:items-end">
          <div className="max-w-2xl">
            <span className="text-sm font-semibold uppercase tracking-widest text-[#64D721]">
              Explore Nepal
            </span>

            <h2 className="mt-3 text-3xl font-semibold leading-tight text-[#003B73] sm:text-4xl">
              Discover Nepal's Most Popular Treks
            </h2>

            <p className="mt-4 text-base leading-7 text-gray-600">
              From iconic Himalayan base camps to remote mountain trails,
              discover unforgettable trekking experiences across Nepal.
            </p>
          </div>
        </div>

        {/* FIRST THREE CARDS */}
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {treks.slice(0, 3).map((trek) => (
            <TrekCard key={trek.id} trek={trek} />
          ))}
        </div>

        {/* REMAINING THREE CARDS */}
        <div
          className={`grid grid-cols-1 gap-6 overflow-hidden transition-all duration-700 ease-in-out sm:grid-cols-2 lg:grid-cols-3 ${
            showAll
              ? "mt-6 max-h-500 translate-y-0 opacity-100"
              : "max-h-0 translate-y-6 opacity-0"
          }`}
          aria-hidden={!showAll}
        >
          {treks.slice(3, 6).map((trek) => (
            <TrekCard key={trek.id} trek={trek} />
          ))}
        </div>

        {/* EXPLORE ALL / SHOW LESS */}
        <div className="mt-10 flex justify-center">
          <button
            type="button"
            onClick={() => setShowAll(!showAll)}
            aria-expanded={showAll}
            className="inline-flex items-center gap-2 text-sm font-semibold text-[#003B73] transition-colors duration-300 hover:text-[#64D721]"
          >
            {showAll ? "Show Less" : "Explore All Treks"}

            <ArrowRight
              size={18}
              className={`transition-transform duration-300 ${
                showAll ? "-rotate-90" : "rotate-90"
              }`}
            />
          </button>
        </div>
      </div>
    </section>
  );
}