
"use client";

import { useState } from "react";
import {
  Route,
  Mountain,
  CalendarDays,
  ChevronDown,
} from "lucide-react";

const tabs = [
  { id: "outline", label: "Trip Outline", icon: Route },
  { id: "itinerary", label: "Itinerary", icon: CalendarDays },
  { id: "elevation", label: "Altitude Chart", icon: Mountain },
];

const outline = [
  { day: "Day 01", title: "Kathmandu Arrival" },
  { day: "Day 02", title: "Kathmandu Valley Sightseeing" },
  { day: "Day 03", title: "Drive from Kathmandu to Pokhara" },
  { day: "Day 04", title: "Drive to Birethanti and Trek to Ulleri" },
  { day: "Day 05", title: "Trek from Ulleri to Ghorepani" },
  { day: "Day 06", title: "Poon Hill Hike and Trek to Tadapani" },
  { day: "Day 07", title: "Tadapani to Ghandruk and Pokhara" },
  { day: "Day 08", title: "Drive from Pokhara to Kathmandu" },
  { day: "Day 09", title: "Departure Day" },
];

const itineraryDays = [
  {
    day: "Day 01",
    title: "Arrival in Kathmandu",
    altitude: "1,300m / 4,264ft",
    description:
      "Arrive in Kathmandu and transfer to your hotel. Take some time to relax and prepare for your upcoming journey.",
    duration: "~6-7 hours",
    accommodation: "Lodge",
  },
  {
    day: "Day 02",
    title: "Kathmandu Valley Sightseeing",
    altitude: "1,300m / 4,264ft",
    description:
      "Explore the cultural and historical attractions of Kathmandu Valley, including its temples, heritage sites and traditional architecture.",
    duration: "To be confirmed",
    accommodation: "Lodge",
  },
  {
    day: "Day 03",
    title: "Drive from Kathmandu to Pokhara",
    altitude: "915m / 3,002ft",
    description:
      "Enjoy a scenic drive from Kathmandu to Pokhara, passing beautiful hills, rivers and countryside landscapes.",
    duration: "To be confirmed",
    accommodation: "Lodge",
  },
  {
    day: "Day 04",
    title: "Drive to Birethanti and Trek to Ulleri",
    altitude: "1,960m / 6,430ft",
    description:
      "Drive from Pokhara to Birethanti and begin your trek towards Ulleri through traditional villages and mountain trails.",
    duration: "To be confirmed",
    accommodation: "Lodge",
  },
  {
    day: "Day 05",
    title: "Trek from Ulleri to Ghorepani",
    altitude: "2,840m / 9,318ft",
    description:
      "Continue trekking through beautiful forests and mountain scenery until reaching Ghorepani.",
    duration: "To be confirmed",
    accommodation: "Lodge",
  },
  {
    day: "Day 06",
    title: "Poon Hill Hike and Trek to Tadapani",
    altitude: "Poon Hill: 3,210m / 10,531ft | Tadapani: 2,610m / 8,563ft",
    description:
      "Hike to Poon Hill for spectacular Himalayan sunrise views, then continue trekking to Tadapani.",
    duration: "To be confirmed",
    accommodation: "Lodge",
  },
  {
    day: "Day 07",
    title: "Tadapani to Ghandruk and Pokhara",
    altitude: "Ghandruk: 1,940m / 6,365ft",
    description:
      "Trek from Tadapani to the traditional village of Ghandruk before continuing your journey back to Pokhara.",
    duration: "To be confirmed",
    accommodation: "Lodge",
  },
  {
    day: "Day 08",
    title: "Drive from Pokhara to Kathmandu",
    altitude: "1,300m / 4,264ft",
    description:
      "Enjoy the scenic drive back to Kathmandu and transfer to your hotel.",
    duration: "To be confirmed",
    accommodation: "Lodge",
  },
  {
    day: "Day 09",
    title: "Departure Day",
    altitude: "1,300m / 4,264ft",
    description:
      "Transfer to the airport for your departure, marking the end of your Himalayan adventure.",
    duration: "To be confirmed",
    accommodation: "Not included",
  },
];

export default function TripsItinerary() {
  const [activeTab, setActiveTab] = useState("outline");
  const [openItineraryDay, setOpenItineraryDay] = useState<number | null>(0);

  return (
    <section
      id="packages"
      className="scroll-mt-40 w-full bg-white py-16 md:py-20"
    >
      <div className="w-full">
        {/* Common Heading */}
        <div className="mb-10">
          <span className="text-sm font-semibold uppercase tracking-widest text-[#64D721]">
            Plan Your Journey
          </span>

          <h2 className="mt-3 text-3xl font-semibold leading-tight text-[#003B73] sm:text-4xl">
            Trip Itinerary
          </h2>

          <p className="mt-4 max-w-2xl text-base leading-7 text-gray-600">
            Explore the journey, discover each day's activities and understand
            the altitude changes throughout your Himalayan adventure.
          </p>
        </div>

        {/* Tabs */}
        <div className="mb-5 grid grid-cols-3 border-b border-gray-200">
          {tabs.map((tab) => {
            const Icon = tab.icon;
            const isActive = activeTab === tab.id;

            return (
              <button
                key={tab.id}
                type="button"
                onClick={() => setActiveTab(tab.id)}
                className={`relative flex min-h-12 items-center justify-center gap-2 px-1 py-3 text-xs font-semibold transition-colors focus:outline-none focus-visible:outline-none focus-visible:ring-0 sm:gap-2 sm:text-sm ${
                  isActive
                    ? "text-[#003B73]"
                    : "text-gray-500 hover:text-[#003B73]"
                }`}
              >
                <Icon size={16} />
                <span>{tab.label}</span>

                {isActive && (
                  <span className="absolute bottom-0 left-0 h-0.75 w-full bg-[#64D721]" />
                )}
              </button>
            );
          })}
        </div>

        {/* TRIP OUTLINE */}
        {activeTab === "outline" && (
          <div>
            <h3 className="mb-1 text-lg font-semibold leading-snug text-[#003B73]">
              Trip Outline
            </h3>

            <p className="mb-4 text-sm leading-6 text-gray-600">
              A quick overview of your journey from arrival to departure.
            </p>

            <div className="divide-y divide-gray-100 border-y border-gray-100">
              {outline.map((item) => (
                <div
                  key={item.day}
                  className="flex items-center gap-4 py-2.5"
                >
                  <span className="w-14 shrink-0 text-xs font-semibold text-[#64D721]">
                    {item.day}
                  </span>

                  <h4 className="text-sm font-semibold leading-6 text-[#003B73] sm:text-base">
                    {item.title}
                  </h4>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* ITINERARY */}
        {activeTab === "itinerary" && (
          <div>
            <h3 className="mb-1 text-lg font-semibold leading-snug text-[#003B73]">
              Day-by-Day Itinerary
            </h3>

            <p className="mb-5 text-sm leading-6 text-gray-600">
              Explore the activities and experiences planned for each day.
            </p>

            <div className="relative ml-3 border-l-2 border-dotted border-gray-300">
              {itineraryDays.map((item, index) => {
                const isOpen = openItineraryDay === index;

                return (
                  <div
                    key={item.day}
                    className="relative pb-5 pl-7 last:pb-0"
                  >
                    {/* Timeline Dot */}
                    <span className="absolute -left-1.75 top-1.5 size-3 rounded-full border-2 border-white bg-[#003B73] ring-1 ring-[#003B73]" />

                    {/* Day Heading */}
                    <button
                      type="button"
                      aria-expanded={isOpen}
                      onClick={() =>
                        setOpenItineraryDay(isOpen ? null : index)
                      }
                      className="flex w-full items-start justify-between gap-3 text-left focus:outline-none focus-visible:outline-none focus-visible:ring-0"
                    >
                      <div className="min-w-0">
                        <span className="mb-1 block text-xs font-semibold uppercase tracking-wider text-[#64D721]">
                          {item.day}
                        </span>

                        <h4 className="text-sm font-semibold leading-6 text-[#003B73] sm:text-base">
                          {item.title}
                        </h4>

                        <span className="mt-1 block text-xs text-gray-500">
                          {item.altitude}
                        </span>
                      </div>

                      <ChevronDown
                        size={17}
                        className={`mt-1 shrink-0 text-[#003B73] transition-transform duration-300 ease-in-out ${
                          isOpen ? "rotate-180" : "rotate-0"
                        }`}
                      />
                    </button>

                    {/* Smooth Animated Details */}
                    <div
                      className={`grid transition-[grid-template-rows,opacity,margin] duration-300 ease-in-out ${
                        isOpen
                          ? "mt-3 grid-rows-[1fr] opacity-100"
                          : "mt-0 grid-rows-[0fr] opacity-0"
                      }`}
                    >
                      <div className="min-h-0 overflow-hidden">
                        <div className="rounded-lg border border-gray-100 bg-slate-50 p-4 sm:p-5">
                          <p className="text-sm leading-6 text-gray-600">
                            {item.description}
                          </p>

                          <div className="mt-4 grid grid-cols-2 gap-3 border-t border-gray-200 pt-3">
                            <div>
                              <span className="mb-1 block text-xs font-semibold text-[#003B73]">
                                Duration:
                              </span>

                              <p className="text-sm leading-6 text-gray-600">
                                {item.duration}
                              </p>
                            </div>

                            <div>
                              <span className="mb-1 block text-xs font-semibold text-[#003B73]">
                                Accommodation:
                              </span>

                              <p className="text-sm leading-6 text-gray-600">
                                {item.accommodation}
                              </p>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        )}

        {/* ALTITUDE CHART */}
        {activeTab === "elevation" && (
          <div>
            <h3 className="mb-1 text-lg font-semibold leading-snug text-[#003B73]">
              Altitude Chart
            </h3>

            <p className="mb-5 text-sm leading-6 text-gray-600">
              Understand the altitude changes throughout your Himalayan journey.
            </p>

            <div className="mb-6 grid grid-cols-3 border-y border-gray-200">
              <div className="py-4 pr-2 sm:pr-5">
                <p className="mb-1.5 text-xs font-medium uppercase text-gray-500 sm:tracking-wider">
                  Maximum Altitude
                </p>

                <p className="text-lg font-semibold text-[#003B73] sm:text-2xl">
                  5,545m
                </p>

                <p className="mt-1 text-xs text-gray-500">
                  Kala Patthar
                </p>
              </div>

              <div className="border-x border-gray-200 px-2 py-4 sm:px-5">
                <p className="mb-1.5 text-xs font-medium uppercase text-gray-500 sm:tracking-wider">
                  Starting Altitude
                </p>

                <p className="text-lg font-semibold text-[#003B73] sm:text-2xl">
                  1,400m
                </p>

                <p className="mt-1 text-xs text-gray-500">
                  Kathmandu
                </p>
              </div>

              <div className="py-4 pl-2 sm:pl-5">
                <p className="mb-1.5 text-xs font-medium uppercase text-gray-500 sm:tracking-wider">
                  Total Duration
                </p>

                <p className="text-lg font-semibold text-[#003B73] sm:text-2xl">
                  14 Days
                </p>

                <p className="mt-1 text-xs text-gray-500">
                  Day 1 – Day 14
                </p>
              </div>
            </div>

            {/* Mountain Profile */}
            <div>
              <div className="mb-3 flex items-center justify-between gap-3">
                <h4 className="text-sm font-semibold leading-6 text-[#003B73] sm:text-base">
                  Elevation Profile
                </h4>

                <span className="text-xs text-gray-500">
                  Altitude in metres
                </span>
              </div>

              <div className="w-full overflow-hidden">
                <svg
                  viewBox="0 0 700 300"
                  className="h-auto w-full"
                  role="img"
                  aria-label="Illustrative mountain elevation profile"
                >
                  <defs>
                    <linearGradient
                      id="mountainFill"
                      x1="0"
                      y1="0"
                      x2="0"
                      y2="1"
                    >
                      <stop
                        offset="0%"
                        stopColor="#64D721"
                        stopOpacity="0.28"
                      />
                      <stop
                        offset="100%"
                        stopColor="#64D721"
                        stopOpacity="0.02"
                      />
                    </linearGradient>
                  </defs>

                  {[70, 120, 170, 220].map((y) => (
                    <line
                      key={y}
                      x1="35"
                      y1={y}
                      x2="675"
                      y2={y}
                      stroke="#E5E7EB"
                      strokeDasharray="4 5"
                    />
                  ))}

                  <path
                    d="
                      M 35 220
                      L 75 200
                      L 120 180
                      L 165 190
                      L 205 155
                      L 250 140
                      L 295 160
                      L 340 115
                      L 385 95
                      L 425 120
                      L 470 75
                      L 510 45
                      L 550 70
                      L 590 110
                      L 625 150
                      L 675 185
                      L 675 245
                      L 35 245
                      Z
                    "
                    fill="url(#mountainFill)"
                  />

                  <path
                    d="
                      M 35 220
                      L 75 200
                      L 120 180
                      L 165 190
                      L 205 155
                      L 250 140
                      L 295 160
                      L 340 115
                      L 385 95
                      L 425 120
                      L 470 75
                      L 510 45
                      L 550 70
                      L 590 110
                      L 625 150
                      L 675 185
                    "
                    fill="none"
                    stroke="#003B73"
                    strokeWidth="3"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />

                  <circle
                    cx="510"
                    cy="45"
                    r="6"
                    fill="#64D721"
                    stroke="white"
                    strokeWidth="3"
                  />

                  <text
                    x="510"
                    y="29"
                    fontSize="12"
                    textAnchor="middle"
                    fill="#003B73"
                    fontWeight="600"
                  >
                    5,545m
                  </text>

                  <circle
                    cx="35"
                    cy="220"
                    r="5"
                    fill="#64D721"
                    stroke="white"
                    strokeWidth="2"
                  />

                  <text
                    x="35"
                    y="265"
                    fontSize="11"
                    fill="#6B7280"
                  >
                    Kathmandu
                  </text>

                  <text
                    x="675"
                    y="265"
                    fontSize="11"
                    textAnchor="end"
                    fill="#6B7280"
                  >
                    Descent
                  </text>
                </svg>
              </div>

              <div className="mt-2 flex items-center gap-2">
                <span className="size-2 shrink-0 rounded-full bg-[#64D721]" />

                <p className="text-xs leading-5 text-gray-500">
                  Illustrative mountain profile showing the overall ascent and
                  descent.
                </p>
              </div>
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
