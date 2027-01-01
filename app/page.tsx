import Header from "../src/components/Header";
import Hero from "../src/components/Hero";
import TripFinder from "../src/components/TripFinder";
import About from "../src/components/About";
import TopNepalTrek from "../src/components/TopNepalTreks";
import ExploreActivities from "../src/components/ExploreByActivites";
import ExploreBeyondBorders from "../src/components/ExploreBeyondBorders";
import WhyChooseUs from "../src/components/WhyChooseUs";
import FeaturedPackages from "../src/components/FeaturedPackages";
import Testimonials from "../src/components/Testimonials";
import Faq from "../src/components/Faq";
import ContactCTA from "../src/components/ContactCTA";
import LatestBlogs from "../src/components/LatestBlog";
import Footer from "../src/components/Footer";
import SocialResponsibility from "../src/components/SocialResponsibility";
export default function Home() {
  return (
    <>
      <Header />
      <Hero />
      <TripFinder />
      <About />
      <TopNepalTrek />
      <ExploreActivities />
      <ExploreBeyondBorders />
      <WhyChooseUs />
      <FeaturedPackages />
      <Testimonials />
      <SocialResponsibility />
      <Faq />
      <ContactCTA />
      <LatestBlogs />
      <Footer />
    </>
  );
}