import { Home, Search, Calculator, FileText, Users, Shield, TrendingUp, MapPin } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";

const Services = () => {
  const services = [
    {
      icon: Home,
      title: "Property Sales",
      description: "Expert guidance through the entire buying and selling process with market-leading results.",
      features: ["Professional valuations", "Marketing expertise", "Negotiation support", "Legal assistance"]
    },
    {
      icon: Search,
      title: "Property Management",
      description: "Comprehensive property management services for landlords and property investors.",
      features: ["Tenant screening", "Rent collection", "Maintenance coordination", "Regular inspections"]
    },
    {
      icon: Calculator,
      title: "Property Valuations",
      description: "Accurate property valuations for sales, purchases, insurance, and legal purposes.",
      features: ["Market analysis", "Detailed reports", "Insurance valuations", "Court valuations"]
    },
    {
      icon: FileText,
      title: "Investment Consulting",
      description: "Strategic advice for property investors looking to grow their portfolio.",
      features: ["Market research", "ROI analysis", "Portfolio planning", "Tax optimization"]
    },
    {
      icon: Users,
      title: "Corporate Services",
      description: "Specialized services for businesses and corporate clients across Zimbabwe.",
      features: ["Office relocations", "Staff housing", "Commercial leasing", "Asset management"]
    },
    {
      icon: Shield,
      title: "Legal Support",
      description: "Complete legal support throughout your property transaction journey.",
      features: ["Title deed transfers", "Contract reviews", "Due diligence", "Compliance checks"]
    }
  ];

  const process = [
    {
      step: "1",
      title: "Initial Consultation",
      description: "We meet to understand your property needs and objectives."
    },
    {
      step: "2",
      title: "Market Analysis",
      description: "Comprehensive market research and property evaluation."
    },
    {
      step: "3",
      title: "Strategy Development",
      description: "Customized approach tailored to your specific requirements."
    },
    {
      step: "4",
      title: "Implementation",
      description: "Professional execution with regular updates and communication."
    },
    {
      step: "5",
      title: "Successful Completion",
      description: "Successful transaction closure with ongoing support."
    }
  ];

  return (
    <section className="py-16 bg-background">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
            Our Professional Services
          </h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            From property sales to investment consulting, we provide comprehensive real estate services 
            tailored to meet your unique needs across Zimbabwe
          </p>
        </div>

        {/* Services Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-16">
          {services.map((service, index) => (
            <Card key={index} className="shadow-lg hover:shadow-xl transition-shadow border-0 bg-card/95 backdrop-blur-sm group">
              <CardHeader className="text-center">
                <div className="mx-auto mb-4 p-3 bg-primary/10 rounded-full w-fit group-hover:bg-primary/20 transition-colors">
                  <service.icon className="h-8 w-8 text-primary" />
                </div>
                <CardTitle className="text-xl font-bold">{service.title}</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground mb-6 text-center">
                  {service.description}
                </p>
                <ul className="space-y-2">
                  {service.features.map((feature, idx) => (
                    <li key={idx} className="flex items-center gap-2 text-sm">
                      <div className="h-1.5 w-1.5 bg-primary rounded-full" />
                      {feature}
                    </li>
                  ))}
                </ul>
                <Button variant="outline" className="w-full mt-6 group-hover:bg-primary group-hover:text-primary-foreground transition-colors">
                  Learn More
                </Button>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Process Section */}
        <div className="mb-16">
          <div className="text-center mb-12">
            <h3 className="text-2xl md:text-3xl font-bold text-foreground mb-4">
              Our Proven Process
            </h3>
            <p className="text-muted-foreground max-w-2xl mx-auto">
              We follow a structured approach to ensure every client receives exceptional service and results
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-5 gap-6">
            {process.map((item, index) => (
              <div key={index} className="text-center relative">
                {/* Connector Line */}
                {index < process.length - 1 && (
                  <div className="hidden md:block absolute top-8 left-1/2 w-full h-0.5 bg-gradient-to-r from-primary to-primary/30 transform translate-x-1/2" />
                )}
                
                <div className="relative z-10 mx-auto mb-4 w-16 h-16 bg-gradient-primary rounded-full flex items-center justify-center text-primary-foreground font-bold text-xl">
                  {item.step}
                </div>
                <h4 className="font-semibold text-foreground mb-2">{item.title}</h4>
                <p className="text-sm text-muted-foreground">{item.description}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Why Choose Us */}
        <Card className="bg-gradient-primary text-primary-foreground">
          <CardContent className="p-8 md:p-12">
            <div className="text-center mb-8">
              <h3 className="text-2xl md:text-3xl font-bold mb-4">
                Why Choose Khalida Realty?
              </h3>
              <p className="text-lg opacity-90 max-w-3xl mx-auto">
                With over 15 years of experience in Zimbabwe's property market, we combine local expertise 
                with international standards to deliver exceptional results.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 text-center">
              <div>
                <TrendingUp className="h-12 w-12 mx-auto mb-4 opacity-90" />
                <h4 className="font-semibold mb-2">Market Expertise</h4>
                <p className="text-sm opacity-80">Deep knowledge of local market trends and values</p>
              </div>
              <div>
                <Shield className="h-12 w-12 mx-auto mb-4 opacity-90" />
                <h4 className="font-semibold mb-2">Trusted Service</h4>
                <p className="text-sm opacity-80">Licensed and registered with professional bodies</p>
              </div>
              <div>
                <Users className="h-12 w-12 mx-auto mb-4 opacity-90" />
                <h4 className="font-semibold mb-2">Client-Focused</h4>
                <p className="text-sm opacity-80">Personalized service tailored to your needs</p>
              </div>
              <div>
                <MapPin className="h-12 w-12 mx-auto mb-4 opacity-90" />
                <h4 className="font-semibold mb-2">Local Network</h4>
                <p className="text-sm opacity-80">Extensive network across Zimbabwe's property market</p>
              </div>
            </div>

            <div className="text-center mt-8">
              <Button className="bg-secondary text-secondary-foreground hover:bg-secondary-light px-8 py-3 text-lg">
                Schedule a Consultation
              </Button>
            </div>
          </CardContent>
        </Card>
      </div>
    </section>
  );
};

export default Services;