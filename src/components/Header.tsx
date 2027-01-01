"use client";

import { useState, useEffect, useRef } from "react";
import Image from "next/image";
import {
  Search,
  Menu,
  X,
  ChevronDown,
  ArrowUpRight,
  ArrowUp,
} from "lucide-react";

const WHATSAPP_LINK = "https://wa.me/977XXXXXXXXX";

const destinations = {
  Nepal: [
    {
      title: "Regional Treks",
      links: [
        "Everest Region",
        "Annapurna Region",
        "Langtang Region",
        "Manaslu Region",
        "Mustang Region",
        "Kanchenjunga Region",
      ],
    },
    {
      title: "Cultural & Heritage",
      links: [
        "Kathmandu Valley",
        "Lumbini",
        "Pokhara",
        "Chitwan",
        "Janakpur",
        "Bandipur",
      ],
    },
    {
      title: "Adventure Experiences",
      links: [
        "Everest Base Camp Trek",
        "Annapurna Base Camp Trek",
        "Mardi Himal Trek",
        "Jungle Safari",
        "Helicopter Tours",
        "White Water Rafting",
      ],
    },
  ],

  Bhutan: [
    {
      title: "Explore Bhutan",
      links: [
        "Paro",
        "Thimphu",
        "Punakha",
        "Bumthang",
        "Phobjikha Valley",
        "Trongsa",
      ],
    },
    {
      title: "Iconic Experiences",
      links: [
        "Tiger's Nest Monastery",
        "Punakha Dzong",
        "Dochula Pass",
        "Buddha Dordenma",
        "Chele La Pass",
        "Traditional Villages",
      ],
    },
    {
      title: "Nature & Culture",
      links: [
        "Druk Path Trek",
        "Jomolhari Trek",
        "Snowman Trek",
        "Bhutan Festival Tour",
        "Bhutan Cultural Tour",
        "Bhutan Nature Tour",
      ],
    },
  ],

  Tibet: [
    {
      title: "Cities & Landmarks",
      links: [
        "Lhasa",
        "Shigatse",
        "Gyantse",
        "Namtso Lake",
        "Mount Everest",
        "Mount Kailash",
      ],
    },
    {
      title: "Spiritual Journeys",
      links: [
        "Potala Palace",
        "Jokhang Temple",
        "Sera Monastery",
        "Ganden Monastery",
        "Samye Monastery",
        "Rongbuk Monastery",
      ],
    },
    {
      title: "Overland Adventures",
      links: [
        "Tibet Overland Tour",
        "Lhasa to Kathmandu",
        "Everest North Face Tour",
        "Mount Kailash Tour",
        "Ganden to Samye Trek",
        "Tibet Cultural Tour",
      ],
    },
  ],
};

const navLinks = [
  { name: "Home", href: "#home" },
  { name: "About Us", href: "#about" },
];

const countries = ["Nepal", "Bhutan", "Tibet"] as const;

// WhatsApp Brand Icon
function WhatsAppIcon({ size = 25 }: { size?: number }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 32 32"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
    >
      <path
        fill="#25D366"
        d="M16 2.5C8.54 2.5 2.5 8.54 2.5 16c0 2.38.62 4.71 1.8 6.77L2.5 29.5l6.91-1.81A13.43 13.43 0 0 0 16 29.5c7.46 0 13.5-6.04 13.5-13.5S23.46 2.5 16 2.5Z"
      />
      <path
        fill="white"
        d="M22.85 19.13c-.38-.19-2.23-1.1-2.58-1.22-.35-.13-.6-.19-.85.19-.25.38-.98 1.22-1.2 1.47-.22.25-.44.28-.82.09-.38-.19-1.6-.59-3.05-1.88-1.13-1.01-1.9-2.26-2.12-2.64-.22-.38-.02-.59.17-.78.17-.17.38-.44.57-.66.19-.22.25-.38.38-.63.13-.25.06-.47-.03-.66-.1-.19-.85-2.05-1.16-2.8-.3-.73-.61-.63-.85-.64h-.72c-.25 0-.66.09-1.01.47-.35.38-1.33 1.3-1.33 3.16s1.36 3.67 1.55 3.92c.19.25 2.68 4.09 6.49 5.74.91.39 1.62.62 2.18.79.92.29 1.75.25 2.41.15.74-.11 2.23-.91 2.54-1.8.31-.88.31-1.64.22-1.8-.09-.16-.34-.25-.72-.44Z"
      />
    </svg>
  );
}

export default function Header() {
  const [isOpen, setIsOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const [activeDropdown, setActiveDropdown] = useState<string | null>(null);
  const [activeMobileCountry, setActiveMobileCountry] = useState<string | null>(
    null
  );
  const [showBackToTop, setShowBackToTop] = useState(false);

  const searchRef = useRef<HTMLDivElement>(null);
  const searchInputRef = useRef<HTMLInputElement>(null);

  // CLOSE DESKTOP SEARCH WHEN CLICKING OUTSIDE
  useEffect(() => {
    if (!searchOpen) return;

    const handleOutsideClick = (event: PointerEvent) => {
      if (
        searchRef.current &&
        !searchRef.current.contains(event.target as Node)
      ) {
        setSearchOpen(false);
      }
    };

    document.addEventListener("pointerdown", handleOutsideClick);

    return () => {
      document.removeEventListener("pointerdown", handleOutsideClick);
    };
  }, [searchOpen]);

  // FOCUS DESKTOP SEARCH INPUT
  useEffect(() => {
    if (searchOpen) {
      searchInputRef.current?.focus();
    }
  }, [searchOpen]);

  // HANDLE BACK TO TOP VISIBILITY
  useEffect(() => {
    const handleScroll = () => {
      setShowBackToTop(window.scrollY > 200);
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    handleScroll();

    return () => {
      window.removeEventListener("scroll", handleScroll);
    };
  }, []);

  // LOCK BACKGROUND SCROLL WHEN MOBILE MENU IS OPEN
  useEffect(() => {
    if (!isOpen) return;

    const previousOverflow = document.body.style.overflow;
    const previousPaddingRight = document.body.style.paddingRight;

    const scrollbarWidth =
      window.innerWidth - document.documentElement.clientWidth;

    document.body.style.overflow = "hidden";

    if (scrollbarWidth > 0) {
      document.body.style.paddingRight = `${scrollbarWidth}px`;
    }

    return () => {
      document.body.style.overflow = previousOverflow;
      document.body.style.paddingRight = previousPaddingRight;
    };
  }, [isOpen]);

  // CLOSE MOBILE MENU
  const closeMobileMenu = () => {
    setIsOpen(false);
    setActiveMobileCountry(null);
  };

  const navTextColor = "text-[#003B73]";
  const navHoverColor = "hover:text-[#64D721]";

  return (
    <>
      {/* HEADER */}
      <header className="sticky left-0 top-0 z-50 w-full border-b border-gray-100 bg-white shadow-sm">
        <div className="relative mx-auto w-full max-w-300 px-5 sm:px-8 lg:px-10 xl:px-0">
          <nav className="flex h-20 items-center justify-between gap-6">
            {/* LOGO */}
            <a href="#home" className="shrink-0" onClick={closeMobileMenu}>
              <Image
                src="/images/logo.png"
                alt="Himalayan Sanctuary Adventure"
                width={190}
                height={65}
                priority
                className="h-auto w-38.75 object-contain sm:w-43.75"
              />
            </a>

            {/* DESKTOP NAVIGATION */}
            <div className="hidden flex-1 items-center justify-center gap-6 lg:flex xl:gap-8">
              {navLinks.map((link) => (
                <a
                  key={link.name}
                  href={link.href}
                  className={`whitespace-nowrap text-sm font-medium transition-colors duration-200 ${navTextColor} ${navHoverColor}`}
                >
                  {link.name}
                </a>
              ))}

              {/* COUNTRY DROPDOWNS */}
              {countries.map((country) => (
                <div
                  key={country}
                  className="relative py-2 max-xl:static"
                  onMouseEnter={() => setActiveDropdown(country)}
                  onMouseLeave={() => setActiveDropdown(null)}
                >
                  <button
                    onClick={() =>
                      setActiveDropdown(
                        activeDropdown === country ? null : country
                      )
                    }
                    className={`flex items-center gap-1.5 whitespace-nowrap text-sm font-medium transition-colors duration-200 ${
                      activeDropdown === country
                        ? "text-[#64D721]"
                        : `${navTextColor} ${navHoverColor}`
                    }`}
                  >
                    {country}

                    <ChevronDown
                      size={15}
                      className={`transition-transform duration-300 ${
                        activeDropdown === country ? "rotate-180" : ""
                      }`}
                    />
                  </button>

                  {/* MEGA DROPDOWN */}
                  <div
                    className={`absolute left-1/2 top-full z-50 w-215 -translate-x-1/2 pt-3 max-xl:top-14.5 transition-all duration-350 ease-out ${
                      activeDropdown === country
                        ? "visible translate-y-0 opacity-100"
                        : "invisible pointer-events-none -translate-y-3 opacity-0"
                    }`}
                  >
                    <div className="overflow-hidden rounded-xl border border-gray-100 bg-white shadow-xl shadow-[#003B73]/10">
                      <div className="grid grid-cols-3 gap-8 px-8 py-7">
                        {destinations[country].map((category) => (
                          <div key={category.title}>
                            <h4 className="mb-4 border-b border-gray-100 pb-3 text-sm font-bold text-[#003B73]">
                              {category.title}
                            </h4>

                            <ul className="space-y-3">
                              {category.links.map((item) => (
                                <li key={item}>
                                  <a
                                    href="#"
                                    onClick={() => setActiveDropdown(null)}
                                    className="group flex items-center justify-between gap-2 text-[13px] text-gray-600 transition-colors duration-200 hover:text-[#64D721]"
                                  >
                                    {item}

                                    <ArrowUpRight
                                      size={13}
                                      className="shrink-0 text-gray-300 opacity-0 transition-all duration-200 group-hover:translate-x-0.5 group-hover:opacity-100"
                                    />
                                  </a>
                                </li>
                              ))}
                            </ul>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>
              ))}

              {/* TRAVEL BLOG */}
              <a
                href="#blog"
                className={`whitespace-nowrap text-sm font-medium transition-colors duration-200 ${navTextColor} ${navHoverColor}`}
              >
                Travel Blog
              </a>
            </div>

            {/* DESKTOP RIGHT SIDE */}
            <div className="hidden shrink-0 items-center lg:flex">
              {/* DESKTOP SEARCH */}
              <div className="relative" ref={searchRef}>
                <button
                  type="button"
                  onClick={() => setSearchOpen(!searchOpen)}
                  aria-label="Open search"
                  aria-expanded={searchOpen}
                  className="flex h-10 w-10 items-center justify-center text-[#003B73] transition-colors duration-300 hover:text-[#64D721]"
                >
                  {searchOpen ? <X size={22} /> : <Search size={22} />}
                </button>

                {/* DESKTOP SEARCH INPUT */}
                <div
                  className={`absolute right-0 top-full mt-3 w-72 transition-all duration-300 ${
                    searchOpen
                      ? "visible translate-y-0 opacity-100"
                      : "invisible pointer-events-none -translate-y-2 opacity-0"
                  }`}
                >
                  <div className="flex items-center gap-3 rounded-md border border-gray-200 bg-white px-4 shadow-lg">
                    <Search size={18} className="shrink-0 text-[#003B73]" />

                    <input
                      ref={searchInputRef}
                      type="search"
                      value={searchQuery}
                      onChange={(e) => setSearchQuery(e.target.value)}
                      placeholder="Search destinations..."
                      className="h-12 w-full bg-transparent text-sm text-gray-700 outline-none placeholder:text-gray-400"
                    />

                    {searchQuery && (
                      <button
                        type="button"
                        onClick={() => {
                          setSearchQuery("");
                          searchInputRef.current?.focus();
                        }}
                        aria-label="Clear search"
                        className="shrink-0 text-gray-400 hover:text-[#003B73]"
                      >
                        <X size={16} />
                      </button>
                    )}
                  </div>
                </div>
              </div>

              {/* DESKTOP WHATSAPP */}
              <a
                href={WHATSAPP_LINK}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Chat with us on WhatsApp"
                className="flex h-10 w-10 items-center justify-center transition-transform duration-300 hover:scale-110"
              >
                <WhatsAppIcon size={25} />
              </a>
            </div>

            {/* MOBILE MENU BUTTON */}
            <button
              onClick={() => setIsOpen(!isOpen)}
              aria-label="Toggle navigation"
              aria-expanded={isOpen}
              className="p-2 text-[#003B73] transition-colors duration-300 hover:text-[#64D721] lg:hidden"
            >
              {isOpen ? <X size={26} /> : <Menu size={26} />}
            </button>
          </nav>
        </div>
      </header>

      {/* MOBILE NAVIGATION DRAWER */}
      <div
        className={`fixed inset-x-0 bottom-0 top-20 z-40 bg-white shadow-xl transition-transform duration-300 ease-in-out lg:hidden ${
          isOpen
            ? "visible translate-y-0"
            : "invisible pointer-events-none -translate-y-2"
        }`}
        aria-hidden={!isOpen}
      >
        <div
          className="h-full overflow-y-auto overscroll-contain px-5 pb-6 pt-5"
          style={{ WebkitOverflowScrolling: "touch" }}
        >
          <div className="flex flex-col gap-5">
            {/* MAIN LINKS */}
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                onClick={closeMobileMenu}
                tabIndex={isOpen ? 0 : -1}
                className="text-sm font-semibold leading-5 text-[#003B73] hover:text-[#64D721]"
              >
                {link.name}
              </a>
            ))}

            {/* COUNTRY ACCORDIONS */}
            {countries.map((country) => (
              <div key={country}>
                <button
                  onClick={() =>
                    setActiveMobileCountry(
                      activeMobileCountry === country ? null : country
                    )
                  }
                  tabIndex={isOpen ? 0 : -1}
                  className="flex w-full items-center justify-between text-left text-sm font-semibold leading-5 text-[#003B73]"
                >
                  {country}

                  <ChevronDown
                    size={17}
                    className={`transition-transform duration-300 ${
                      activeMobileCountry === country ? "rotate-180" : ""
                    }`}
                  />
                </button>

                {/* ACCORDION CONTENT */}
                <div
                  className={`grid transition-all duration-300 ease-in-out ${
                    activeMobileCountry === country
                      ? "grid-rows-[1fr] opacity-100"
                      : "grid-rows-[0fr] opacity-0"
                  }`}
                >
                  <div className="overflow-hidden">
                    <div className="mt-5 space-y-6 pl-3">
                      {destinations[country].map((category) => (
                        <div key={category.title}>
                          <h4 className="mb-3 text-sm font-bold text-[#003B73]">
                            {category.title}
                          </h4>

                          <div className="grid grid-cols-1 gap-3 border-l-2 border-[#64D721]/30 pl-3">
                            {category.links.map((item) => (
                              <a
                                key={item}
                                href="#"
                                onClick={closeMobileMenu}
                                tabIndex={isOpen ? 0 : -1}
                                className="text-sm text-gray-600 transition-colors hover:text-[#64D721]"
                              >
                                {item}
                              </a>
                            ))}
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            ))}

            {/* TRAVEL BLOG */}
            <a
              href="#blog"
              onClick={closeMobileMenu}
              tabIndex={isOpen ? 0 : -1}
              className="text-sm font-semibold leading-5 text-[#003B73] hover:text-[#64D721]"
            >
              Travel Blog
            </a>

            {/* MOBILE SEARCH */}
            <div className="mt-2 flex items-center gap-3 rounded-md border border-gray-200 px-4 transition-colors focus-within:border-[#64D721]">
              <Search size={19} className="shrink-0 text-[#003B73]" />

              <input
                type="search"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search destinations..."
                className="h-11 w-full bg-transparent text-sm text-gray-700 outline-none placeholder:text-gray-400"
                tabIndex={isOpen ? 0 : -1}
              />

              {searchQuery && (
                <button
                  type="button"
                  onClick={() => setSearchQuery("")}
                  aria-label="Clear search"
                  tabIndex={isOpen ? 0 : -1}
                  className="text-gray-400 hover:text-[#003B73]"
                >
                  <X size={16} />
                </button>
              )}
            </div>
          </div>
        </div>
      </div>

      {/* BACK TO TOP BUTTON */}
      <button
        onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
        aria-label="Back to top"
        className={`fixed bottom-6 right-6 z-100 flex h-12 w-12 items-center justify-center rounded-full bg-[#003B73] text-white shadow-lg transition-all duration-300 hover:-translate-y-1 hover:bg-[#64D721] ${
          showBackToTop
            ? "visible translate-y-0 opacity-100"
            : "invisible pointer-events-none translate-y-4 opacity-0"
        }`}
      >
        <ArrowUp size={23} strokeWidth={2.2} />
      </button>
    </>
  );
}