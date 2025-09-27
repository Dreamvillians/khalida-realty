import { Award, Users, Home, TrendingUp, Shield, Clock } from "lucide-react";
import { Button } from "@/components/ui/button";

const services = [
  {
    icon: Home,
    title: "Property Sales",
    description: "Expert guidance through every step of buying or selling your property with transparent processes and competitive rates.",
  },
  {
    icon: Users,
    title: "Property Letting",
    description: "Professional rental management services ensuring maximum returns for landlords and quality homes for tenants.",
  },
  {
    icon: TrendingUp,
    title: "Property Valuations",
    description: "Accurate property valuations using comprehensive market analysis and years of local expertise.",
  },
];

const achievements = [
  {
    icon: Award,
    number: "500+",
    label: "Properties Sold",
    description: "Successfully completed transactions"
  },
  {
    icon: Users,
    number: "1000+",
    label: "Happy Clients",
    description: "Satisfied customers across Zimbabwe"
  },
  {
    icon: Shield,
    number: "15+",
    label: "Years Experience",
    description: "Trusted expertise in real estate"
  },
  {
    icon: Clock,
    number: "24/7",
    label: "Support Available",
    description: "Always here when you need us"
  },
];

const About = () => {
  return (
    <section id="about" className="py-20 bg-background">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Main About Section */}
        <div className="grid lg:grid-cols-2 gap-16 items-center mb-20">
          <div className="animate-fade-in">
            <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-6">
              Your Trusted Real Estate Partner in Zimbabwe
            </h2>
            <p className="text-lg text-muted-foreground mb-6 leading-relaxed">
              Khalida Realty (Pvt) Ltd is a registered real estate agency committed to providing 
              exceptional property services across Zimbabwe. With over 15 years of experience, 
              we have built a reputation for professionalism, integrity, and results.
            </p>
            <p className="text-lg text-muted-foreground mb-8 leading-relaxed">
              Our team of experienced agents understands the local market dynamics and is dedicated 
              to helping you make informed decisions whether you're buying, selling, or renting property. 
              We pride ourselves on delivering personalized service that exceeds expectations.
            </p>
            
            <div className="flex flex-col sm:flex-row gap-4">
              <Button className="bg-gradient-primary hover:bg-primary-dark transition-colors">
                Learn More About Us
              </Button>
              <Button variant="outline" className="border-primary text-primary hover:bg-primary hover:text-primary-foreground">
                View Our Services
              </Button>
            </div>
          </div>

          {/* Achievement Stats */}
          <div className="grid grid-cols-2 gap-6 animate-scale-in">
            {achievements.map((achievement, index) => {
              const Icon = achievement.icon;
              return (
                <div 
                  key={achievement.label}
                  className="bg-card rounded-2xl p-6 shadow-lg hover:shadow-xl transition-shadow duration-300 text-center"
                  style={{ animationDelay: `${index * 100}ms` }}
                >
                  <div className="inline-flex items-center justify-center w-12 h-12 bg-gradient-primary rounded-xl mb-4">
                    <Icon className="h-6 w-6 text-primary-foreground" />
                  </div>
                  <div className="text-2xl font-bold text-primary mb-1">{achievement.number}</div>
                  <div className="text-sm font-semibold text-foreground mb-2">{achievement.label}</div>
                  <div className="text-xs text-muted-foreground">{achievement.description}</div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Services Section */}
        <div className="text-center mb-16">
          <h3 className="text-2xl md:text-3xl font-bold text-foreground mb-4">
            Our Services
          </h3>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Comprehensive real estate solutions tailored to meet your unique needs and investment goals.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {services.map((service, index) => {
            const Icon = service.icon;
            return (
              <div 
                key={service.title}
                className="bg-card rounded-2xl p-8 shadow-lg hover:shadow-xl transition-all duration-300 group animate-slide-up"
                style={{ animationDelay: `${index * 150}ms` }}
              >
                <div className="inline-flex items-center justify-center w-16 h-16 bg-gradient-primary rounded-2xl mb-6 group-hover:scale-110 transition-transform duration-300">
                  <Icon className="h-8 w-8 text-primary-foreground" />
                </div>
                <h4 className="text-xl font-bold text-foreground mb-4 group-hover:text-primary transition-colors">
                  {service.title}
                </h4>
                <p className="text-muted-foreground leading-relaxed">
                  {service.description}
                </p>
              </div>
            );
          })}
        </div>

        {/* Call to Action */}
        <div className="text-center mt-16 bg-gradient-card rounded-3xl p-12">
          <h3 className="text-2xl md:text-3xl font-bold text-foreground mb-4">
            Ready to Start Your Property Journey?
          </h3>
          <p className="text-lg text-muted-foreground mb-8 max-w-2xl mx-auto">
            Let our experienced team guide you through every step of your real estate transaction. 
            Contact us today for a free consultation.
          </p>
          <Button size="lg" className="bg-gradient-primary hover:bg-primary-dark transition-colors shadow-lg">
            Get Free Consultation
          </Button>
        </div>
      </div>
    </section>
  );
};

export default About;