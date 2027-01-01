"use client";

import { useState } from "react";
import { ChevronDown } from "lucide-react";

const faqs = [
  {
    question: "What is the best time to visit Nepal?",
    answer:
      "Spring (March to May) and autumn (September to November) are generally popular seasons for trekking and exploring Nepal because of their favorable weather and mountain views.",
  },
  {
    question: "Do I need previous trekking experience?",
    answer:
      "Not necessarily. We offer adventures for different experience levels, including beginner-friendly hikes and more challenging treks. Choose a trip that matches your experience and fitness level.",
  },
  {
    question: "Can I customize my trekking itinerary?",
    answer:
      "Yes! You can discuss your preferred destinations, travel dates, duration, and interests with our team. We can help plan an itinerary around your requirements.",
  },
  {
    question: "Do I need permits for trekking in Nepal?",
    answer:
      "Many trekking regions require permits or entry fees. The requirements depend on your chosen route and destination. Our team can help explain which permits are needed for your trip.",
  },
  {
    question: "What accommodation is available during treks?",
    answer:
      "Accommodation depends on the trekking route. Many popular trails have teahouses and lodges, while some remote destinations may require camping arrangements.",
  },
  {
    question: "Will I have a guide during my trek?",
    answer:
      "Guiding arrangements depend on the package you choose. We can help arrange an experienced local guide to support you throughout your journey.",
  },
  {
    question: "What should I pack for a Himalayan trek?",
    answer:
      "Your packing list depends on the season, destination, and trek duration. Generally, you should prepare suitable clothing, comfortable trekking footwear, personal essentials, and any required medication.",
  },
  {
    question: "How can I book a trip with Himalayan Sanctuary Adventure?",
    answer:
      "You can contact our team through the website to discuss your preferred trip. Share your travel dates and requirements, and our team can guide you through the booking process.",
  },
];

export default function FAQs() {
  const [activeIndex, setActiveIndex] = useState<number | null>(0);

  return (
    <section className="bg-white px-5 py-16 sm:px-8 md:py-20 lg:px-10">
      <div className="mx-auto max-w-300">
        {/* Heading */}
        <div className="mb-10 text-center">
          <span className="text-sm font-semibold uppercase tracking-widest text-[#64D721]">
            Got Questions?
          </span>

          <h2 className="mt-3 text-3xl font-semibold leading-tight text-[#003B73] sm:text-4xl">
            Frequently Asked Questions
          </h2>

          <p className="mx-auto max-w-2xl mt-4 text-base leading-7 text-gray-600">
            Find answers to common questions about trekking, travel planning,
            and exploring the Himalayas with us.
          </p>
        </div>

        {/* FAQ Accordion */}
        <div className="mx-auto max-w-4xl space-y-3">
          {faqs.map((faq, index) => {
            const isOpen = activeIndex === index;

            return (
              <div
                key={faq.question}
                className={`overflow-hidden rounded-xl border transition-colors duration-300 ${
                  isOpen
                    ? "border-[#64D721]/50 bg-slate-50 shadow-sm"
                    : "border-gray-100 bg-white hover:border-[#003B73]/30"
                }`}
              >
                <button
                  type="button"
                  onClick={() =>
                    setActiveIndex(isOpen ? null : index)
                  }
                  aria-expanded={isOpen}
                  className="flex w-full items-center justify-between gap-5 px-5 py-5 text-left sm:px-6"
                >
                  <span className="text-sm font-semibold leading-6 text-[#003B73] sm:text-base">
                    {faq.question}
                  </span>

                  <span
                    className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-full transition-all duration-300 ${
                      isOpen
                        ? "rotate-180 bg-[#003B73] text-white"
                        : "bg-gray-100 text-[#003B73]"
                    }`}
                  >
                    <ChevronDown size={18} />
                  </span>
                </button>

                {/* Smooth Answer Animation */}
                <div
                  className={`grid transition-[grid-template-rows,opacity] duration-500 ease-in-out ${
                    isOpen
                      ? "grid-rows-[1fr] opacity-100"
                      : "grid-rows-[0fr] opacity-0"
                  }`}
                >
                  <div className="overflow-hidden">
                    <div className="px-5 pb-5 sm:px-6">
                      <div className="border-t border-gray-200 pt-4">
                        <p className="text-sm leading-6 text-gray-600">
                          {faq.answer}
                        </p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}