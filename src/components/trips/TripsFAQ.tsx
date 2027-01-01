
"use client";

import { useState } from "react";
import { ChevronDown } from "lucide-react";

const faqs = [
  {
    question: "How difficult is the Everest trek?",
    answer:
      "The Everest trek is considered moderate to challenging. You should have a reasonable level of fitness and be comfortable walking for several hours on mountain trails.",
  },
  {
    question: "What is the best time for the Everest trek?",
    answer:
      "Spring (March to May) and autumn (September to November) are generally the best seasons, offering more favorable trekking conditions and mountain views.",
  },
  {
    question: "Do I need previous trekking experience?",
    answer:
      "Previous trekking experience is helpful but not always necessary. Regular walking and preparation before the trip can help you get ready for the journey.",
  },
  {
    question: "What permits are required for the trek?",
    answer:
      "Trekkers generally need the required local entry permits for the Everest region. Your trekking agency can help arrange the necessary permits.",
  },
  {
    question: "What type of accommodation is available?",
    answer:
      "Accommodation is generally provided in local teahouses and mountain lodges along the trekking route. Facilities become more basic at higher elevations.",
  },
  {
    question: "Are meals included during the trek?",
    answer:
      "Meal arrangements depend on your selected package. Please check the package details to confirm which meals are included.",
  },
  {
    question: "Do I need travel insurance?",
    answer:
      "Travel insurance covering high-altitude trekking and emergency helicopter evacuation is strongly recommended.",
  },
  {
    question: "Can I customize my trekking departure date?",
    answer:
      "Yes, private departures can usually be arranged around your preferred travel dates, subject to availability and confirmation.",
  },
];

export default function TripsFAQ() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section
      id="faqs"
      className="scroll-mt-40 w-full bg-white py-16 md:py-20"
    >
      <div className="w-full">
        {/* Section Heading */}
        <div className="mb-10">
          <span className="text-sm font-semibold uppercase tracking-widest text-[#64D721]">
            Frequently Asked Questions
          </span>

          <h2 className="mt-3 text-3xl font-semibold leading-tight text-[#003B73] sm:text-4xl">
            Got Questions?
          </h2>

          <p className="mt-4 max-w-2xl text-base leading-7 text-gray-600">
            Find answers to common questions about the Everest trekking
            experience, preparation, and travel arrangements.
          </p>
        </div>

        {/* FAQ Accordion */}
        <div className="w-full">
          {faqs.map((faq, index) => {
            const isOpen = openIndex === index;

            return (
              <div
                key={faq.question}
                className="border-b border-gray-200"
              >
                <button
                  type="button"
                  onClick={() => setOpenIndex(isOpen ? null : index)}
                  aria-expanded={isOpen}
                  className="flex w-full items-center justify-between gap-5 py-5 text-left"
                >
                  <span className="text-sm font-semibold leading-6 text-[#003B73] transition-colors duration-200 sm:text-base">
                    {faq.question}
                  </span>

                  <span
                    className={`flex size-8 shrink-0 items-center justify-center rounded-full transition-all duration-300 ${
                      isOpen
                        ? "bg-[#003B73] text-white"
                        : "bg-gray-100 text-[#003B73]"
                    }`}
                  >
                    <ChevronDown
                      size={17}
                      className={`transition-transform duration-300 ${
                        isOpen ? "rotate-180" : ""
                      }`}
                    />
                  </span>
                </button>

                <div
                  className={`grid transition-all duration-300 ease-in-out ${
                    isOpen
                      ? "grid-rows-[1fr] pb-5 opacity-100"
                      : "grid-rows-[0fr] opacity-0"
                  }`}
                >
                  <div className="overflow-hidden">
                    <p className="max-w-3xl pr-8 text-sm leading-6 text-gray-600">
                      {faq.answer}
                    </p>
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
