"use client";

import { useState, useSyncExternalStore } from "react";

const MONTHS = [
  "January",
  "February",
  "March",
  "April",
  "May",
  "June",
  "July",
  "August",
  "September",
  "October",
  "November",
  "December",
];

const WEEKDAYS = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];

type Departure = {
  month: string;
  date: string;
  year: string;
  seats: string;
};

const pad = (value: number) => String(value).padStart(2, "0");

const toKey = (year: number, month: number, day: number) =>
  `${year}-${pad(month + 1)}-${pad(day)}`;

const getToday = () => {
  const now = new Date();
  return toKey(now.getFullYear(), now.getMonth(), now.getDate());
};

// Today is only known in the browser; the prerendered page disables no dates
const subscribe = () => () => {};
const getServerToday = () => "";

export default function TripsDatePicker({
  departures,
}: {
  departures: Departure[];
}) {
  const today = useSyncExternalStore(subscribe, getToday, getServerToday);
  const [pickedMonth, setPickedMonth] = useState<number | null>(null);
  const [selectedDay, setSelectedDay] = useState<number | null>(null);

  const year = Number(departures[0].year);
  const seatsByDate = new Map(
    departures.map((departure) => [
      toKey(
        Number(departure.year),
        MONTHS.indexOf(departure.month),
        Number(departure.date)
      ),
      departure.seats,
    ])
  );

  // Open on the next scheduled departure until the visitor picks a month
  const nextDeparture =
    [...seatsByDate.keys()].sort().find((key) => key >= today) ??
    toKey(year, 0, 1);
  const month = pickedMonth ?? Number(nextDeparture.slice(5, 7)) - 1;

  const daysInMonth = new Date(year, month + 1, 0).getDate();
  const firstWeekday = new Date(year, month, 1).getDay();

  const selectedSeats =
    selectedDay === null
      ? undefined
      : seatsByDate.get(toKey(year, month, selectedDay));

  return (
    <div className="mb-7 rounded-xl border border-gray-200 bg-white p-4 sm:p-5">
      <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 sm:gap-8">
        {/* Months */}
        <div role="group" aria-labelledby="select-month-label">
          <div className="mb-4 flex items-baseline justify-between">
            <h3
              id="select-month-label"
              className="text-lg font-semibold leading-snug text-[#003B73]"
            >
              Select Month
            </h3>
            <span className="text-sm text-gray-500">{year}</span>
          </div>

          <div className="grid grid-cols-3 gap-2">
            {MONTHS.map((name, index) => {
              const isSelected = index === month;

              return (
                <button
                  key={name}
                  type="button"
                  aria-label={`${name} ${year}`}
                  aria-pressed={isSelected}
                  disabled={toKey(year, index, 31) < today}
                  onClick={() => {
                    setPickedMonth(index);
                    setSelectedDay(null);
                  }}
                  className={`cursor-pointer rounded-md border py-3 text-sm font-medium transition-colors disabled:cursor-not-allowed disabled:opacity-40 ${
                    isSelected
                      ? "border-[#003B73] bg-[#003B73] text-white"
                      : "border-gray-200 text-gray-600 enabled:hover:border-[#003B73] enabled:hover:text-[#003B73]"
                  }`}
                >
                  {name.slice(0, 3)}
                </button>
              );
            })}
          </div>
        </div>

        {/* Dates */}
        <div role="group" aria-labelledby="select-date-label">
          <div className="mb-4 flex items-baseline justify-between">
            <h3
              id="select-date-label"
              className="text-lg font-semibold leading-snug text-[#003B73]"
            >
              Select Date
            </h3>
            <span className="text-sm text-gray-500">
              {MONTHS[month]} {year}
            </span>
          </div>

          <div className="grid grid-cols-7 gap-1 text-center">
            {WEEKDAYS.map((weekday) => (
              <span
                key={weekday}
                aria-hidden="true"
                className="pb-1 text-xs font-medium text-gray-500"
              >
                {weekday}
              </span>
            ))}

            {Array.from({ length: daysInMonth }, (_, index) => {
              const day = index + 1;
              const key = toKey(year, month, day);
              const isSelected = day === selectedDay;
              const isDeparture = seatsByDate.has(key);

              return (
                <button
                  key={key}
                  type="button"
                  aria-label={`${MONTHS[month]} ${day}, ${year}${
                    isDeparture ? ", scheduled departure" : ""
                  }`}
                  aria-pressed={isSelected}
                  disabled={key < today}
                  onClick={() => setSelectedDay(day)}
                  style={
                    day === 1 ? { gridColumnStart: firstWeekday + 1 } : undefined
                  }
                  className={`h-9 cursor-pointer rounded-md text-sm transition-colors disabled:cursor-not-allowed disabled:opacity-40 ${
                    isSelected
                      ? "bg-[#003B73] font-semibold text-white"
                      : isDeparture
                        ? "bg-[#64D721]/25 font-semibold text-[#003B73] enabled:hover:bg-[#64D721]/45"
                        : "text-gray-600 enabled:hover:bg-slate-100"
                  }`}
                >
                  {day}
                </button>
              );
            })}
          </div>

          <p className="mt-3 flex items-center gap-2 text-xs text-gray-500">
            <span className="size-3 rounded-sm bg-[#64D721]/25" />
            Scheduled departure
          </p>
        </div>
      </div>

      {/* Selection */}
      <p
        aria-live="polite"
        className="mt-5 border-t border-gray-100 pt-4 text-sm leading-6 text-gray-600"
      >
        {selectedDay === null ? (
          "Select a date to see its availability."
        ) : (
          <>
            <span className="font-semibold text-[#003B73]">
              {selectedDay} {MONTHS[month]} {year}
            </span>
            {" – "}
            {selectedSeats ??
              "No scheduled departure. Ask us about a private departure."}
          </>
        )}
      </p>
    </div>
  );
}
