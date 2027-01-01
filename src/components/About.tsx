import Link from "next/link";
import {
  ArrowRight,
  Mountain,
  MapPin,
  Award,
  CalendarDays,
  Compass,
  Users,
} from "lucide-react";

const highlights = [
  {
    icon: Mountain,
    title: "Trekking Experts",
    description: "Himalayan Adventures",
  },
  {
    icon: MapPin,
    title: "Kathmandu",
    description: "Our Head Office",
  },
  {
    icon: Award,
    title: "TAAN & VITOF",
    description: "Memberships",
  },
  {
    icon: Users,
    title: "Local Knowledge",
    description: "Deep Himalayan Expertise",
  },
  {
    icon: Compass,
    title: "Personalized Trips",
    description: "Journeys Made for You",
  },
];

export default function About() {
  return (
    <section className="bg-white px-5 py-16 sm:px-8 md:py-20 lg:px-10">
      <div className="mx-auto max-w-300">
        {/* MAIN CONTENT */}
        <div className="grid grid-cols-1 items-start gap-12 lg:grid-cols-2 lg:gap-16">
          {/* LEFT: IMAGE */}
          <div className="relative">
            <div className="relative h-80 w-full overflow-hidden rounded-2xl sm:h-100 lg:h-125">
              <img
                src="/images/about.png"
                alt="Himalayan trekking landscape in Nepal"
                className="absolute inset-0 h-full w-full object-cover"
              />
            </div>

            {/* ESTABLISHED YEAR - KEEP INSIDE IMAGE */}
            <div className="absolute -bottom-5 right-5 rounded-xl bg-white px-6 py-5 shadow-lg sm:right-8">
              <p className="text-3xl font-semibold text-[#003B73]">
                2015
              </p>
              <p className="mt-1 text-sm text-gray-500">
                Established in Nepal
              </p>
            </div>
          </div>

          {/* RIGHT: CONTENT */}
          <div>
            <span className="text-sm font-semibold uppercase tracking-widest text-[#64D721]">
              About Our Company
            </span>

            <h2 className="mt-3 text-3xl font-semibold leading-tight text-[#003B73] sm:text-4xl">
              Welcome to Himalayan Sanctuary Adventure
            </h2>

            <p className="mt-4 text-base leading-7 text-gray-600">
              Himalayan Sanctuary Adventure (HSA) is a privately owned Travel
              and Trekking Management Company founded in 2015, serving both
              corporate and leisure travellers. Our head office is located in
              Kathmandu, and we strive to offer excellent travel and trekking
              experiences year-round at a reasonable cost.
            </p>

            <p className="mt-4 text-base leading-7 text-gray-600">
              HSA is a member of the Trekking Agencies Association of Nepal
              (TAAN), Village Tourism Promotion Forum Nepal (VITOF), and
              Tourism Industry Division.
            </p>

            {/* READ MORE BUTTON */}
            <Link
              href="/about"
              className="mt-7 inline-flex items-center justify-center gap-2 rounded-md bg-[linear-gradient(110deg,#075477_0%,#126B78_55%,#3D9870_100%)] px-6 py-3 text-sm font-semibold text-white transition-all duration-300 hover:brightness-110"
            >
              Read Our Story
              <ArrowRight size={18} />
            </Link>
          </div>
        </div>

        {/* FULL-WIDTH COMPANY HIGHLIGHTS */}
        <div className="mt-10 border-y border-gray-200 py-8 sm:mt-14 sm:py-10">
          <div className="grid grid-cols-2 gap-y-8 sm:grid-cols-3 lg:grid-cols-5 lg:gap-0">
            {highlights.map((item, index) => {
              const Icon = item.icon;

              return (
                <div
                  key={item.title}
                  className={`flex items-center gap-3 px-3 sm:px-5 lg:justify-center ${
                    index !== 0 ? "lg:border-l lg:border-gray-200" : ""
                  }`}
                >
                  <Icon
                    size={27}
                    strokeWidth={1.7}
                    className="shrink-0 text-[#64D721]"
                  />

                  <div>
                    <h3 className="text-sm font-semibold text-[#003B73] sm:text-base">
                      {item.title}
                    </h3>

                    <p className="mt-1 text-xs leading-5 text-gray-500 sm:text-sm">
                      {item.description}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}