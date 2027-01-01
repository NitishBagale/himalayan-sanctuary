import {
  MapPin,
  MountainSnow,
  Clock,
  Gauge,
  CalendarDays,
  PlaneTakeoff,
  BedDouble,
  Compass,
} from "lucide-react";

const trekFacts = [
  { label: "Destination", icon: MapPin, value: "Everest Region, Nepal" },
  { label: "Maximum Elevation", icon: MountainSnow, value: "5,644 m" },
  { label: "Trek Duration", icon: Clock, value: "12–14 Days" },
  { label: "Difficulty", icon: Gauge, value: "Moderate to Challenging" },
  { label: "Best Season", icon: CalendarDays, value: "Spring & Autumn" },
  { label: "Starting Point", icon: PlaneTakeoff, value: "Lukla" },
  { label: "Accommodation", icon: BedDouble, value: "Teahouses & Lodges" },
  { label: "Trekking Region", icon: Compass, value: "Khumbu" },
];

export default function TripsFacts() {
  return (
    <section
      id="trek-facts"
      className="scroll-mt-40 w-full py-16 md:py-20"
    >
      <div className="w-full">
        {/* Section Heading */}
        <div className="mb-10">
          <span className="text-sm font-semibold uppercase tracking-widest text-[#64D721]">
            Plan Your Adventure
          </span>

          <h2 className="mt-3 text-3xl font-semibold leading-tight text-[#003B73] sm:text-4xl">
            Trek Facts
          </h2>

          <p className="mt-4 max-w-2xl text-base leading-7 text-gray-600">
            Get familiar with the essential details of the Everest Base Camp
            trekking experience before planning your Himalayan adventure.
          </p>
        </div>

        {/* Compact Facts Grid */}
        <div className="grid grid-cols-1 border-t border-l border-gray-200 sm:grid-cols-2">
          {trekFacts.map(({ icon: Icon, ...fact }) => (
            <div
              key={fact.label}
              className="group border-r border-b border-gray-200 bg-transparent px-5 py-4 transition-colors duration-300 hover:bg-white/70 sm:px-6 sm:py-4"
            >
              <Icon
                size={20}
                strokeWidth={1.8}
                aria-hidden="true"
                className="mb-2 text-[#64D721]"
              />

              <p className="text-xs font-medium uppercase tracking-wider text-gray-500">
                {fact.label}
              </p>

              <p className="mt-1 text-sm font-semibold text-[#003B73] sm:text-base">
                {fact.value}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}