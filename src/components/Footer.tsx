
import Image from "next/image";
import Link from "next/link";
import {
  MapPin,
  Phone,
  Mail,
  MessageCircle,
  ArrowUpRight,
} from "lucide-react";

const importantLinks = [
  { name: "About Us", href: "https://himalayasanctuary.com/about-us/" },
  { name: "Terms and Conditions", href: "https://himalayasanctuary.com/terms-and-conditions/" },
  { name: "Client's Reviews", href: "https://himalayasanctuary.com/reviews/" },
  { name: "Travel Blog", href: "https://himalayasanctuary.com/travel-blog/" },
  { name: "Frequently Asked Questions", href: "https://himalayasanctuary.com/faqs/" },
  { name: "Contact Us", href: "https://himalayasanctuary.com/contact-us/" },
];

const activities = [
  { name: "Trekking", href: "#" },
  { name: "Tours", href: "#" },
  { name: "Jungle Safari", href: "#" },
  { name: "Day Hiking", href: "#" },
  { name: "Helicopter Tours", href: "#" },
  { name: "Jeep Tours", href: "#" },
];

const associations = [
  { image: "/images/asso1.png", name: "Nepal Government" },
  { image: "/images/asso2.png", name: "NMA" },
  { image: "/images/asso3.png", name: "TAAN" },
  { image: "/images/asso4.png", name: "NTB" },
];

const trustedPlatforms = [
  {
    image: "/images/trust1.png",
    name: "TripAdvisor",
    link: "https://tripadvisor.com/Attraction_Review-g293890-d11825080-Reviews-Himalayan_Sanctuary_Adventure-Kathmandu_Kathmandu_Valley_Bagmati_Zone_Central_Re.html",
  },
  {
    image: "/images/trust2.png",
    name: "TourRadar",
    link: "https://www.tourradar.com/o/himalayan-sanctuary-adventure-private-limited",
  },
  {
    image: "/images/trust3.png",
    name: "Trustpilot",
    link: "https://www.trustpilot.com/review/www.himalayasanctuary.com",
  },
  {
    image: "/images/trust4.png",
    name: "Google Reviews",
    link: "https://g.page/r/CZ9uT3c-GvWvEBM/review",
  },
];

const socialLinks = [
  {
    name: "Facebook",
    href: "https://www.facebook.com/",
    icon: (
      <svg viewBox="0 0 24 24" fill="currentColor" className="h-4 w-4">
        <path d="M13.5 21v-8h2.7l.4-3.1h-3.1V8c0-.9.3-1.5 1.6-1.5h1.7V3.7c-.3 0-1.3-.1-2.4-.1-2.4 0-4 1.5-4 4.2v2.1H7.7V13h2.7v8h3.1Z" />
      </svg>
    ),
  },
  {
    name: "Instagram",
    href: "https://www.instagram.com/",
    icon: (
      <svg
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        className="h-4 w-4"
      >
        <rect x="3" y="3" width="18" height="18" rx="5" />
        <circle cx="12" cy="12" r="4" />
        <circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none" />
      </svg>
    ),
  },
];

export default function Footer() {
  return (
    <footer className="border-t border-gray-200 bg-white text-gray-700">
      <div className="mx-auto max-w-300 px-5 pb-10 pt-16 sm:px-8 md:pt-20 lg:px-10 xl:px-0">
        <div className="grid grid-cols-1 gap-10 sm:grid-cols-2 lg:grid-cols-4 lg:gap-8">

          {/* Column 1: Contact */}
          <div>
            <h3 className="text-lg font-semibold text-[#003B73]">
              Contact Us
            </h3>

            <p className="mt-3 text-sm font-semibold text-[#003B73]">
              Himalayan Sanctuary Adventure P. Ltd.
            </p>

            <div className="mt-5 space-y-4 text-sm leading-6 text-gray-600">
              <div className="flex items-start gap-3">
                <MapPin size={17} className="mt-1 shrink-0 text-[#64D721]" />
                <p>POBox 21467, Nayabazaar, Kathmandu, Nepal</p>
              </div>

              <div className="flex items-start gap-3">
                <Phone size={17} className="mt-1 shrink-0 text-[#64D721]" />
                <div>
                  <p>Phone: +977 14386219</p>
                  <p>Cell / Viber / WhatsApp:</p>
                  <a href="tel:+9779843138264" className="hover:text-[#64D721]">
                    +977 9843138264
                  </a>
                  <br />
                  <a href="tel:+9779862569043" className="hover:text-[#64D721]">
                    +977 9862569043
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <Mail size={17} className="mt-1 shrink-0 text-[#64D721]" />
                <div className="break-all">
                  <a
                    href="mailto:info@himalayasanctuary.com"
                    className="hover:text-[#64D721]"
                  >
                    info@himalayasanctuary.com
                  </a>
                  <br />
                  <a
                    href="mailto:bishnu_2011@hotmail.com"
                    className="hover:text-[#64D721]"
                  >
                    bishnu_2011@hotmail.com
                  </a>
                </div>
              </div>
            </div>

            {/* Social Icons */}
            <div className="mt-6 flex items-center gap-3">
              {socialLinks.map((social) => (
                <a
                  key={social.name}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={social.name}
                  className="flex h-9 w-9 items-center justify-center rounded-full bg-[#003B73]/5 text-[#003B73] transition-all hover:bg-[#64D721] hover:text-white"
                >
                  {social.icon}
                </a>
              ))}

              <a
                href="https://wa.me/9779843138264"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="WhatsApp"
                className="flex h-9 w-9 items-center justify-center rounded-full bg-[#003B73]/5 text-[#003B73] transition-all hover:bg-[#64D721] hover:text-white"
              >
                <MessageCircle size={17} />
              </a>
            </div>
          </div>

          {/* Column 2: Important Info */}
          <div>
            <h3 className="text-lg font-semibold text-[#003B73]">
              Important Info
            </h3>

            <ul className="mt-6 space-y-3">
              {importantLinks.map((item) => (
                <li key={item.name}>
                  <Link
                    href={item.href}
                    className="group flex w-fit items-center gap-2 text-sm text-gray-600 transition-colors hover:text-[#64D721]"
                  >
                    <ArrowUpRight
                      size={13}
                      className="text-[#64D721] transition-transform group-hover:translate-x-1"
                    />
                    {item.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 3: Activities */}
          <div>
            <h3 className="text-lg font-semibold text-[#003B73]">
              Activities
            </h3>

            <ul className="mt-6 space-y-3">
              {activities.map((item) => (
                <li key={item.name}>
                  <Link
                    href={item.href}
                    className="group flex w-fit items-center gap-2 text-sm text-gray-600 transition-colors hover:text-[#64D721]"
                  >
                    <ArrowUpRight
                      size={13}
                      className="text-[#64D721] transition-transform group-hover:translate-x-1"
                    />
                    {item.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 4: Payment, Trusted and Associated */}
          <div>
            {/* We Accept */}
            <h3 className="text-lg font-semibold text-[#003B73]">
              We Accept
            </h3>

            <div className="mt-5 flex flex-wrap items-center gap-2">
              {/* Visa */}
              <div className="flex h-11 w-20 items-center justify-center rounded-md border border-gray-200 bg-white">
                <span className="text-2xl font-extrabold italic tracking-tight text-[#1434CB]">
                  VISA
                </span>
              </div>

              {/* Mastercard */}
              <div className="flex h-11 w-20 items-center justify-center rounded-md border border-gray-200 bg-white">
                <svg
                  viewBox="0 0 48 32"
                  className="h-8 w-12"
                  aria-label="Mastercard"
                >
                  <circle cx="18" cy="16" r="12" fill="#EB001B" />
                  <circle cx="30" cy="16" r="12" fill="#F79E1B" />
                  <path
                    d="M24 6.8a12 12 0 0 1 0 18.4 12 12 0 0 1 0-18.4"
                    fill="#FF5F00"
                  />
                </svg>
              </div>

              {/* Wire Transfer */}
              <div className="flex h-11 w-20 items-center justify-center gap-1 rounded-md border border-gray-200 bg-white">
                <svg
                  viewBox="0 0 24 24"
                  className="h-6 w-6 text-[#003B73]"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.8"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-label="Wire Transfer"
                >
                  <path d="M3 9h18L12 4 3 9Z" />
                  <path d="M5 10v8M9 10v8M15 10v8M19 10v8M3 20h18" />
                </svg>
                <span className="text-[9px] font-bold text-[#003B73]">
                  WIRE
                </span>
              </div>
            </div>

            {/* Trusted By */}
            <h3 className="mt-7 text-base font-semibold text-[#003B73]">
              We Are Trusted By
            </h3>

            <div className="mt-4 grid grid-cols-2 items-center gap-x-4 gap-y-3">
              {trustedPlatforms.map((item) => (
                <a
                  key={item.name}
                  href={item.link}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={item.name}
                  className="flex h-12 items-center justify-center p-1 transition-opacity hover:opacity-75"
                >
                  <Image
                    src={item.image}
                    alt={item.name}
                    width={90}
                    height={40}
                    unoptimized
                    className="h-full w-full object-contain"
                  />
                </a>
              ))}
            </div>

            {/* Associated With */}
<h3 className="mt-5 text-base font-semibold text-[#003B73]">
  Associated With
</h3>

<div className="mt-3 flex flex-wrap items-center gap-2">
  {associations.map((item) => (
    <div
      key={item.name}
      className="flex h-11 w-14 items-center justify-center"
    >
      <Image
        src={item.image}
        alt={item.name}
        width={65}
        height={40}
        unoptimized
        className="h-full w-full object-contain"
      />
    </div>
  ))}
</div>
          </div>
        </div>
      </div>

      {/* Copyright */}
      <div className="border-t border-gray-200 bg-slate-50">
        <div className="mx-auto flex max-w-300 flex-col items-center justify-between gap-2 px-5 py-5 text-center text-xs text-gray-500 sm:flex-row sm:px-8 lg:px-10 xl:px-0">
          <p>
            © 2026 Himalayan Sanctuary Adventure P. Ltd. All Rights Reserved.
          </p>
          <div className="flex items-center gap-2">
            <span>Powered by:</span>
            <Image
              src="/images/wstone.png"
              alt="Wstone"
              width={90}
              height={30}
              unoptimized
              className="h-7 w-auto object-contain"
            />
          </div>
        </div>
      </div>
    </footer>
  );
}
