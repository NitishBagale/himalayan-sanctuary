
"use client";

import { useState } from "react";
import {
  ShieldCheck,
  BadgeCheck,
  Wallet,
  Headset,
  MessageCircle,
  Star,
  RefreshCw,
} from "lucide-react";

export default function TripsBookingBox() {
  const [captchaKey, setCaptchaKey] = useState(0);

  const guarantees = [
    {
      icon: BadgeCheck,
      label: "Lowest Price Guarantee",
    },
    {
      icon: ShieldCheck,
      label: "Safe Shopping Guarantee",
    },
    {
      icon: Wallet,
      label: "90-Day Money Back",
    },
    {
      icon: RefreshCw,
      label: "180-Day Free Warranty",
    },
  ];

  return (
    <aside className="rounded-xl border border-gray-200 bg-white shadow-lg lg:max-h-[calc(100vh-6rem)] lg:overflow-y-auto lg:overscroll-contain">

      {/* Price */}
      <div className="bg-[#003B73] p-5 text-white sm:p-6">
        <p className="text-xs font-medium uppercase tracking-widest text-white/70">
          Price Starts From
        </p>

        <div className="mt-2 flex items-baseline gap-2">
          <span className="text-3xl font-bold">$460</span>

          <span className="text-xs text-white/75">
            USD / Person
          </span>
        </div>
      </div>

      <div className="space-y-6 p-5 sm:p-6">

        {/* Guarantees */}
        <div>
          <h3 className="mb-4 text-lg font-semibold leading-snug text-[#003B73]">
            Our Guarantees
          </h3>

          <div className="grid grid-cols-1 gap-3">
            {guarantees.map((item) => {
              const Icon = item.icon;

              return (
                <div key={item.label} className="flex items-center gap-3">
                  <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-[#64D721]/10">
                    <Icon size={16} className="text-[#003B73]" />
                  </div>

                  <span className="text-sm leading-6 text-gray-600">
                    {item.label}
                  </span>
                </div>
              );
            })}
          </div>
        </div>

        {/* Customer Support */}
        <div className="rounded-lg bg-slate-50 p-4">
          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[#003B73]">
              <Headset size={19} className="text-white" />
            </div>

            <div>
              <p className="text-xs font-semibold text-[#003B73]">
                24/7 Customer Support
              </p>

              <a
                href="tel:+9779843138264"
                className="mt-1 block text-sm font-semibold text-[#003B73] transition-colors hover:text-[#64D721]"
              >
                +977 9843138264
              </a>
            </div>
          </div>

          <a
            href="https://wa.me/9779843138264"
            target="_blank"
            rel="noopener noreferrer"
            className="mt-4 flex w-full items-center justify-center gap-2 whitespace-nowrap rounded-md bg-[#64D721] px-2 py-3 text-sm font-semibold text-[#003B73] transition-colors hover:bg-[#64D721]/85"
          >
            <MessageCircle size={16} />
            Chat on WhatsApp
          </a>
        </div>

        {/* Quick Enquiry */}
        <div>
          <div className="mb-5">
            <p className="text-xs font-semibold uppercase tracking-widest text-[#64D721]">
              himalayansanctuary
            </p>

            <h3 className="mt-1 text-lg font-semibold leading-snug text-[#003B73]">
              Quick Enquiry
            </h3>

            <p className="mt-2 text-sm leading-6 text-gray-600">
              Have questions about your Everest trek? Send us your enquiry.
            </p>
          </div>

          <form className="space-y-4">
            <div>
              <label
                htmlFor="booking-name"
                className="mb-2 block text-sm font-semibold text-[#003B73]"
              >
                Full Name <span className="text-red-500">*</span>
              </label>

              <input
                id="booking-name"
                type="text"
                placeholder="Enter your full name"
                required
                className="w-full rounded-md border border-gray-200 bg-white px-3 py-2.5 text-sm text-gray-600 outline-none transition-colors placeholder:text-gray-400 focus:border-[#003B73]"
              />
            </div>

            <div>
              <label
                htmlFor="booking-email"
                className="mb-2 block text-sm font-semibold text-[#003B73]"
              >
                Email <span className="text-red-500">*</span>
              </label>

              <input
                id="booking-email"
                type="email"
                placeholder="Enter your email address"
                required
                className="w-full rounded-md border border-gray-200 bg-white px-3 py-2.5 text-sm text-gray-600 outline-none transition-colors placeholder:text-gray-400 focus:border-[#003B73]"
              />
            </div>

            <div>
              <label
                htmlFor="booking-message"
                className="mb-2 block text-sm font-semibold text-[#003B73]"
              >
                Message / Comments <span className="text-red-500">*</span>
              </label>

              <textarea
                id="booking-message"
                rows={4}
                placeholder="Tell us about your trekking plans..."
                required
                className="w-full resize-y rounded-md border border-gray-200 bg-white px-3 py-2.5 text-sm leading-6 text-gray-600 outline-none transition-colors placeholder:text-gray-400 focus:border-[#003B73]"
              />
            </div>

            <div>
              <label
                htmlFor="booking-captcha"
                className="mb-2 block text-sm font-semibold text-[#003B73]"
              >
                Captcha <span className="text-red-500">*</span>
              </label>

              <div className="flex items-center gap-2">
                <img
                  key={captchaKey}
                  src={`https://himalayasanctuary.com/wp-content/themes/himalayasanctury/includes/ajax_form_sumit/captcha/captcha.php?width=110&height=40&characters=6&refresh=${captchaKey}`}
                  alt="Captcha verification"
                  className="h-10 w-28 rounded border border-gray-200 object-contain"
                />

                <button
                  type="button"
                  onClick={() => setCaptchaKey((previous) => previous + 1)}
                  className="flex h-10 w-10 items-center justify-center rounded-md border border-gray-200 text-gray-500 transition-colors hover:border-[#003B73] hover:text-[#003B73]"
                  aria-label="Reload captcha"
                >
                  <RefreshCw size={16} />
                </button>
              </div>

              <input
                id="booking-captcha"
                type="text"
                placeholder="Enter captcha"
                required
                className="mt-3 w-full rounded-md border border-gray-200 bg-white px-3 py-2.5 text-sm text-gray-600 outline-none transition-colors placeholder:text-gray-400 focus:border-[#003B73]"
              />
            </div>

            <button
              type="button"
              className="w-full rounded-md bg-[#003B73] px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-[#64D721] hover:text-[#003B73]"
            >
              Send Enquiry
            </button>
          </form>

          <p className="mt-3 text-center text-xs leading-5 text-gray-500">
            Our team will be happy to assist with your travel plans.
          </p>
        </div>
      </div>
    </aside>
  );
}
