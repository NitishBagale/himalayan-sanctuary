
import {
  CalendarDays,
  Compass,
  BadgeCheck,
  Headset,
  Users,
  Mountain,
} from "lucide-react";

const reasons = [
  {
    icon: CalendarDays,
    color: "text-[#003B73]",
    title: "Flexible Itineraries & Dates",
    description:
      "Enjoy well-designed itineraries with flexible dates that fit your travel plans.",
  },
  {
    icon: Compass,
    color: "text-[#64D721]",
    title: "Variety of Travel Experiences",
    description:
      "Choose from a huge variety of travel styles, activities and adventures.",
  },
  {
    icon: BadgeCheck,
    color: "text-[#F28C18]",
    title: "No Hidden Local Payments",
    description:
      "Travel with confidence with clear pricing and no unexpected local payments.",
  },
  {
    icon: Headset,
    color: "text-[#003B73]",
    title: "24/7 Customer Support",
    description:
      "Our team is available around the clock to support you throughout your journey.",
  },
  {
    icon: Users,
    color: "text-[#64D721]",
    title: "Experienced Local Team",
    description:
      "Discover destinations with a knowledgeable team who understands the region.",
  },
  {
    icon: Mountain,
    color: "text-[#F28C18]",
    title: "Personalized Experiences",
    description:
      "Enjoy thoughtfully planned journeys tailored to your interests and preferences.",
  },
];

export default function WhyChooseUs() {
  return (
    <section className="bg-slate-50 px-5 py-16 sm:px-8 md:py-20 lg:px-10">
      <div className="mx-auto max-w-300">
        <div className="mb-10 max-w-2xl">
          <span className="text-sm font-semibold uppercase tracking-widest text-[#64D721]">
            TRAVEL WITH CONFIDENCE
          </span>

          <h2 className="mt-3 text-3xl font-semibold leading-tight text-[#003B73] sm:text-4xl">
            Why Travel with Us?
          </h2>

          <p className="mt-4 text-base leading-7 text-gray-600">
            Experience the excitement! You dream and We fulfill.
          </p>
        </div>

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {reasons.map((reason) => {
            const Icon = reason.icon;

            return (
              <div
                key={reason.title}
                className="group rounded-2xl border border-gray-100 bg-white p-5 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-[#64D721]/50 hover:shadow-xl sm:p-6"
              >
                <div className="flex h-12 w-12 items-center justify-center">
                  <Icon
                    size={30}
                    strokeWidth={2}
                    className={`${reason.color} transition-all duration-500 ease-out group-hover:scale-125 group-hover:rotate-6`}
                  />
                </div>

                <h3 className="mt-6 text-lg font-semibold leading-snug text-[#003B73] transition-colors duration-300 group-hover:text-[#64D721]">
                  {reason.title}
                </h3>

                <p className="mt-3 text-sm leading-6 text-gray-600 transition-colors duration-300 group-hover:text-gray-700">
                  {reason.description}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
