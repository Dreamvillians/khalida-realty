import { MapPin, Bed, Bath, Square, Heart, Eye } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";

// Import property images
import property1 from "@/assets/properties/property-1.jpg";
import property2 from "@/assets/properties/property-2.jpg";
import property3 from "@/assets/properties/property-3.jpg";

const properties = [
  {
    id: 1,
    title: "Modern Family Home",
    location: "Harare North, Zimbabwe",
    price: "$185,000",
    bedrooms: 4,
    bathrooms: 3,
    area: "250 sqm",
    image: property1,
    status: "For Sale",
    featured: true,
    views: 234,
  },
  {
    id: 2,
    title: "Luxury Villa with Garden",
    location: "Borrowdale, Harare",
    price: "$320,000",
    bedrooms: 5,
    bathrooms: 4,
    area: "380 sqm",
    image: property2,
    status: "For Sale",
    featured: true,
    views: 189,
  },
  {
    id: 3,
    title: "Contemporary Modern Home",
    location: "Mount Pleasant, Harare",
    price: "$275,000",
    bedrooms: 4,
    bathrooms: 3,
    area: "290 sqm",
    image: property3,
    status: "For Sale",
    featured: false,
    views: 156,
  },
];

const FeaturedProperties = () => {
  return (
    <section className="py-20 bg-muted/30">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-16 animate-fade-in">
          <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
            Featured Properties
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Discover our handpicked selection of premium properties across Zimbabwe. 
            Each listing represents exceptional value and quality.
          </p>
        </div>

        {/* Properties Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {properties.map((property, index) => (
            <div 
              key={property.id} 
              className="group bg-card rounded-2xl shadow-lg hover:shadow-xl transition-all duration-300 overflow-hidden animate-scale-in"
              style={{ animationDelay: `${index * 100}ms` }}
            >
              {/* Property Image */}
              <div className="relative overflow-hidden h-64">
                <img
                  src={property.image}
                  alt={property.title}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
                
                {/* Status Badge */}
                <Badge 
                  className="absolute top-4 left-4 bg-primary text-primary-foreground shadow-lg"
                >
                  {property.status}
                </Badge>
                
                {/* Featured Badge */}
                {property.featured && (
                  <Badge 
                    className="absolute top-4 right-4 bg-secondary text-secondary-foreground shadow-lg"
                  >
                    Featured
                  </Badge>
                )}

                {/* Action Buttons */}
                <div className="absolute top-4 right-4 flex flex-col gap-2 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                  {!property.featured && (
                    <>
                      <Button size="sm" variant="secondary" className="h-8 w-8 p-0 shadow-lg">
                        <Heart className="h-4 w-4" />
                      </Button>
                      <Button size="sm" variant="secondary" className="h-8 w-8 p-0 shadow-lg">
                        <Eye className="h-4 w-4" />
                      </Button>
                    </>
                  )}
                </div>

                {/* Price Overlay */}
                <div className="absolute bottom-4 left-4">
                  <div className="bg-card/95 backdrop-blur-sm rounded-lg px-3 py-2 shadow-lg">
                    <span className="text-xl font-bold text-primary">{property.price}</span>
                  </div>
                </div>
              </div>

              {/* Property Details */}
              <div className="p-6">
                <h3 className="text-xl font-bold text-foreground mb-2 group-hover:text-primary transition-colors">
                  {property.title}
                </h3>
                
                <div className="flex items-center text-muted-foreground mb-4">
                  <MapPin className="h-4 w-4 mr-1" />
                  <span className="text-sm">{property.location}</span>
                </div>

                {/* Property Features */}
                <div className="flex items-center justify-between text-sm text-muted-foreground mb-6">
                  <div className="flex items-center gap-4">
                    <div className="flex items-center">
                      <Bed className="h-4 w-4 mr-1" />
                      <span>{property.bedrooms}</span>
                    </div>
                    <div className="flex items-center">
                      <Bath className="h-4 w-4 mr-1" />
                      <span>{property.bathrooms}</span>
                    </div>
                    <div className="flex items-center">
                      <Square className="h-4 w-4 mr-1" />
                      <span>{property.area}</span>
                    </div>
                  </div>
                  <div className="flex items-center text-xs">
                    <Eye className="h-3 w-3 mr-1" />
                    <span>{property.views}</span>
                  </div>
                </div>

                {/* Action Buttons */}
                <div className="flex gap-2">
                  <Button className="flex-1 bg-gradient-primary hover:bg-primary-dark transition-colors">
                    View Details
                  </Button>
                  <Button variant="outline" className="px-4">
                    Contact Agent
                  </Button>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* View All Button */}
        <div className="text-center mt-12">
          <Button size="lg" variant="outline" className="border-primary text-primary hover:bg-primary hover:text-primary-foreground transition-all duration-300">
            View All Properties
          </Button>
        </div>
      </div>
    </section>
  );
};

export default FeaturedProperties;