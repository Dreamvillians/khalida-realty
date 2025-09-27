import Navigation from "@/components/Navigation";
import Hero from "@/components/Hero";
import PropertySearch from "@/components/PropertySearch";
import FeaturedProperties from "@/components/FeaturedProperties";
import Services from "@/components/Services";
import About from "@/components/About";
import MortgageCalculator from "@/components/MortgageCalculator";
import MarketInsights from "@/components/MarketInsights";
import Team from "@/components/Team";
import Testimonials from "@/components/Testimonials";
import News from "@/components/News";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";

const Index = () => {
  return (
    <div className="min-h-screen bg-background">
      <Navigation />
      <Hero />
      <PropertySearch />
      <FeaturedProperties />
      <Services />
      <About />
      <MortgageCalculator />
      <MarketInsights />
      <Team />
      <Testimonials />
      <News />
      <Contact />
      <Footer />
    </div>
  );
};

export default Index;
