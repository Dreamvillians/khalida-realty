import { Star, Quote } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";

const Testimonials = () => {
  const testimonials = [
    {
      name: "Sarah Mitchell",
      role: "First-time Home Buyer",
      image: "/placeholder.svg",
      rating: 5,
      content: "Khalida Realty made buying my first home an amazing experience. Their team was professional, knowledgeable, and always available to answer my questions. I couldn't be happier with my new home!",
      property: "3-bedroom house in Borrowdale"
    },
    {
      name: "James Mukamuri",
      role: "Investment Property Owner",
      image: "/placeholder.svg",
      rating: 5,
      content: "I've worked with Khalida Realty on multiple investment properties. Their market knowledge and negotiation skills have saved me thousands. Highly recommend for serious property investors.",
      property: "Commercial property in Harare CBD"
    },
    {
      name: "Emily Chigumira",
      role: "Property Seller",
      image: "/placeholder.svg",
      rating: 5,
      content: "When I needed to sell my family home, Khalida Realty delivered exceptional service. They sold it above asking price within 3 weeks. Their marketing strategy was outstanding!",
      property: "Family home in Mt Pleasant"
    },
    {
      name: "David Thompson",
      role: "Rental Property Owner",
      image: "/placeholder.svg",
      rating: 5,
      content: "Khalida Realty manages my rental properties with professionalism and attention to detail. They handle everything from tenant screening to maintenance, making property ownership stress-free.",
      property: "Multiple rental properties"
    },
    {
      name: "Grace Moyo",
      role: "Corporate Relocation",
      image: "/placeholder.svg",
      rating: 5,
      content: "Relocating to Harare for work was stressful until I found Khalida Realty. They understood my needs perfectly and found me the ideal apartment near my office. Excellent service!",
      property: "Apartment in Avondale"
    },
    {
      name: "Michael Roberts",
      role: "Land Developer",
      image: "/placeholder.svg",
      rating: 5,
      content: "As a developer, I need agents who understand the market deeply. Khalida Realty's insights into land values and development potential have been invaluable to my business success.",
      property: "Development land in Chitungwiza"
    }
  ];

  return (
    <section className="py-16 bg-background">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
            What Our Clients Say
          </h2>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            Don't just take our word for it. Here's what our satisfied clients have to say about their experience with Khalida Realty
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {testimonials.map((testimonial, index) => (
            <Card key={index} className="shadow-lg hover:shadow-xl transition-shadow border-0 bg-card/95 backdrop-blur-sm">
              <CardContent className="p-6">
                {/* Quote Icon */}
                <Quote className="h-8 w-8 text-primary mb-4 opacity-60" />
                
                {/* Rating */}
                <div className="flex items-center gap-1 mb-4">
                  {[...Array(testimonial.rating)].map((_, i) => (
                    <Star key={i} className="h-4 w-4 fill-warning text-warning" />
                  ))}
                </div>

                {/* Testimonial Content */}
                <p className="text-muted-foreground mb-6 leading-relaxed">
                  "{testimonial.content}"
                </p>

                {/* Property Info */}
                <div className="text-sm text-primary font-medium mb-4 bg-primary/10 px-3 py-1 rounded-full">
                  {testimonial.property}
                </div>

                {/* Client Info */}
                <div className="flex items-center gap-3">
                  <Avatar className="h-10 w-10">
                    <AvatarImage src={testimonial.image} alt={testimonial.name} />
                    <AvatarFallback className="bg-primary text-primary-foreground">
                      {testimonial.name.split(' ').map(n => n[0]).join('')}
                    </AvatarFallback>
                  </Avatar>
                  <div>
                    <div className="font-semibold text-foreground">{testimonial.name}</div>
                    <div className="text-sm text-muted-foreground">{testimonial.role}</div>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Call to Action */}
        <div className="text-center mt-12">
          <Card className="max-w-xl mx-auto bg-gradient-primary text-primary-foreground">
            <CardContent className="p-8">
              <h3 className="text-2xl font-bold mb-4">Ready to Join Our Happy Clients?</h3>
              <p className="mb-6 opacity-90">
                Experience the Khalida Realty difference for yourself
              </p>
              <button className="bg-secondary text-secondary-foreground px-8 py-3 rounded-lg font-semibold hover:bg-secondary-light transition-colors">
                Get Started Today
              </button>
            </CardContent>
          </Card>
        </div>
      </div>
    </section>
  );
};

export default Testimonials;