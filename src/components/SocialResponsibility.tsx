
"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import {
  ArrowRight,
  HeartHandshake,
  ChevronDown,
  ChevronUp,
  MapPin,
  CalendarDays,
} from "lucide-react";

export default function SocialResponsibility() {
  const [showMore, setShowMore] = useState(false);

  return (
    <section className="bg-slate-50 px-5 py-16 sm:px-8 md:py-20 lg:px-10">
      <div className="mx-auto max-w-300">
        {/* Main Section */}
        <div className="grid items-start gap-10 lg:grid-cols-2 lg:gap-16">
          {/* Image */}
          <div className="relative mx-auto w-full md:max-w-150 lg:max-w-none">
            <div className="relative aspect-4/3 overflow-hidden rounded-2xl">
              <Image
                src="/images/flood.png"
                alt="Communities affected by natural disasters in Nepal"
                fill
                className="object-cover"
                sizes="(max-width: 767px) 100vw, (max-width: 1023px) 80vw, 50vw"
              />
            </div>

            <div className="absolute -bottom-5 right-5 flex items-center gap-3 rounded-xl bg-white p-4 shadow-lg sm:right-8">
              <div className="flex size-11 items-center justify-center rounded-full bg-[#64D721]/10 text-[#64D721]">
                <HeartHandshake size={23} />
              </div>

              <div>
                <p className="text-sm font-semibold text-[#003B73]">
                  Together for Nepal
                </p>
                <p className="text-xs text-gray-500">
                  Supporting local communities
                </p>
              </div>
            </div>
          </div>

          {/* Content */}
          <div>
            <div className="flex items-center gap-3">
              <span className="h-px w-8 bg-[#64D721]" />
              <p className="text-sm font-semibold uppercase tracking-widest text-[#64D721]">
                Our Social Responsibility
              </p>
            </div>

            <h2 className="mt-3 text-3xl font-semibold leading-tight text-[#003B73] sm:text-4xl">
              Beyond Adventures,
              <span className="block text-[#64D721]">
                Making a Difference.
              </span>
            </h2>

            <p className="mb-7 mt-4 text-base leading-7 text-gray-600">
              Our commitment to Nepal goes beyond exploring the Himalayas.
              We believe tourism plays an important role in supporting local
              communities, preserving livelihoods and creating opportunities.
              During challenging times, we continue to stand with Nepal and
              encourage responsible travel.
            </p>

            {/* Our Commitment */}
            <div className="mb-8 rounded-xl border border-gray-100 bg-white p-5 shadow-sm sm:p-6">
              <p className="mb-2 text-xs font-semibold uppercase tracking-widest text-[#F28C18]">
                Our Commitment
              </p>

              <h3 className="mb-3 text-lg font-semibold leading-snug text-[#003B73]">
                Standing With Nepal
              </h3>

              <p className="text-sm leading-6 text-gray-600">
                Every visit makes a difference. Choosing Nepal means
                supporting local guides, hotels, transport providers,
                small businesses and families whose livelihoods depend
                on tourism.
              </p>
            </div>

            <Link
              href="/social-responsibility"
              className="group inline-flex items-center justify-center gap-2 rounded-md bg-[linear-gradient(110deg,#075477_0%,#126B78_55%,#3D9870_100%)] px-6 py-3 text-sm font-semibold text-white transition-all duration-300 hover:brightness-110"
            >
              Discover Our Initiatives
              <ArrowRight
                size={18}
                className="transition-transform duration-300 group-hover:translate-x-1"
              />
            </Link>
          </div>
        </div>

        {/* Expandable Initiatives */}
        <div className="mt-14 sm:mt-16">
          <div
            className={`grid grid-cols-1 gap-6 overflow-hidden transition-all duration-500 ease-in-out sm:grid-cols-2 lg:grid-cols-3 ${
              showMore
                ? "max-h-250 translate-y-0 opacity-100"
                : "max-h-0 translate-y-4 opacity-0"
            }`}
            aria-hidden={!showMore}
          >
            {/* Nepal Initiative Card */}
            <article className="overflow-hidden rounded-2xl border border-gray-100 bg-white shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-[#64D721]/50 hover:shadow-xl">
              <div className="relative aspect-16/10 overflow-hidden">
                <Image
                  src="/images/1.jpg"
                  alt="Nepal tourism and Himalayan travel"
                  fill
                  className="object-cover transition-transform duration-500 hover:scale-105"
                  sizes="(max-width: 1024px) 100vw, 33vw"
                />

                <span className="absolute left-4 top-4 rounded-full bg-[#F28C18] px-4 py-2 text-xs font-semibold text-white shadow-sm">
                  Support
                </span>
              </div>

              <div className="p-5 sm:p-6">
                <div className="mb-4 flex flex-wrap items-center gap-x-5 gap-y-2 text-xs text-gray-500">
                  <span className="flex items-center gap-1.5">
                    <MapPin size={15} className="text-[#F28C18]" />
                    Nepal
                  </span>

                  <span className="flex items-center gap-1.5">
                    <CalendarDays size={15} className="text-[#F28C18]" />
                    December 2026
                  </span>
                </div>

                <h3 className="mb-3 text-lg font-semibold leading-snug text-[#003B73]">
                  Standing With Nepal's Tourism Community
                </h3>

                <p className="mb-5 text-sm leading-6 text-gray-600">
                  Standing in solidarity with communities affected by
                  natural calamities and encouraging visitors to support
                  Nepal's local tourism industry and livelihoods.
                </p>

                <p className="mb-5 border-t border-gray-100 pt-4 text-xs leading-6 text-gray-500">
                  Promoting responsible travel while Nepal's affected
                  communities work towards recovery.
                </p>

                <Link
                  href="/social-responsibility/nepal-tourism-support"
                  className="group inline-flex items-center gap-2 text-sm font-semibold text-[#003B73] transition-colors duration-300 hover:text-[#64D721]"
                >
                  Explore Initiative
                  <ArrowRight
                    size={17}
                    className="transition-transform duration-300 group-hover:translate-x-1"
                  />
                </Link>
              </div>
            </article>
          </div>

          {/* See More / Show Less - All Devices */}
          <div className="mt-6 flex justify-center">
            <button
              type="button"
              onClick={() => setShowMore((prev) => !prev)}
              aria-expanded={showMore}
              className="group inline-flex items-center gap-2 text-sm font-semibold text-[#003B73] transition-colors duration-300 hover:text-[#64D721]"
            >
              {showMore ? "Show Less" : "See More Initiatives"}

              {showMore ? (
                <ChevronUp size={18} />
              ) : (
                <ChevronDown
                  size={18}
                  className="transition-transform duration-300 group-hover:translate-y-1"
                />
              )}
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
