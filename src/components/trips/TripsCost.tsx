
import { Check, X } from "lucide-react";

const included = [
  "Airport pickup and drop-off",
  "Accommodation during the trek",
  "Experienced trekking guide",
  "Required trekking permits",
];

const excluded = [
  "International flight tickets",
  "Nepal entry visa fees",
  "Personal travel insurance",
  "Personal expenses and shopping",
];

export default function TripsCost() {
  return (
    <section
      id="cost-includes-excludes"
      className="scroll-mt-40 w-full py-16 md:py-20"
    >
      <div className="w-full">
        {/* Section Heading */}
        <div className="mb-10">
          <span className="text-sm font-semibold uppercase tracking-widest text-[#64D721]">
            Transparent Pricing
          </span>

          <h2 className="mt-3 text-3xl font-semibold leading-tight text-[#003B73] sm:text-4xl">
            Cost Includes & Excludes
          </h2>

          <p className="mt-4 max-w-2xl text-base leading-7 text-gray-600">
            Know exactly what is covered in your trekking package and
            what additional expenses you should expect.
          </p>
        </div>

        {/* Two Columns */}
        <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 sm:gap-10">
          {/* Included */}
          <div>
            <h3 className="mb-5 border-b border-gray-200 pb-3 text-lg font-semibold leading-snug text-[#003B73]">
              Cost Included
            </h3>

            <ul className="space-y-5">
              {included.map((item) => (
                <li key={item} className="flex items-start gap-3">
                  <Check
                    size={17}
                    strokeWidth={2.5}
                    className="mt-0.5 shrink-0 text-[#64D721]"
                  />

                  <span className="text-sm leading-6 text-gray-600">
                    {item}
                  </span>
                </li>
              ))}
            </ul>
          </div>

          {/* Excluded */}
          <div>
            <h3 className="mb-5 border-b border-gray-200 pb-3 text-lg font-semibold leading-snug text-[#003B73]">
              Cost Excluded
            </h3>

            <ul className="space-y-5">
              {excluded.map((item) => (
                <li key={item} className="flex items-start gap-3">
                  <X
                    size={17}
                    strokeWidth={2.5}
                    className="mt-0.5 shrink-0 text-gray-400"
                  />

                  <span className="text-sm leading-6 text-gray-600">
                    {item}
                  </span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Note */}
        <div className="mt-8 border-l-[3px] border-[#64D721] bg-white px-4 py-4 sm:px-5">
          <p className="text-sm leading-6 text-gray-600">
            <span className="font-semibold text-[#003B73]">
              Please Note:
            </span>{" "}
            Final inclusions and exclusions depend on the selected
            trekking package and booking arrangements.
          </p>
        </div>
      </div>
    </section>
  );
}
