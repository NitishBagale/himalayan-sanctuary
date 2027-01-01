
"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import {
  ArrowUpRight,
  ChevronLeft,
  ChevronRight,
} from "lucide-react";

const activities = [
  {
    title: "Trekking",
    trips: 12,
    description: "Explore beautiful Himalayan trails and mountain villages.",
    image: "/images/1.jpg",
    link: "/activities/trekking",
  },
  {
    title: "Tours",
    trips: 18,
    description: "Discover Nepal through scenic journeys and experiences.",
    image: "/images/2.jpg",
    link: "/activities/tours",
  },
  {
    title: "Peak Climbing",
    trips: 6,
    description: "Experience exciting climbing adventures in the Himalayas.",
    image: "/images/3.jpg",
    link: "/activities/peak-climbing",
  },
  {
    title: "Adventure",
    trips: 9,
    description: "Discover exciting outdoor experiences across Nepal.",
    image: "/images/1.jpg",
    link: "/activities/adventure",
  },
  {
    title: "Cultural Experiences",
    trips: 8,
    description: "Explore Nepal's traditions, heritage and historic places.",
    image: "/images/2.jpg",
    link: "/activities/cultural-tours",
  },
  {
    title: "Wildlife & Nature",
    trips: 5,
    description: "Discover Nepal's forests, wildlife and natural beauty.",
    image: "/images/3.jpg",
    link: "/activities/wildlife-tours",
  },
];

export default function ExploreByActivity() {
  const [index, setIndex] = useState(0);
  const [animate, setAnimate] = useState(false);
  const [visibleCount, setVisibleCount] = useState(3);

  // Responsive carousel
  useEffect(() => {
    const getVisibleCount = () => {
      if (window.innerWidth < 640) return 1;
      if (window.innerWidth < 1024) return 2;
      return 3;
    };

    const updateLayout = () => {
      const nextCount = getVisibleCount();

      setVisibleCount((current) => {
        if (current === nextCount) return current;
        return nextCount;
      });

      setIndex(0);
      setAnimate(false);
    };

    updateLayout();

    window.addEventListener("resize", updateLayout);

    return () => {
      window.removeEventListener("resize", updateLayout);
    };
  }, []);

  const extendedActivities = [
    ...activities.slice(-visibleCount),
    ...activities,
    ...activities.slice(0, visibleCount),
  ];

  const currentIndex = index + visibleCount;

  const move = (direction: number) => {
    setAnimate(true);
    setIndex((current) => current + direction);
  };

  const handleTransitionEnd = () => {
    if (index >= activities.length) {
      setAnimate(false);
      setIndex(0);
    } else if (index < 0) {
      setAnimate(false);
      setIndex(activities.length - 1);
    }
  };

  return (
    <section className="overflow-hidden bg-white px-5 py-16 sm:px-8 md:py-20 lg:px-10">
      <div className="mx-auto max-w-300">

        {/* SECTION HEADING */}
        <div className="mb-10 flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between">
          <div className="max-w-2xl">
            <span className="text-sm font-semibold uppercase tracking-widest text-[#64D721]">
              Find Your Experience
            </span>

            <h2 className="mt-3 text-3xl font-semibold leading-tight text-[#003B73] sm:text-4xl">
              Explore Nepal by Activity
            </h2>

            <p className="mt-4 text-base leading-7 text-gray-600">
              Discover unforgettable experiences, from Himalayan adventures
              to cultural journeys and peaceful nature escapes.
            </p>
          </div>

          {/* CONTROLS */}
          <div className="flex shrink-0 items-center justify-between gap-2 sm:justify-start sm:gap-3">
            <Link
              href="/activities"
              className="mr-auto text-sm font-semibold text-[#003B73] transition-colors duration-300 hover:text-[#64D721] sm:mr-3"
            >
              Explore All
            </Link>

            <button
              type="button"
              onClick={() => move(-1)}
              aria-label="Previous activities"
              className="flex h-10 w-10 items-center justify-center rounded-full border border-gray-200 text-[#003B73] transition-colors hover:border-[#003B73] hover:bg-[#003B73] hover:text-white sm:h-11 sm:w-11"
            >
              <ChevronLeft size={21} />
            </button>

            <button
              type="button"
              onClick={() => move(1)}
              aria-label="Next activities"
              className="flex h-10 w-10 items-center justify-center rounded-full border border-gray-200 text-[#003B73] transition-colors hover:border-[#003B73] hover:bg-[#003B73] hover:text-white sm:h-11 sm:w-11"
            >
              <ChevronRight size={21} />
            </button>
          </div>
        </div>

        {/* RESPONSIVE CAROUSEL */}
        <div className="overflow-hidden">
          <div
            className={`flex gap-4 sm:gap-5 lg:gap-6 ${
              animate
                ? "transition-transform duration-500 ease-in-out"
                : "transition-none"
            }`}
            style={{
              transform: `translateX(calc(-${currentIndex * (100 / visibleCount)}% - ${currentIndex * (visibleCount === 1 ? 16 : visibleCount === 2 ? 20 : 24) / visibleCount}px))`,
            }}
            onTransitionEnd={handleTransitionEnd}
          >
            {extendedActivities.map((activity, i) => (
              <Link
                key={`${activity.title}-${i}`}
                href={activity.link}
                className="group relative h-72 min-w-0 flex-none basis-full overflow-hidden rounded-2xl bg-[#003B73] shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-xl sm:basis-[calc((100%-1.25rem)/2)] lg:basis-[calc((100%-3rem)/3)] sm:h-80 lg:h-90"
              >
                <img
                  src={activity.image}
                  alt={activity.title}
                  className="absolute inset-0 h-full w-full object-cover transition-transform duration-700 group-hover:scale-110"
                />

                <div className="absolute inset-0 bg-linear-to-t from-black/85 via-black/20 to-transparent transition-all duration-300 group-hover:via-black/40" />

                <span className="absolute right-4 top-4 rounded-full bg-[#F28C18] px-4 py-2 text-xs font-semibold text-white shadow-sm">
                  {activity.trips} Trips
                </span>

                <div className="absolute inset-x-0 bottom-0 p-5 sm:p-6">
                  <h3 className="text-lg font-semibold leading-snug text-white transition-colors duration-300 group-hover:text-[#64D721]">
                    {activity.title}
                  </h3>

                  <p className="mt-2 text-sm leading-6 text-white/80">
                    {activity.description}
                  </p>

                  <div className="mt-3 flex items-center gap-2 text-sm font-semibold text-white transition-all duration-300 group-hover:gap-3 sm:mt-4">
                    Discover More
                    <ArrowUpRight
                      size={16}
                      className="transition-transform duration-300 group-hover:translate-x-1"
                    />
                  </div>
                </div>

                {/* HOVER GRADIENT LINE */}
                <span
                  className="absolute inset-x-0 bottom-0 h-1 origin-left scale-x-0 bg-linear-to-r from-[#003B73] to-[#F28C18] transition-transform duration-500 group-hover:scale-x-100"
                  aria-hidden="true"
                />
              </Link>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
