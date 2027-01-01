
"use client";

import { useState } from "react";
import Image from "next/image";
import { Star, Quote, Play, ArrowUpRight } from "lucide-react";

const VIDEO_ID = "s0C6rmIgc90";

const testimonials = [
  {
    name: "Alex Morgan",
    country: "United Kingdom",
    image: "/images/1.jpg",
    review:
      "An unforgettable Himalayan experience! Everything was well organized, and the team made the entire journey comfortable and enjoyable. Our guide was knowledgeable, friendly and always ready to help. The mountain views were absolutely breathtaking, and every day brought something new to discover. The local villages, peaceful trails and beautiful landscapes made this trip truly special. The team took care of every detail, allowing us to enjoy the adventure without worrying about anything. I would highly recommend this experience to anyone planning to explore Nepal. It was a memorable journey that we will always treasure.",
  },
  {
    name: "Sophie Williams",
    country: "Australia",
    image: "/images/2.jpg",
    review:
      "The scenery was incredible, and the local team was helpful throughout the trip. A wonderful experience from beginning to end. Everything was thoughtfully arranged, from accommodation to transportation and daily activities. Our guide shared interesting information about the local culture and made every part of the journey enjoyable. We loved meeting local people, exploring beautiful villages and experiencing the incredible Himalayan landscapes. The communication before and during the trip was excellent, and the team was always available whenever we needed assistance. I would definitely recommend this company to anyone looking for a memorable Nepal adventure.",
  },
  {
    name: "Daniel Smith",
    country: "United States",
    image: "/images/3.jpg",
    review:
      "The scenery was incredible, and the local team was helpful throughout the trip. A wonderful experience from beginning to end. Everything was thoughtfully arranged, from accommodation to transportation and daily activities. Our guide shared interesting information about the local culture and made every part of the journey enjoyable. We loved meeting local people, exploring beautiful villages and experiencing the incredible Himalayan landscapes. The communication before and during the trip was excellent, and the team was always available whenever we needed assistance. I would definitely recommend this company to anyone looking for a memorable Nepal adventure.",
  },
];

const reviewPlatforms = [
  {
    name: "Tripadvisor",
    logo: "https://cdn.simpleicons.org/tripadvisor/00AA6C",
    count: "620 Reviews",
    url: "#",
  },
  {
    name: "Google Reviews",
    logo: "https://www.gstatic.com/images/branding/product/1x/googleg_32dp.png",
    count: "1.2K Reviews",
    url: "#",
  },
  {
    name: "Facebook",
    logo: "https://cdn.simpleicons.org/facebook/1877F2",
    count: "850 Reviews",
    url: "#",
  },
  {
    name: "Trustpilot",
    logo: "https://cdn.simpleicons.org/trustpilot/00B67A",
    count: "430 Reviews",
    url: "#",
  },
];

export default function Testimonials() {
  const [expandedReviews, setExpandedReviews] = useState<number[]>([]);
  const [isVideoPlaying, setIsVideoPlaying] = useState(false);

  const toggleReview = (index: number) => {
    setExpandedReviews((previous) =>
      previous.includes(index)
        ? previous.filter((item) => item !== index)
        : [...previous, index]
    );
  };

  const playVideo = () => {
    setIsVideoPlaying(true);
  };

  return (

    <section id="trips-reviews" className="scroll-mt-40 bg-slate-50 px-5 py-16 sm:px-8 md:py-20 lg:px-10">
      <div className="mx-auto max-w-300">

        {/* SECTION HEADING */}
        <div className="mb-10 text-center">
          <span className="text-sm font-semibold uppercase tracking-widest text-[#64D721]">
            Guest Experiences
          </span>

          <h2 className="mt-3 text-3xl font-semibold leading-tight text-[#003B73] sm:text-4xl">
            What Our Travelers Say
          </h2>

          <p className="mx-auto mt-4 max-w-2xl text-base leading-7 text-gray-600">
            Every journey creates a story. Discover the experiences and
            memories shared by our travelers.
          </p>
        </div>

        {/* VIDEO REVIEW SHOWCASE */}
        <div className="mb-10 overflow-hidden rounded-2xl border border-gray-100 bg-white shadow-sm">
          <div className="grid items-center gap-8 p-5 sm:p-8 lg:grid-cols-[0.85fr_1.15fr] lg:gap-12 lg:p-10">

            {/* LEFT CONTENT */}
            <div className="px-1 py-3 lg:py-6">
              <div className="mb-6 flex items-center gap-3">
                <span className="h-px w-8 bg-[#64D721]" />

                <span className="text-xs font-semibold uppercase tracking-widest text-[#64D721]">
                  Stories From The Journey
                </span>
              </div>

              <h3 className="max-w-md text-2xl font-semibold leading-tight text-[#003B73] sm:text-3xl">
                More Than Just A Trip.
                <span className="mt-1 block text-[#003B73]">
                  A Lifetime Of Memories.
                </span>
              </h3>

              <p className="mt-4 max-w-md text-sm leading-6 text-gray-600">
                Hear directly from our travelers as they share their
                experiences, unforgettable moments and adventures in the
                Himalayas.
              </p>

              <button
                type="button"
                onClick={playVideo}
                className="group mt-7 inline-flex items-center justify-center gap-2 rounded-md bg-[linear-gradient(110deg,#075477_0%,#126B78_55%,#3D9870_100%)] px-6 py-3 text-sm font-semibold text-white transition-all duration-300 hover:brightness-110"
              >
                Watch Their Story

                <ArrowUpRight
                  size={17}
                  className="transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1"
                />
              </button>
            </div>

            {/* RIGHT VIDEO PLAYER */}
            <div className="relative w-full overflow-hidden rounded-xl bg-black shadow-lg">
              <div className="relative h-0 w-full pb-[56.25%]">
                {isVideoPlaying ? (
                  <iframe
                    src={`https://www.youtube-nocookie.com/embed/${VIDEO_ID}?autoplay=1&controls=1&rel=0&modestbranding=1`}
                    title="Traveler video testimonial"
                    className="absolute inset-0 m-0! block h-full! w-full! border-0"
                    width="100%"
                    height="100%"
                    style={{
                      position: "absolute",
                      top: 0,
                      left: 0,
                      width: "100%",
                      height: "100%",
                    }}
                    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                    referrerPolicy="strict-origin-when-cross-origin"
                    allowFullScreen
                  />
                ) : (
                  <button
                    type="button"
                    onClick={playVideo}
                    aria-label="Play traveler video testimonial"
                    className="group absolute inset-0 h-full w-full cursor-pointer"
                  >
                    <Image
                      src={`https://img.youtube.com/vi/${VIDEO_ID}/hqdefault.jpg`}
                      alt="Trekking guest testimonial video cover"
                      fill
                      priority
                      unoptimized
                      className="object-cover transition-transform duration-700 group-hover:scale-105"
                    />

                    <div className="absolute inset-0 bg-black/20 transition-colors duration-300 group-hover:bg-black/35" />

                    <div className="absolute inset-0 flex items-center justify-center">
                      <div className="flex h-16 w-16 items-center justify-center rounded-full border border-white/70 bg-white/90 text-[#003B73] shadow-xl transition-all duration-300 group-hover:scale-110 group-hover:bg-[#003B73] group-hover:text-white sm:h-20 sm:w-20">
                        <Play size={27} fill="currentColor" className="ml-1" />
                      </div>
                    </div>

                    <div className="absolute bottom-5 left-5">
                      <span className="rounded-full bg-white/95 px-4 py-2 text-xs font-semibold text-[#003B73] shadow-md">
                        Traveler Video Review
                      </span>
                    </div>
                  </button>
                )}
              </div>
            </div>
          </div>
        </div>

        {/* PERSON TESTIMONIAL CARDS */}
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {testimonials.map((testimonial, index) => {
            const expanded = expandedReviews.includes(index);
            const words = testimonial.review.trim().split(/\s+/);
            const needsExpansion = words.length > 40;

            const displayedReview = expanded
              ? testimonial.review
              : words.slice(0, 40).join(" ") +
                (needsExpansion ? "..." : "");

            return (
              <div
                key={testimonial.name}
                className="rounded-2xl border border-gray-100 bg-white p-5 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-[#64D721]/50 hover:shadow-xl sm:p-6"
              >
                <div className="flex justify-start">
                  <Quote
                    size={30}
                    className="scale-x-[-1] text-[#003B73]/20"
                    fill="currentColor"
                  />
                </div>

                <div className="mt-4 flex gap-1 text-[#F28C18]">
                  {[1, 2, 3, 4, 5].map((star) => (
                    <Star
                      key={star}
                      size={16}
                      fill="currentColor"
                      strokeWidth={1.5}
                    />
                  ))}
                </div>

                <div className="mt-4">
                  <p className="text-sm leading-6 text-gray-600">
                    "{displayedReview}"
                  </p>
                </div>

                {needsExpansion && (
                  <button
                    type="button"
                    onClick={() => toggleReview(index)}
                    className="mt-3 text-sm font-semibold text-[#003B73] transition-colors duration-300 hover:text-[#64D721]"
                  >
                    {expanded ? "Show Less" : "Show More"}
                  </button>
                )}

                <div className="mt-7 flex items-center gap-4 border-t border-gray-100 pt-5">
                  <div className="h-12 w-12 shrink-0 overflow-hidden rounded-full">
                    <Image
                      src={testimonial.image}
                      alt={testimonial.name}
                      width={96}
                      height={96}
                      className="h-full w-full object-cover"
                    />
                  </div>

                  <div>
                    <h3 className="text-sm font-semibold text-[#003B73]">
                      {testimonial.name}
                    </h3>

                    <p className="mt-1 text-xs text-gray-500">
                      {testimonial.country}
                    </p>
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {/* REVIEWS & RATINGS */}
        <div
          aria-label="Review platforms"
          className="mx-auto mt-10 max-w-5xl overflow-hidden rounded-2xl border border-[#F28C18]/40 bg-[#003B73] py-3 shadow-lg sm:py-4"
        >
          <ul className="grid grid-cols-2 divide-x divide-y divide-white/15 sm:grid-cols-4 sm:divide-y-0">
            {reviewPlatforms.map((platform) => (
              <li key={platform.name} className="min-w-0">
                <a
                  href={platform.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`View ${platform.name}`}
                  className="flex h-full min-w-0 flex-col items-center justify-center gap-1 px-1 py-3 text-center transition-colors duration-300 hover:bg-white/10 sm:flex-row sm:gap-3 sm:px-3 sm:text-left"
                >
                  <img
                    src={platform.logo}
                    alt={`${platform.name} logo`}
                    className="h-6 w-6 shrink-0 object-contain"
                    loading="lazy"
                  />

                  <div className="flex min-w-0 flex-col items-center sm:items-start">
                    <span className="whitespace-nowrap text-[11px] font-semibold leading-4 text-white sm:text-sm">
                      {platform.name}
                    </span>

                    <div className="flex flex-wrap items-center justify-center gap-x-1.5 sm:justify-start">
                      <span
                        className="flex items-center gap-0.5 text-[9px] leading-4 text-[#F28C18]"
                        role="img"
                        aria-label="Five-star visual rating"
                      >
                        {[1, 2, 3, 4, 5].map((star) => (
                          <Star
                            key={star}
                            size={10}
                            fill="currentColor"
                            strokeWidth={1}
                          />
                        ))}
                      </span>

                      <span className="whitespace-nowrap text-[10px] leading-4 text-white/75 sm:text-xs">
                        {platform.count}
                      </span>
                    </div>
                  </div>
                </a>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
