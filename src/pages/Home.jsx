import CTA from "../components/CTA";
import Footer from "../components/Footer";
import Hero from "../components/Hero";
import LatestListings from "../components/LatestListings";
import Plans from "../components/Plans";

const Home = () => {
  return (
    <>
      <Hero />
      <LatestListings />
      <Plans />
      <CTA />
      <Footer />
    </>
  );
};

export default Home;
