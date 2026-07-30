import Benefits from "../components/homepage/Benefits";
import Disclaimer from "../components/homepage/Disclaimer";
import FAQ from "../components/homepage/FAQ";
import Hero from "../components/homepage/Hero";
import HowItWorks from "../components/homepage/HowItWorks";
import Navbar from "../components/homepage/Navbar";
import PopularServices from "../components/homepage/PopularServices";
import ContactCTA from "../components/homepage/ContactCTA";
import Footer from "../components/homepage/Footer";

const Home = () => {
  return (
    <>
        <Navbar />
        <Hero />
        <PopularServices />
        <HowItWorks />
        <Benefits />
        <FAQ />
        <Disclaimer />
        <ContactCTA />
        <Footer />
    </>
  );
};

export default Home;