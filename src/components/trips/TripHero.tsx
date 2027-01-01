
"use client";

import { Fragment, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import {
  X,
  ChevronLeft,
  ChevronRight,
  Home,
  Images,
  ArrowUpRight,
} from "lucide-react";

const galleryImages = [
  {
    src: "/images/1.jpg",
    alt: "Himalayan mountain adventure",
  },
  {
    src: "/images/2.jpg",
    alt: "Mountain trekking landscape",
  },
  {
    src: "/images/3.jpg",
    alt: "Scenic Himalayan destination",
  },
  {
    src: "/images/4.jpg",
    alt: "Nepal mountain scenery",
  },
  {
    src: "/images/5.jpg",
    alt: "Adventure in Nepal",
  },
];

const breadcrumbParents = ["Nepal", "Trekking", "Everest Trekking"];

export default function TripsHero() {
  const [activeImage, setActiveImage] = useState<number | null>(null);

  const showNext = () => {
    if (activeImage !== null) {
      setActiveImage((activeImage + 1) % galleryImages.length);
    }
  };

  const showPrevious = () => {
    if (activeImage !== null) {
      setActiveImage(
        (activeImage - 1 + galleryImages.length) % galleryImages.length
      );
    }
  };

  return (
    <section className="overflow-hidden bg-white px-5 py-16 sm:px-8 md:py-20 lg:px-10">
      <div className="mx-auto max-w-300">

        {/* Breadcrumb */}
        <nav className="mb-8 flex flex-wrap items-center gap-2.5 text-xs font-medium sm:text-sm">
          <Link
            href="/"
            className="flex items-center gap-1.5 text-gray-500 transition-colors hover:text-[#003B73]"
          >
            <Home size={14} />
            Home
          </Link>

          {breadcrumbParents.map((label) => (
            <Fragment key={label}>
              <span className="text-gray-300">/</span>
              <span className="text-gray-500">{label}</span>
            </Fragment>
          ))}

          <span className="text-gray-300">/</span>

          <span className="font-semibold text-[#003B73]">
            Everest Base Camp Trek
          </span>
        </nav>

        {/* Heading Area - same columns as the image gallery */}
        <div className="mb-10 grid grid-cols-1 gap-6 lg:grid-cols-4 lg:items-end lg:gap-1.5">
          <div className="lg:col-span-3">

            {/* Eyebrow */}
            <span className="block text-sm font-semibold uppercase tracking-widest text-[#64D721]">
              Discover Nepal
            </span>

            {/* Heading */}
            <strong className="mt-3 block text-3xl font-semibold leading-tight text-[#003B73] sm:text-4xl md:text-5xl">
              Everest Base Camp Trekking
            </strong>

            {/* Description */}
            <p className="mt-4 text-base leading-7 text-gray-600">
              Experience the breathtaking beauty of the Everest region,
              discover traditional Sherpa villages, walk through spectacular
              Himalayan landscapes, and enjoy unforgettable mountain views
              on your journey to the heart of the Himalayas.
            </p>
          </div>

          {/* Gallery Label */}
          <div className="flex items-center gap-3 justify-self-start border-l-2 border-[#64D721] pl-4 lg:mb-1 lg:justify-self-end">
            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[#003B73]/5 text-[#003B73]">
              <Images size={19} />
            </div>

            <div>
              <p className="text-sm font-semibold text-[#003B73]">
                Explore the moments
              </p>

              <p className="text-xs text-gray-500">
                A glimpse of your next adventure
              </p>
            </div>
          </div>
        </div>

        {/* Image Gallery */}
        <div className="relative">
          <div className="grid grid-cols-2 gap-1.5 overflow-hidden lg:grid-cols-4 lg:grid-rows-2">

            {/* Main Image */}
            <button
              type="button"
              onClick={() => setActiveImage(0)}
              aria-label="Open Himalayan mountain adventure image"
              className="group relative col-span-2 row-span-2 h-65 cursor-pointer overflow-hidden rounded-l-2xl text-left sm:h-85 lg:h-105"
            >
              <Image
                src={galleryImages[0].src}
                alt={galleryImages[0].alt}
                fill
                priority
                sizes="(max-width: 1024px) 100vw, 50vw"
                className="object-cover transition-transform duration-700 ease-out group-hover:scale-105"
              />

              <div className="absolute inset-0 bg-linear-to-t from-black/50 via-transparent to-transparent opacity-70 transition-opacity duration-500 group-hover:opacity-100" />

              <div className="absolute bottom-5 left-5 flex items-center gap-2 text-white transition-transform duration-300 group-hover:translate-x-1 sm:bottom-7 sm:left-7">
                <span className="text-sm font-medium">
                  Discover Nepal
                </span>

                <ArrowUpRight size={17} />
              </div>

              <div className="absolute right-4 top-4 rounded-full border border-white/30 bg-black/20 px-3 py-1.5 text-xs font-medium tracking-wider text-white backdrop-blur-sm">
                FEATURED VIEW
              </div>
            </button>

            {/* Smaller Images */}
            {galleryImages.slice(1).map((image, index) => (
              <button
                key={image.src}
                type="button"
                onClick={() => setActiveImage(index + 1)}
                aria-label={`Open gallery image ${index + 2}`}
                className={`group relative h-40 cursor-pointer overflow-hidden text-left sm:h-55 lg:h-51.75 ${
                  index === 1
                    ? "rounded-tr-2xl"
                    : index === 3
                      ? "rounded-br-2xl"
                      : ""
                }`}
              >
                <Image
                  src={image.src}
                  alt={image.alt}
                  fill
                  sizes="(max-width: 1024px) 50vw, 25vw"
                  className="object-cover transition-transform duration-700 ease-out group-hover:scale-110"
                />

                <div className="absolute inset-0 bg-black/0 transition-colors duration-500 group-hover:bg-black/20" />

                <div className="absolute bottom-3 right-3 flex h-8 w-8 translate-y-2 items-center justify-center rounded-full bg-white/90 text-[#003B73] opacity-0 shadow-lg transition-all duration-300 group-hover:translate-y-0 group-hover:opacity-100">
                  <ArrowUpRight size={16} />
                </div>
              </button>
            ))}
          </div>

          {/* Gallery Count */}
          <button
            type="button"
            onClick={() => setActiveImage(0)}
            className="absolute bottom-4 right-4 flex items-center gap-2 rounded-full border border-white/20 bg-[#003B73]/85 px-4 py-2.5 text-xs font-medium text-white shadow-lg backdrop-blur-md transition-colors hover:bg-[#003B73] sm:bottom-5 sm:right-5"
          >
            <Images size={15} />
            View all 5 photos
          </button>
        </div>
      </div>

      {/* Gallery Lightbox */}
      {activeImage !== null && (
        <div
          className="fixed inset-0 z-999 flex items-center justify-center bg-black/95 p-4 backdrop-blur-md sm:p-8"
          onClick={() => setActiveImage(null)}
        >
          {/* Close Button */}
          <button
            type="button"
            onClick={() => setActiveImage(null)}
            aria-label="Close gallery"
            className="absolute right-5 top-5 z-20 flex h-11 w-11 items-center justify-center rounded-full border border-white/15 bg-white/10 text-white transition-all duration-300 hover:rotate-90 hover:bg-white/20 sm:right-8 sm:top-7"
          >
            <X size={22} />
          </button>

          {/* Gallery Heading */}
          <div className="absolute left-5 top-6 sm:left-8 sm:top-8">
            <p className="text-xs font-semibold uppercase tracking-widest text-[#64D721]">
              Himalayan Sanctuary Adventure
            </p>

            <p className="mt-1 text-sm text-white/60">
              Explore our journey
            </p>
          </div>

          {/* Previous Button */}
          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              showPrevious();
            }}
            aria-label="Previous image"
            className="absolute left-3 z-20 flex h-11 w-11 items-center justify-center rounded-full border border-white/20 bg-white/10 text-white shadow-lg transition-all duration-300 hover:scale-110 hover:bg-white hover:text-[#003B73] sm:left-8 sm:h-14 sm:w-14"
          >
            <ChevronLeft size={26} />
          </button>

          {/* Active Image */}
          <div
            className="relative h-[65vh] w-full max-w-5xl sm:h-[72vh]"
            onClick={(e) => e.stopPropagation()}
          >
            <Image
              src={galleryImages[activeImage].src}
              alt={galleryImages[activeImage].alt}
              fill
              priority
              sizes="(max-width: 1024px) 100vw, 80vw"
              className="object-contain"
            />
          </div>

          {/* Next Button */}
          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              showNext();
            }}
            aria-label="Next image"
            className="absolute right-3 z-20 flex h-11 w-11 items-center justify-center rounded-full border border-white/20 bg-white/10 text-white shadow-lg transition-all duration-300 hover:scale-110 hover:bg-white hover:text-[#003B73] sm:right-8 sm:h-14 sm:w-14"
          >
            <ChevronRight size={26} />
          </button>

          {/* Bottom Gallery Controls */}
          <div
            className="absolute bottom-5 left-1/2 flex -translate-x-1/2 flex-col items-center gap-3 sm:bottom-7"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Thumbnails */}
            <div className="flex items-center gap-2">
              {galleryImages.map((image, index) => (
                <button
                  key={image.src}
                  type="button"
                  onClick={() => setActiveImage(index)}
                  aria-label={`View image ${index + 1}`}
                  className={`relative h-10 w-14 overflow-hidden rounded-md transition-all duration-300 sm:h-12 sm:w-16 ${
                    activeImage === index
                      ? "scale-110 ring-2 ring-[#64D721] ring-offset-2 ring-offset-black"
                      : "opacity-50 hover:opacity-100"
                  }`}
                >
                  <Image
                    src={image.src}
                    alt={image.alt}
                    fill
                    sizes="64px"
                    className="object-cover"
                  />
                </button>
              ))}
            </div>

            {/* Counter */}
            <p className="text-xs font-medium tracking-widest text-white/70">
              <span className="text-white">
                {String(activeImage + 1).padStart(2, "0")}
              </span>
              {" / "}
              {String(galleryImages.length).padStart(2, "0")}
            </p>
          </div>
        </div>
      )}
    </section>
  );
}
