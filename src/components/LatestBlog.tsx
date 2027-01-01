
import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, CalendarDays, UserRound } from "lucide-react";

const blogs = [
  {
    category: "Travel Tips",
    date: "October 12, 2026",
    author: "Himalayan Sanctuary",
    title: "A Complete Guide to Trekking in the Himalayas",
    description:
      "Discover everything you need to know before starting your Himalayan adventure, from choosing the right trail to preparing for the journey.",
    image: "/images/4.jpg",
    link: "#",
  },
  {
    category: "Travel Tips",
    date: "September 24, 2026",
    author: "Himalayan Sanctuary",
    title: "Explore the Hidden Beauty of Nepal",
    description:
      "From peaceful mountain villages to breathtaking landscapes, discover some of the beautiful places that make Nepal special.",
    image: "/images/5.jpg",
    link: "#",
  },
  {
    category: "Travel Tips",
    date: "August 18, 2026",
    author: "Himalayan Sanctuary",
    title: "What to Pack for Your Himalayan Trek",
    description:
      "Planning a mountain adventure? Here are some useful packing essentials to help you prepare for a comfortable trekking experience.",
    image: "/images/6.jpg",
    link: "#",
  },
];

export default function LatestBlog() {
  return (
    <section className="bg-slate-50 px-5 py-16 sm:px-8 md:py-20 lg:px-10">
      <div className="mx-auto max-w-300">

        {/* Heading */}
        <div className="mb-10 flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <span className="text-sm font-semibold uppercase tracking-widest text-[#64D721]">
              Travel Stories & Inspiration
            </span>

            <h2 className="mt-3 text-3xl font-semibold leading-tight text-[#003B73] sm:text-4xl">
              Latest Travel Blogs
            </h2>

            <p className="max-w-2xl mt-4 text-base leading-7 text-gray-600">
              Explore travel tips, destination guides, and inspiring stories
              from the heart of the Himalayas.
            </p>
          </div>

          <Link
            href="/blogs"
            className="inline-flex w-fit shrink-0 items-center gap-2 text-sm font-semibold text-[#003B73] transition-colors duration-300 hover:text-[#64D721]"
          >
            View All Blogs
            <ArrowUpRight size={18} />
          </Link>
        </div>

        {/* Blog Cards */}
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {blogs.map((blog) => (
            <article
              key={blog.title}
              className="group overflow-hidden rounded-2xl border border-gray-100 bg-white shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-[#64D721]/50 hover:shadow-xl"
            >
              {/* Image */}
              <Link
                href={blog.link}
                className="relative block aspect-16/10 overflow-hidden"
              >
                <Image
                  src={blog.image}
                  alt={blog.title}
                  fill
                  className="object-cover transition-transform duration-700 group-hover:scale-105"
                />

                {/* Orange Category Badge */}
                <span className="absolute left-4 top-4 rounded-full bg-[#F28C18] px-4 py-2 text-xs font-semibold text-white shadow-sm">
                  {blog.category}
                </span>
              </Link>

              {/* Content */}
              <div className="p-5 sm:p-6">

                {/* Published Date & Author */}
                <div className="flex flex-wrap items-center gap-x-4 gap-y-2 text-xs text-gray-500">
                  <span className="flex items-center gap-2">
                    <CalendarDays size={14} className="text-[#64D721]" />
                    {blog.date}
                  </span>

                  <span className="flex items-center gap-2">
                    <UserRound size={14} className="text-[#64D721]" />
                    {blog.author}
                  </span>
                </div>

                {/* Title */}
                <h3 className="mt-4 text-lg font-semibold leading-snug text-[#003B73] transition-colors duration-300 group-hover:text-[#64D721]">
                  {blog.title}
                </h3>

                {/* Description */}
                <p className="mt-3 text-sm leading-6 text-gray-600">
                  {blog.description}
                </p>

                {/* Read More */}
                <Link
                  href={blog.link}
                  className="mt-5 inline-flex items-center gap-2 text-sm font-semibold text-[#003B73] transition-all duration-300 hover:gap-3 hover:text-[#64D721]"
                >
                  Read More
                  <ArrowUpRight size={17} />
                </Link>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
