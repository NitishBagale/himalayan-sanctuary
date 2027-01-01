
import Header from "../../src/components/Header";
import Footer from "../../src/components/Footer";
import TripHero from "../../src/components/trips/TripHero";
import TripsNavigation from "@/src/components/trips/TripsNavigation";
import TripsOverview from "@/src/components/trips/TripsOverview";
import TripsFacts from "@/src/components/trips/TripsFacts";
import TripsBookingBox from "@/src/components/trips/TripsBookingBox";
import TripsHighlights from "@/src/components/trips/TripsHighlights";
import TripsItinerary from "@/src/components/trips/TripsItinerary";
import TripsInformation from "@/src/components/trips/TripsInformation";
import TripsCost from "@/src/components/trips/TripsCost";
import TripsAvailability from "@/src/components/trips/TripsAvailability";
import TripsFAQ from "@/src/components/trips/TripsFAQ";
import Testimonials from "@/src/components/Testimonials";

export default function TripsPage() {
  return (
    <>
      <Header />

      <main>
        <TripHero />
        <TripsNavigation />

        {/* Main Content Area - 70/30 Layout */}
        <section className="relative px-5 pb-16 sm:px-8 md:pb-20 lg:px-10 lg:pb-0">
          <div className="mx-auto grid w-full max-w-300 grid-cols-1 gap-8 lg:grid-cols-10 lg:items-start lg:gap-10">

            {/* Left Content - 70% */}
            <div className="min-w-0 lg:col-span-7">
              <TripsOverview />
              <TripsFacts />
              <TripsHighlights />
              <TripsItinerary />
              <TripsInformation />
              <TripsCost />
              <TripsAvailability />
              <TripsFAQ />
            </div>

            {/* Right Booking Box - 30% */}
            <div className="min-w-0 lg:col-span-3 lg:sticky lg:top-40 lg:self-start">
              <TripsBookingBox />
            </div>
          </div>
        </section>

        {/* Full Width Sections - Outside Booking Layout */}
        
        <Testimonials />
      </main>

      <Footer />
    </>
  );
}
