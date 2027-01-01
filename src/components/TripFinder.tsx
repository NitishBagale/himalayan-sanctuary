"use client";

import { useState } from "react";
import {
  MapPin,
  Mountain,
  CalendarDays,
  Search,
  ChevronDown,
} from "lucide-react";

export default function TripFinder() {
  const [destination, setDestination] = useState("");
  const [activity, setActivity] = useState("");
  const [duration, setDuration] = useState("");

  function handleSearch() {
    const params = new URLSearchParams();

    if (destination) params.set("destination", destination);
    if (activity) params.set("activity", activity);
    if (duration) params.set("duration", duration);

    window.location.href = `/trips?${params.toString()}`;
  }

  const selectClass =
    "h-10 w-full appearance-none rounded-md border border-gray-200 bg-white pl-3 pr-10 text-sm text-gray-600 outline-none transition-colors focus:border-[#003B73]";

  return (
    <section className="relative z-20 -mt-16 px-5 sm:px-8 lg:px-10">
      <div className="mx-auto max-w-240 rounded-2xl border border-gray-100 bg-white px-5 py-4 shadow-xl sm:px-6 md:px-7 md:py-5">
        <div className="grid grid-cols-1 items-end gap-4 sm:grid-cols-2 lg:grid-cols-[1fr_1fr_1fr_auto] lg:gap-4">
          {/* Destination */}
          <div>
            <label className="mb-2 flex items-center gap-2 text-sm font-semibold text-[#003B73]">
              <MapPin size={16} />
              Destination
            </label>

            <div className="relative">
              <select
                value={destination}
                onChange={(e) => setDestination(e.target.value)}
                className={selectClass}
              >
                <option value="">Select Destination</option>
                <option value="Nepal">Nepal</option>
                <option value="Tibet">Tibet</option>
                <option value="Bhutan">Bhutan</option>
                <option value="Sikkim">Sikkim</option>
                <option value="India">India</option>
              </select>

              <ChevronDown
                size={16}
                className="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 text-gray-500"
              />
            </div>
          </div>

          {/* Activity */}
          <div>
            <label className="mb-2 flex items-center gap-2 text-sm font-semibold text-[#003B73]">
              <Mountain size={16} />
              Activity
            </label>

            <div className="relative">
              <select
                value={activity}
                onChange={(e) => setActivity(e.target.value)}
                className={selectClass}
              >
                <option value="">Select Activity</option>
                <option value="Trekking">Trekking</option>
                <option value="Tours">Cultural Tours</option>
                <option value="Safari">Jungle Safari</option>
                <option value="Peak Climbing">Peak Climbing</option>
                <option value="Helicopter Tours">Helicopter Tours</option>
                <option value="Mountain Flight">Mountain Flight</option>
              </select>

              <ChevronDown
                size={16}
                className="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 text-gray-500"
              />
            </div>
          </div>

          {/* Duration */}
          <div>
            <label className="mb-2 flex items-center gap-2 text-sm font-semibold text-[#003B73]">
              <CalendarDays size={16} />
              Trip Duration
            </label>

            <div className="relative">
              <select
                value={duration}
                onChange={(e) => setDuration(e.target.value)}
                className={selectClass}
              >
                <option value="">Select Duration</option>
                <option value="1-5">1–5 Days</option>
                <option value="6-10">6–10 Days</option>
                <option value="11-15">11–15 Days</option>
                <option value="16-20">16–20 Days</option>
                <option value="20+">20+ Days</option>
              </select>

              <ChevronDown
                size={16}
                className="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 text-gray-500"
              />
            </div>
          </div>

          {/* Search Button */}
          <button
            onClick={handleSearch}
            className="flex h-10 cursor-pointer items-center justify-center gap-2 rounded-md bg-[linear-gradient(110deg,#075477_0%,#126B78_55%,#3D9870_100%)] px-6 text-sm font-semibold text-white transition-all duration-300 hover:brightness-110"
          >
            <Search size={17} />
            Search Trips
          </button>
        </div>
      </div>
    </section>
  );
}