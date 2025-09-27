import { Linkedin, Mail, Phone } from "lucide-react";
import { Button } from "@/components/ui/button";

// Import team member images
import panasheMaketo from "@/assets/team/panashe-maketo.jpg";
import teamMember1 from "@/assets/team/team-member-1.jpg";
import teamMember2 from "@/assets/team/team-member-2.png";
import teamMember3 from "@/assets/team/team-member-3.png";

const teamMembers = [
  {
    id: 1,
    name: "Panashe Maketo",
    role: "Managing Director",
    qualifications: "BSc Real Estate, MRICS",
    image: panasheMaketo,
    email: "panashe@khalidarealty.co.zw",
    phone: "+263 77 123 4567",
    linkedin: "#",
    bio: "With over 15 years in real estate, Panashe leads our team with expertise in commercial and residential property management.",
  },
  {
    id: 2,
    name: "Michael Chiweshe",
    role: "Senior Property Consultant",
    qualifications: "Diploma Property Management",
    image: teamMember1,
    email: "michael@khalidarealty.co.zw",
    phone: "+263 77 234 5678",
    linkedin: "#",
    bio: "Specializing in luxury residential properties, Michael has successfully closed over 200 property transactions.",
  },
  {
    id: 3,
    name: "David Mutambi",
    role: "Property Valuation Specialist",
    qualifications: "BSc Surveying, MZIQS",
    image: teamMember2,
    email: "david@khalidarealty.co.zw",
    phone: "+263 77 345 6789",
    linkedin: "#",
    bio: "David brings technical expertise in property valuation with a focus on commercial and industrial properties.",
  },
  {
    id: 4,
    name: "Sarah Mukamuri",
    role: "Client Relations Manager",
    qualifications: "BA Business Administration",
    image: teamMember3,
    email: "sarah@khalidarealty.co.zw",
    phone: "+263 77 456 7890",
    linkedin: "#",
    bio: "Sarah ensures exceptional client service and manages our rental property portfolio with dedication and professionalism.",
  },
];

const Team = () => {
  return (
    <section id="team" className="py-20 bg-muted/30">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-16 animate-fade-in">
          <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
            Meet Our Expert Team
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Our experienced professionals are dedicated to providing you with exceptional 
            real estate services and personalized attention throughout your property journey.
          </p>
        </div>

        {/* Team Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {teamMembers.map((member, index) => (
            <div 
              key={member.id}
              className="group bg-card rounded-2xl shadow-lg hover:shadow-xl transition-all duration-300 overflow-hidden animate-scale-in"
              style={{ animationDelay: `${index * 100}ms` }}
            >
              {/* Member Photo */}
              <div className="relative overflow-hidden h-80">
                <img
                  src={member.image}
                  alt={member.name}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
                
                {/* Social Links Overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-primary/80 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end justify-center pb-6">
                  <div className="flex space-x-3">
                    <Button size="sm" variant="secondary" className="h-10 w-10 p-0 rounded-full shadow-lg">
                      <Mail className="h-4 w-4" />
                    </Button>
                    <Button size="sm" variant="secondary" className="h-10 w-10 p-0 rounded-full shadow-lg">
                      <Phone className="h-4 w-4" />
                    </Button>
                    <Button size="sm" variant="secondary" className="h-10 w-10 p-0 rounded-full shadow-lg">
                      <Linkedin className="h-4 w-4" />
                    </Button>
                  </div>
                </div>
              </div>

              {/* Member Details */}
              <div className="p-6">
                <h3 className="text-xl font-bold text-foreground mb-1 group-hover:text-primary transition-colors">
                  {member.name}
                </h3>
                
                <div className="text-primary font-semibold mb-1">
                  {member.role}
                </div>
                
                <div className="text-sm text-muted-foreground mb-4">
                  {member.qualifications}
                </div>

                <p className="text-sm text-muted-foreground leading-relaxed mb-6">
                  {member.bio}
                </p>

                {/* Contact Information */}
                <div className="space-y-2 text-xs text-muted-foreground border-t border-border pt-4">
                  <div className="flex items-center">
                    <Mail className="h-3 w-3 mr-2" />
                    <span className="truncate">{member.email}</span>
                  </div>
                  <div className="flex items-center">
                    <Phone className="h-3 w-3 mr-2" />
                    <span>{member.phone}</span>
                  </div>
                </div>

                {/* Contact Button */}
                <Button className="w-full mt-4 bg-gradient-primary hover:bg-primary-dark transition-colors">
                  Contact {member.name.split(' ')[0]}
                </Button>
              </div>
            </div>
          ))}
        </div>

        {/* Team CTA */}
        <div className="text-center mt-16 bg-gradient-card rounded-3xl p-12">
          <h3 className="text-2xl md:text-3xl font-bold text-foreground mb-4">
            Work With Our Professional Team
          </h3>
          <p className="text-lg text-muted-foreground mb-8 max-w-2xl mx-auto">
            Our team combines years of experience with deep knowledge of the Zimbabwe property market. 
            We're here to help you achieve your real estate goals.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button size="lg" className="bg-gradient-primary hover:bg-primary-dark transition-colors">
              Schedule a Consultation
            </Button>
            <Button size="lg" variant="outline" className="border-primary text-primary hover:bg-primary hover:text-primary-foreground">
              View All Team Members
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Team;