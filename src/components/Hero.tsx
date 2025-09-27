import { Search, MapPin, Filter } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

const Hero = () => {
  return (
    <section id="home" className="relative min-h-screen flex items-center justify-center bg-gradient-hero text-primary-foreground overflow-hidden">
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-20" style={{
        backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23ffffff' fill-opacity='0.05'%3E%3Ccircle cx='30' cy='30' r='2'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`
      }}></div>
      
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <div className="animate-fade-in">
          <h1 className="text-4xl md:text-6xl lg:text-7xl font-bold mb-6 leading-tight">
            Find Your Perfect
            <span className="block text-secondary">Property</span>
          </h1>
          
          <p className="text-xl md:text-2xl mb-8 text-primary-foreground/90 max-w-3xl mx-auto leading-relaxed">
            Professional real estate services in Zimbabwe. From dream homes to investment properties, 
            we help you make the right choice with expert guidance and personalized service.
          </p>

          {/* Search Bar */}
          <div className="bg-card/95 backdrop-blur-sm rounded-2xl p-6 max-w-4xl mx-auto shadow-xl mb-8">
            <div className="flex flex-col md:flex-row gap-4">
              <div className="flex-1 relative">
                <MapPin className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground h-5 w-5" />
                <Input 
                  placeholder="Enter location (e.g., Harare, Bulawayo)" 
                  className="pl-10 h-12 border-0 bg-muted/50 text-foreground placeholder:text-muted-foreground"
                />
              </div>
              
              <div className="flex-1 relative">
                <Filter className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground h-5 w-5" />
                <select className="w-full h-12 pl-10 pr-4 bg-muted/50 border-0 rounded-md text-foreground appearance-none cursor-pointer">
                  <option>Property Type</option>
                  <option>House</option>
                  <option>Apartment</option>
                  <option>Commercial</option>
                  <option>Land</option>
                </select>
              </div>
              
              <div className="flex-1 relative">
                <select className="w-full h-12 px-4 bg-muted/50 border-0 rounded-md text-foreground appearance-none cursor-pointer">
                  <option>Price Range</option>
                  <option>Under $50,000</option>
                  <option>$50,000 - $100,000</option>
                  <option>$100,000 - $200,000</option>
                  <option>$200,000+</option>
                </select>
              </div>
              
              <Button className="h-12 px-8 bg-gradient-primary hover:bg-primary-dark transition-all duration-300 shadow-lg">
                <Search className="h-5 w-5 mr-2" />
                Search Properties
              </Button>
            </div>
          </div>
        </div>
      </div>

      {/* Floating Stats */}
      <div className="absolute bottom-12 left-1/2 transform -translate-x-1/2 hidden lg:flex space-x-8 text-center">
        <div className="bg-card/20 backdrop-blur-sm rounded-lg p-4 min-w-[140px]">
          <div className="text-2xl font-bold text-secondary">98%</div>
          <div className="text-sm text-primary-foreground/90 font-medium">Client Satisfaction</div>
        </div>
        <div className="bg-card/20 backdrop-blur-sm rounded-lg p-4 min-w-[140px]">
          <div className="text-2xl font-bold text-secondary">500+</div>
          <div className="text-sm text-primary-foreground/90 font-medium">Properties Sold</div>
        </div>
        <div className="bg-card/20 backdrop-blur-sm rounded-lg p-4 min-w-[140px]">
          <div className="text-2xl font-bold text-secondary">15+</div>
          <div className="text-sm text-primary-foreground/90 font-medium">Years Experience</div>
        </div>
      </div>
    </section>
  );
};

export default Hero;