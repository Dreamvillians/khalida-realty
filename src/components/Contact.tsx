import { MapPin, Phone, Mail, Clock, Send } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";

const contactInfo = [
  {
    icon: MapPin,
    title: "Office Location",
    details: ["123 Sam Nujoma Street", "Harare, Zimbabwe"],
    link: "#",
  },
  {
    icon: Phone,
    title: "Phone Numbers",
    details: ["+263 4 123 456", "+263 77 123 4567"],
    link: "tel:+2634123456",
  },
  {
    icon: Mail,
    title: "Email Address",
    details: ["info@khalidarealty.co.zw", "sales@khalidarealty.co.zw"],
    link: "mailto:info@khalidarealty.co.zw",
  },
  {
    icon: Clock,
    title: "Business Hours",
    details: ["Mon - Fri: 8:00 AM - 5:00 PM", "Sat: 9:00 AM - 2:00 PM"],
    link: "#",
  },
];

const Contact = () => {
  return (
    <section id="contact" className="py-20 bg-background">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-16 animate-fade-in">
          <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
            Get In Touch
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Ready to start your property journey? Contact our expert team today for 
            personalized advice and professional service.
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-16">
          {/* Contact Information */}
          <div className="animate-fade-in">
            <h3 className="text-2xl font-bold text-foreground mb-8">
              Contact Information
            </h3>
            
            <div className="space-y-6">
              {contactInfo.map((info, index) => {
                const Icon = info.icon;
                return (
                  <div 
                    key={info.title}
                    className="flex items-start space-x-4 p-6 bg-card rounded-2xl shadow-lg hover:shadow-xl transition-shadow duration-300"
                    style={{ animationDelay: `${index * 100}ms` }}
                  >
                    <div className="flex-shrink-0">
                      <div className="w-12 h-12 bg-gradient-primary rounded-xl flex items-center justify-center">
                        <Icon className="h-6 w-6 text-primary-foreground" />
                      </div>
                    </div>
                    <div>
                      <h4 className="text-lg font-semibold text-foreground mb-2">
                        {info.title}
                      </h4>
                      {info.details.map((detail, idx) => (
                        <p key={idx} className="text-muted-foreground">
                          {detail}
                        </p>
                      ))}
                    </div>
                  </div>
                );
              })}
            </div>

            {/* Map Placeholder */}
            <div className="mt-8 bg-muted rounded-2xl h-64 flex items-center justify-center shadow-lg">
              <div className="text-center">
                <MapPin className="h-12 w-12 text-muted-foreground mx-auto mb-4" />
                <p className="text-muted-foreground">Interactive Map</p>
                <p className="text-sm text-muted-foreground">Office Location</p>
              </div>
            </div>
          </div>

          {/* Contact Form */}
          <div className="animate-scale-in">
            <div className="bg-card rounded-3xl p-8 shadow-xl">
              <h3 className="text-2xl font-bold text-foreground mb-6">
                Send us a Message
              </h3>
              
              <form className="space-y-6">
                <div className="grid md:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-foreground mb-2">
                      Full Name *
                    </label>
                    <Input 
                      placeholder="Your full name"
                      className="h-12 bg-muted/50 border-0"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-foreground mb-2">
                      Phone Number
                    </label>
                    <Input 
                      placeholder="Your phone number"
                      className="h-12 bg-muted/50 border-0"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-medium text-foreground mb-2">
                    Email Address *
                  </label>
                  <Input 
                    type="email"
                    placeholder="your.email@example.com"
                    className="h-12 bg-muted/50 border-0"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-foreground mb-2">
                    Subject
                  </label>
                  <select className="w-full h-12 px-4 bg-muted/50 border-0 rounded-md text-foreground appearance-none cursor-pointer">
                    <option>Select inquiry type</option>
                    <option>Property for Sale</option>
                    <option>Property for Rent</option>
                    <option>Property Valuation</option>
                    <option>General Inquiry</option>
                    <option>Other</option>
                  </select>
                </div>

                <div>
                  <label className="block text-sm font-medium text-foreground mb-2">
                    Message *
                  </label>
                  <Textarea 
                    placeholder="Tell us about your property needs or inquiry..."
                    className="min-h-[120px] bg-muted/50 border-0 resize-none"
                  />
                </div>

                <div className="flex items-start space-x-2">
                  <input 
                    type="checkbox" 
                    id="consent" 
                    className="mt-1 h-4 w-4 text-primary bg-muted border-border rounded focus:ring-primary"
                  />
                  <label htmlFor="consent" className="text-sm text-muted-foreground">
                    I agree to receive communications from Khalida Realty regarding my inquiry. 
                    Your information will be handled according to our privacy policy.
                  </label>
                </div>

                <Button className="w-full h-12 bg-gradient-primary hover:bg-primary-dark transition-colors text-lg shadow-lg">
                  <Send className="h-5 w-5 mr-2" />
                  Send Message
                </Button>

                <p className="text-xs text-muted-foreground text-center">
                  We typically respond within 24 hours during business days.
                </p>
              </form>
            </div>
          </div>
        </div>

        {/* Newsletter Signup */}
        <div className="mt-20 bg-gradient-card rounded-3xl p-12 text-center">
          <h3 className="text-2xl md:text-3xl font-bold text-foreground mb-4">
            Stay Updated with Property News
          </h3>
          <p className="text-lg text-muted-foreground mb-8 max-w-2xl mx-auto">
            Subscribe to our newsletter for the latest property listings, market insights, 
            and exclusive opportunities in Zimbabwe's real estate market.
          </p>
          
          <div className="max-w-md mx-auto flex gap-2">
            <Input 
              type="email"
              placeholder="Enter your email address"
              className="h-12 bg-background/80 border-0"
            />
            <Button className="h-12 px-6 bg-gradient-primary hover:bg-primary-dark transition-colors">
              Subscribe
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;