
"use client";

import { useEffect, useState } from "react";

const navigationItems = [
  { label: "Overview", id: "overview" },
  { label: "Facts", id: "trek-facts" },
  { label: "Highlights", id: "highlights" },
  { label: "Itinerary", id: "packages" },
  { label: "Trip Info", id: "trek-information" },
  { label: "Cost Inclusions", id: "cost-includes-excludes" },
  { label: "Availability", id: "dates-availability" },
  { label: "FAQ", id: "faqs" },
  { label: "Reviews", id: "trips-reviews" },
];

export default function TripsNavigation() {
  const [activeSection, setActiveSection] = useState("overview");

  useEffect(() => {
    const handleScroll = () => {
      const offset = 220;
      let currentSection = "overview";

      navigationItems.forEach((item) => {
        const section = document.getElementById(item.id);

        if (section && section.getBoundingClientRect().top <= offset) {
          currentSection = item.id;
        }
      });

      setActiveSection(currentSection);
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    handleScroll();

    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const handleNavigation = (id: string) => {
    const section = document.getElementById(id);

    if (!section) return;

    const navHeight = 160;
    const sectionTop =
      section.getBoundingClientRect().top +
      window.scrollY -
      navHeight;

    window.scrollTo({
      top: sectionTop,
      behavior: "smooth",
    });

    setActiveSection(id);
  };

  return (
    <nav className="sticky top-20 z-40 w-full border-y border-gray-100 bg-white px-5 shadow-sm sm:px-8 lg:px-10">
      <div className="mx-auto max-w-300">
        <div className="flex items-center overflow-x-auto scrollbar-hide">
          <div className="flex min-w-max items-center gap-6 sm:gap-8 lg:gap-10">
            {navigationItems.map((item) => {
              const isActive = activeSection === item.id;

              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => handleNavigation(item.id)}
                  className={`relative flex h-16 shrink-0 items-center whitespace-nowrap text-xs font-medium transition-colors duration-300 sm:text-sm ${
                    isActive
                      ? "text-[#003B73]"
                      : "text-gray-500 hover:text-[#003B73]"
                  }`}
                >
                  {item.label}

                  <span
                    className={`absolute bottom-0 left-0 h-0.75 w-full rounded-t-full bg-[#64D721] transition-transform duration-300 ${
                      isActive ? "scale-x-100" : "scale-x-0"
                    }`}
                  />
                </button>
              );
            })}
          </div>
        </div>
      </div>
    </nav>
  );
}
