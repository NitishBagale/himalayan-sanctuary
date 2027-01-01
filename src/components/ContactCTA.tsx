import Link from "next/link";
import {
  Phone,
  Mail,
  MessageCircle,
  ArrowUpRight,
} from "lucide-react";

const contacts = [
  {
    number: "01",
    title: "Call us anytime",
    description: "Speak directly with our friendly team.",
    action: "02039932193",
    href: "tel:02039932193",
    icon: Phone,
  },
  {
    number: "02",
    title: "Send us a message",
    description: "Tell us about your plans and we'll be happy to help.",
    action: "Contact Now",
    href: "/contact",
    icon: Mail,
  },
  {
    number: "03",
    title: "Chat with us now",
    description: "Have a quick question? Let's start a conversation.",
    action: "Get Started",
    href: "#",
    icon: MessageCircle,
  },
];

export default function ContactCTA() {
  return (
    <section className="bg-slate-50 px-5 py-16 sm:px-8 md:py-20 lg:px-10">
      <div className="mx-auto max-w-300">
        {/* CENTERED HEADING */}
        <div className="mx-auto mb-10 max-w-2xl text-center">
          <span className="text-sm font-semibold uppercase tracking-widest text-[#64D721]">
            Let's Connect
          </span>

          <h2 className="mt-3 text-3xl font-semibold leading-tight text-[#003B73] sm:text-4xl">
            We're Always Here to Help
          </h2>

          <p className="mt-4 text-base leading-7 text-gray-600">
            Planning your next Himalayan adventure? Get in touch with our
            friendly team and let us help make your journey unforgettable.
          </p>
        </div>

        {/* DARK CONTACT CARDS */}
        <div className="grid gap-6 md:grid-cols-2 sm:grid-cols-1 lg:grid-cols-3">
          {contacts.map((contact) => {
            const Icon = contact.icon;

            return (
              <div
                key={contact.number}
                className="group relative flex flex-col overflow-hidden rounded-2xl border border-white/10 bg-[#171717] p-5 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-[#64D721]/50 hover:shadow-xl sm:p-6"
              >
                {/* ICON AND NUMBER */}
                <div className="flex items-center justify-between">
                  <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-white/10 text-[#64D721] transition-all duration-300 group-hover:bg-[#64D721] group-hover:text-[#171717]">
                    <Icon size={22} strokeWidth={1.7} />
                  </div>

                  <span className="text-xs font-semibold tracking-widest text-white/30">
                    {contact.number}
                  </span>
                </div>

                {/* CONTENT */}
                <h3 className="mt-5 text-lg font-semibold leading-snug text-white transition-colors duration-300 group-hover:text-[#64D721]">
                  {contact.title}
                </h3>

                <p className="mt-2 text-sm leading-6 text-gray-400">
                  {contact.description}
                </p>

                {/* ACTION */}
                <Link
                  href={contact.href}
                  className="mt-5 inline-flex w-fit items-center gap-2 text-sm font-semibold text-white transition-all duration-300 hover:gap-3 hover:text-[#64D721]"
                >
                  {contact.action}

                  <ArrowUpRight
                    size={17}
                    className="transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                  />
                </Link>

                {/* BOTTOM ACCENT */}
                <div className="absolute bottom-0 left-0 h-1 w-0 rounded-b-2xl bg-[#64D721] transition-all duration-500 group-hover:w-full" />
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}