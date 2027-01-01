
import Link from "next/link";

export default function Hero() {
  return (
    <section className="relative isolate h-[90vh] min-h-125 w-full overflow-hidden bg-black">
      {/* Background Video */}
      <video
        className="absolute inset-0 z-0 h-full w-full object-cover object-center"
        autoPlay
        muted
        loop
        playsInline
        preload="auto"
      >
        <source src="/videos/bannervdo.mp4" type="video/mp4" />
      </video>

      {/* Dark Overlay */}
      <div className="absolute inset-0 z-1 bg-black/40" />

      {/* Hero Content */}
      <div className="relative z-10 mx-auto flex h-full w-full max-w-300 -translate-y-8 items-center px-5 pt-16 sm:px-8 lg:px-10 lg:pt-20 xl:px-0">
        <div className="max-w-2xl text-white">
          <p className="mb-3 text-xs font-medium uppercase tracking-[3px] sm:mb-4 sm:text-sm md:text-base">
            Explore the Trails
          </p>

          <h1 className="mb-4 text-3xl font-semibold leading-tight sm:mb-5 sm:text-4xl md:text-5xl">
            Discover the Adventure of Himalayan Trekking
          </h1>

          <p className="mb-6 max-w-xl text-sm leading-relaxed text-white/90 sm:mb-7 sm:text-base md:text-lg">
            Experience unforgettable journeys through Nepal, India and Tibet
            with Himalayan Sanctuary Adventure.
          </p>

          <Link
            href="#trips"
            className="inline-flex items-center justify-center gap-2 rounded-md bg-[linear-gradient(110deg,#075477_0%,#126B78_55%,#3D9870_100%)] px-6 py-3 text-sm font-semibold text-white transition-all duration-300 hover:brightness-110"
          >
            Explore Trips
          </Link>
        </div>
      </div>
    </section>
  );
}
