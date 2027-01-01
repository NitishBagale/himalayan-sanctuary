
import {
  CalendarDays,
  Mountain,
  Hotel,
  Utensils,
  Bus,
  FileCheck,
  ShieldCheck,
  Backpack,
} from "lucide-react";
import TripsInformationItem from "./TripsInformationItem";

const information = [
  {
    title: "Best Time to Visit",
    icon: CalendarDays,
    description:
      "Spring (March–May) and Autumn (September–November) are popular seasons for trekking, offering generally favorable weather and mountain views.",
  },
  {
    title: "Difficulty Level",
    icon: Mountain,
    description:
      "The trek involves several days of walking, uphill climbs and changing elevations. Good preparation and a reasonable level of fitness are recommended.",
  },
  {
    title: "Accommodation",
    icon: Hotel,
    description:
      "Stay in local teahouses and mountain lodges along the trekking route. Room facilities and availability may vary depending on the location.",
  },
  {
    title: "Meals",
    icon: Utensils,
    description:
      "Enjoy meals at local teahouses, with options including traditional Nepali dishes and simple international food.",
  },
  {
    title: "Transportation",
    icon: Bus,
    description:
      "Transportation depends on the selected package and itinerary. It may include road transfers and domestic flights where applicable.",
  },
  {
    title: "Permits & Documents",
    icon: FileCheck,
    description:
      "Carry valid identification and arrange the required trekking permits and documents before beginning your journey.",
  },
  {
    title: "Travel Insurance",
    icon: ShieldCheck,
    description:
      "Travel insurance covering high-altitude trekking, emergency medical assistance and helicopter evacuation where applicable is recommended.",
  },
  {
    title: "Packing Essentials",
    icon: Backpack,
    description:
      "Bring comfortable hiking boots, warm clothing, waterproof layers, personal medication, sunscreen and essential trekking equipment.",
  },
];

export default function TripsInformation() {
  return (
    <section
      id="trek-information"
      className="scroll-mt-40 w-full bg-white py-16 md:py-20"
    >
      <div className="w-full">
        {/* Heading */}
        <div className="mb-10">
          <span className="text-sm font-semibold uppercase tracking-widest text-[#64D721]">
            Know Before You Go
          </span>

          <h2 className="mt-3 text-3xl font-semibold leading-tight text-[#003B73] sm:text-4xl">
            Trip Information
          </h2>

          <p className="mt-4 max-w-2xl text-base leading-7 text-gray-600">
            Get familiar with the essential details and prepare for a
            comfortable and memorable Himalayan adventure.
          </p>
        </div>

        {/* Information Grid */}
        <div className="grid grid-cols-1 gap-x-8 sm:grid-cols-2">
          {information.map((item, index) => {
            const Icon = item.icon;

            return (
              <TripsInformationItem
                key={item.title}
                title={item.title}
                description={item.description}
                icon={
                  <Icon
                    size={19}
                    strokeWidth={1.8}
                    className="text-[#64D721]"
                  />
                }
                className={`flex gap-4 border-b border-gray-100 py-5 ${
                  index < 2 ? "sm:border-t sm:border-gray-100" : ""
                }`}
              />
            );
          })}
        </div>
      </div>
    </section>
  );
}
