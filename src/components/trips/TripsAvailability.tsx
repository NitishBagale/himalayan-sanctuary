
import { Users, ArrowRight, CalendarDays } from "lucide-react";
import TripsDatePicker from "./TripsDatePicker";

const departures = [
  {
    month: "January",
    date: "15",
    year: "2027",
    day: "Friday",
    status: "Available",
    seats: "6 seats available",
  },
  {
    month: "February",
    date: "10",
    year: "2027",
    day: "Wednesday",
    status: "Available",
    seats: "4 seats available",
  },
  {
    month: "March",
    date: "05",
    year: "2027",
    day: "Friday",
    status: "Available",
    seats: "2 seats available",
  },
  {
    month: "April",
    date: "12",
    year: "2027",
    day: "Monday",
    status: "Available",
    seats: "5 seats available",
  },
];

export default function TripsAvailability() {
  return (
    <section
      id="dates-availability"
      className="scroll-mt-40 w-full py-16 md:py-20"
    >
      <div className="w-full">
        {/* Heading */}
        <div className="mb-10">
          <span className="text-sm font-semibold uppercase tracking-widest text-[#64D721]">
            Plan Your Departure
          </span>

          <h2 className="mt-3 text-3xl font-semibold leading-tight text-[#003B73] sm:text-4xl">
            Dates & Availability
          </h2>

          <p className="mt-4 max-w-2xl text-base leading-7 text-gray-600">
            Choose your preferred departure date and join us for an
            unforgettable Himalayan trekking experience.
          </p>
        </div>

        {/* Month & Date Selection */}
        <TripsDatePicker departures={departures} />

        {/* Departure Cards */}
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          {departures.map((departure) => (
            <div
              key={`${departure.month}-${departure.date}`}
              className="group flex items-center gap-4 rounded-xl border border-gray-200 bg-white p-4 transition-all duration-300 hover:border-[#64D721]/60 hover:shadow-md sm:gap-5 sm:p-5"
            >
              {/* Date */}
              <div className="flex w-19 shrink-0 flex-col items-center justify-center rounded-lg border border-gray-100 bg-slate-50 px-2 py-3">
                <span className="text-[10px] font-medium uppercase tracking-wider text-gray-500">
                  {departure.month}
                </span>

                <span className="text-2xl leading-tight font-semibold text-[#003B73]">
                  {departure.date}
                </span>

                <span className="text-[10px] text-gray-500">
                  {departure.year}
                </span>
              </div>

              {/* Details */}
              <div className="min-w-0 flex-1">
                <p className="text-sm font-semibold text-[#003B73] sm:text-base">
                  {departure.day} Departure
                </p>

                <div className="mt-2 flex items-center gap-1.5">
                  <Users size={14} className="shrink-0 text-gray-400" />

                  <span className="text-xs text-gray-500">
                    {departure.seats}
                  </span>
                </div>

                <span
                  className={`mt-2 inline-block rounded-full px-2.5 py-1 text-xs font-semibold ${
                    departure.status === "Limited Seats"
                      ? "bg-[#F28C18] text-white"
                      : "bg-[#64D721]/10 text-[#003B73]"
                  }`}
                >
                  {departure.status}
                </span>
              </div>

              {/* Button */}
              <a
                href="#booking"
                className="hidden shrink-0 items-center gap-2 rounded-md border border-[#003B73] px-3 py-2 text-xs font-semibold text-[#003B73] transition-all duration-300 hover:bg-[#003B73] hover:text-white sm:inline-flex"
              >
                Book
                <ArrowRight size={14} />
              </a>
            </div>
          ))}
        </div>

        {/* Private Departure */}
        <div className="mt-7 flex flex-col gap-5 overflow-hidden rounded-xl bg-[#003B73] p-5 sm:flex-row sm:items-center sm:justify-between sm:p-7 lg:p-8">
          <div className="flex items-start gap-4">
            <div className="flex size-11 shrink-0 items-center justify-center rounded-lg bg-white/10">
              <CalendarDays size={22} className="text-[#64D721]" />
            </div>

            <div>
              <h3 className="text-lg font-semibold leading-snug text-white">
                Prefer a Private Departure?
              </h3>

              <p className="mt-2 max-w-xl text-sm leading-6 text-white/80">
                Choose your own travel dates and enjoy a personalized
                trekking experience with your friends or family.
              </p>
            </div>
          </div>

          <a
            href="#booking"
            className="inline-flex w-fit shrink-0 items-center justify-center gap-2 rounded-md bg-[#64D721] px-6 py-3 text-sm font-semibold text-[#003B73] transition-all duration-300 hover:bg-white"
          >
            Plan Private Trip
            <ArrowRight size={15} />
          </a>
        </div>

        {/* Note */}
        <p className="mt-4 text-xs leading-5 text-gray-500">
          Departure dates and seat availability are subject to confirmation.
          Please contact us before making your booking.
        </p>
      </div>
    </section>
  );
}
