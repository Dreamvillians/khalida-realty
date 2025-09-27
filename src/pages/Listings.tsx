import { useState } from "react";
import { Search, MapPin, Filter, Heart, Camera, Car, Bed, Bath, Maximize, Phone, Mail, Clock, Star } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Pagination, PaginationContent, PaginationItem, PaginationLink, PaginationNext, PaginationPrevious } from "@/components/ui/pagination";
import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";

// Import property images
import property1 from "@/assets/properties/property-1.jpg";
import property2 from "@/assets/properties/property-2.jpg";
import property3 from "@/assets/properties/property-3.jpg";

const Listings = () => {
  const [searchType, setSearchType] = useState("buy");
  const [viewType, setViewType] = useState("grid");
  const [favorites, setFavorites] = useState<number[]>([]);

  const properties = [
    {
      id: 1,
      title: "Modern Family Home in Borrowdale",
      price: "$280,000",
      priceType: "For Sale",
      location: "Borrowdale, Harare",
      bedrooms: 4,
      bathrooms: 3,
      parking: 2,
      size: "450 sqm",
      type: "House",
      images: [property1],
      features: ["Swimming Pool", "Garden", "Security", "Modern Kitchen"],
      description: "Beautiful modern family home in the prestigious Borrowdale area. Features include spacious living areas, modern kitchen, and beautiful garden.",
      agent: "Panashe Maketo",
      dateAdded: "2 days ago"
    },
    {
      id: 2,
      title: "Luxury Apartment in CBD",
      price: "$2,500/month",
      priceType: "For Rent",
      location: "CBD, Harare",
      bedrooms: 2,
      bathrooms: 2,
      parking: 1,
      size: "120 sqm",
      type: "Apartment",
      images: [property2],
      features: ["Furnished", "City Views", "Gym Access", "24/7 Security"],
      description: "Luxury furnished apartment in the heart of Harare CBD. Perfect for professionals with easy access to business district.",
      agent: "Sarah Johnson",
      dateAdded: "1 week ago"
    },
    {
      id: 3,
      title: "Spacious Family Home in Highlands",
      price: "$320,000",
      priceType: "For Sale",
      location: "Highlands, Harare",
      bedrooms: 5,
      bathrooms: 4,
      parking: 3,
      size: "600 sqm",
      type: "House",
      images: [property3],
      features: ["Large Garden", "Swimming Pool", "Study Room", "Double Garage"],
      description: "Spacious family home with large garden and swimming pool. Perfect for large families seeking comfort and space.",
      agent: "Michael Brown",
      dateAdded: "3 days ago"
    },
    {
      id: 4,
      title: "Commercial Office Space",
      price: "$1,800/month",
      priceType: "For Rent",
      location: "Newlands, Harare",
      bedrooms: 0,
      bathrooms: 2,
      parking: 5,
      size: "200 sqm",
      type: "Commercial",
      images: [property1],
      features: ["Reception Area", "Meeting Rooms", "Parking", "Modern Fittings"],
      description: "Modern commercial office space ideal for growing businesses. Features reception area and multiple meeting rooms.",
      agent: "Lisa Davis",
      dateAdded: "5 days ago"
    },
    {
      id: 5,
      title: "Starter Home in Warren Park",
      price: "$85,000",
      priceType: "For Sale",
      location: "Warren Park, Harare",
      bedrooms: 3,
      bathrooms: 2,
      parking: 1,
      size: "280 sqm",
      type: "House",
      images: [property2],
      features: ["Garden", "Carport", "Affordable", "Good Location"],
      description: "Perfect starter home for young families. Well-maintained property in a good neighborhood with potential for expansion.",
      agent: "Panashe Maketo",
      dateAdded: "1 day ago"
    },
    {
      id: 6,
      title: "Luxury Townhouse in Mount Pleasant",
      price: "$4,200/month",
      priceType: "For Rent",
      location: "Mount Pleasant, Harare",
      bedrooms: 3,
      bathrooms: 3,
      parking: 2,
      size: "300 sqm",
      type: "Townhouse",
      images: [property3],
      features: ["Modern Design", "Security Complex", "Clubhouse", "Pool"],
      description: "Luxury townhouse in secure complex with modern amenities. Features clubhouse and swimming pool access.",
      agent: "Robert Wilson",
      dateAdded: "4 days ago"
    }
  ];

  const toggleFavorite = (id: number) => {
    setFavorites(prev => 
      prev.includes(id) 
        ? prev.filter(fav => fav !== id)
        : [...prev, id]
    );
  };

  return (
    <div className="min-h-screen bg-background">
      <Navigation />
      
      {/* Header Section */}
      <section className="pt-24 pb-8 bg-gradient-to-r from-primary to-primary-dark">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center text-white">
            <h1 className="text-4xl md:text-5xl font-bold mb-4">
              Property Listings
            </h1>
            <p className="text-xl opacity-90 max-w-2xl mx-auto">
              Discover your perfect property from our extensive collection of homes, apartments, and commercial spaces across Zimbabwe
            </p>
          </div>
        </div>
      </section>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
          {/* Main Content */}
          <div className="lg:col-span-3">
            {/* Search and Filters */}
            <Card className="mb-8">
              <CardContent className="p-6">
                {/* Search Type Toggle */}
                <div className="flex gap-2 mb-6">
                  <Button
                    variant={searchType === "buy" ? "default" : "outline"}
                    onClick={() => setSearchType("buy")}
                    className="flex-1"
                  >
                    Buy
                  </Button>
                  <Button
                    variant={searchType === "rent" ? "default" : "outline"}
                    onClick={() => setSearchType("rent")}
                    className="flex-1"
                  >
                    Rent
                  </Button>
                  <Button
                    variant={searchType === "sold" ? "default" : "outline"}
                    onClick={() => setSearchType("sold")}
                    className="flex-1"
                  >
                    Sold
                  </Button>
                </div>

                {/* Search Filters */}
                <div className="grid grid-cols-1 md:grid-cols-5 gap-4">
                  <div className="relative md:col-span-2">
                    <MapPin className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground h-5 w-5" />
                    <Input 
                      placeholder="Location (Harare, Bulawayo, etc.)" 
                      className="pl-10"
                    />
                  </div>
                  
                  <Select>
                    <SelectTrigger>
                      <SelectValue placeholder="Property Type" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="house">House</SelectItem>
                      <SelectItem value="apartment">Apartment</SelectItem>
                      <SelectItem value="commercial">Commercial</SelectItem>
                      <SelectItem value="land">Land</SelectItem>
                    </SelectContent>
                  </Select>

                  <Select>
                    <SelectTrigger>
                      <SelectValue placeholder="Price Range" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="0-50000">Under $50,000</SelectItem>
                      <SelectItem value="50000-100000">$50,000 - $100,000</SelectItem>
                      <SelectItem value="100000-200000">$100,000 - $200,000</SelectItem>
                      <SelectItem value="200000-500000">$200,000 - $500,000</SelectItem>
                      <SelectItem value="500000+">$500,000+</SelectItem>
                    </SelectContent>
                  </Select>

                  <Button className="bg-gradient-primary hover:bg-primary-dark">
                    <Search className="h-5 w-5 mr-2" />
                    Search
                  </Button>
                </div>
              </CardContent>
            </Card>

            {/* Results Header */}
            <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center mb-6 gap-4">
              <div>
                <h2 className="text-2xl font-bold">Property Results</h2>
                <p className="text-muted-foreground">Showing {properties.length} properties</p>
              </div>
              
              <div className="flex gap-2">
                <Select defaultValue="newest">
                  <SelectTrigger className="w-40">
                    <SelectValue placeholder="Sort by" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="newest">Newest First</SelectItem>
                    <SelectItem value="price-low">Price: Low to High</SelectItem>
                    <SelectItem value="price-high">Price: High to Low</SelectItem>
                    <SelectItem value="bedrooms">Most Bedrooms</SelectItem>
                  </SelectContent>
                </Select>
                
                <div className="flex gap-1">
                  <Button
                    variant={viewType === "grid" ? "default" : "outline"}
                    size="icon"
                    onClick={() => setViewType("grid")}
                  >
                    <Filter className="h-4 w-4" />
                  </Button>
                  <Button
                    variant={viewType === "list" ? "default" : "outline"}
                    size="icon"
                    onClick={() => setViewType("list")}
                  >
                    <Search className="h-4 w-4" />
                  </Button>
                </div>
              </div>
            </div>

            {/* Property Grid */}
            <div className={`grid gap-6 ${viewType === "grid" ? "grid-cols-1 md:grid-cols-2" : "grid-cols-1"}`}>
              {properties.map((property) => (
                <Card key={property.id} className="group hover:shadow-lg transition-all duration-300 overflow-hidden">
                  <div className="relative">
                    <img 
                      src={property.images[0]} 
                      alt={property.title}
                      className="w-full h-48 object-cover group-hover:scale-105 transition-transform duration-300"
                    />
                    <div className="absolute top-4 left-4">
                      <Badge variant="secondary" className="bg-primary text-primary-foreground">
                        {property.priceType}
                      </Badge>
                    </div>
                    <div className="absolute top-4 right-4 flex gap-2">
                      <Button
                        size="icon"
                        variant="outline"
                        className="h-8 w-8 bg-white/90 hover:bg-white"
                        onClick={() => toggleFavorite(property.id)}
                      >
                        <Heart 
                          className={`h-4 w-4 ${favorites.includes(property.id) ? 'fill-red-500 text-red-500' : ''}`} 
                        />
                      </Button>
                      <Button
                        size="icon"
                        variant="outline"
                        className="h-8 w-8 bg-white/90 hover:bg-white"
                      >
                        <Camera className="h-4 w-4" />
                      </Button>
                    </div>
                    <div className="absolute bottom-4 left-4">
                      <div className="text-white font-bold text-xl bg-black/50 px-2 py-1 rounded">
                        {property.price}
                      </div>
                    </div>
                  </div>
                  
                  <CardContent className="p-6">
                    <div className="mb-3">
                      <h3 className="font-bold text-lg mb-1 group-hover:text-primary transition-colors">
                        {property.title}
                      </h3>
                      <p className="text-muted-foreground flex items-center">
                        <MapPin className="h-4 w-4 mr-1" />
                        {property.location}
                      </p>
                    </div>
                    
                    <div className="flex items-center gap-4 mb-4 text-sm text-muted-foreground">
                      {property.bedrooms > 0 && (
                        <div className="flex items-center">
                          <Bed className="h-4 w-4 mr-1" />
                          {property.bedrooms}
                        </div>
                      )}
                      <div className="flex items-center">
                        <Bath className="h-4 w-4 mr-1" />
                        {property.bathrooms}
                      </div>
                      <div className="flex items-center">
                        <Car className="h-4 w-4 mr-1" />
                        {property.parking}
                      </div>
                      <div className="flex items-center">
                        <Maximize className="h-4 w-4 mr-1" />
                        {property.size}
                      </div>
                    </div>
                    
                    <p className="text-sm text-muted-foreground mb-4 line-clamp-2">
                      {property.description}
                    </p>
                    
                    <div className="flex flex-wrap gap-1 mb-4">
                      {property.features.slice(0, 3).map((feature, index) => (
                        <Badge key={index} variant="outline" className="text-xs">
                          {feature}
                        </Badge>
                      ))}
                      {property.features.length > 3 && (
                        <Badge variant="outline" className="text-xs">
                          +{property.features.length - 3} more
                        </Badge>
                      )}
                    </div>
                    
                    <div className="flex justify-between items-center pt-4 border-t">
                      <div className="text-sm text-muted-foreground">
                        <div>Agent: {property.agent}</div>
                        <div className="flex items-center">
                          <Clock className="h-3 w-3 mr-1" />
                          {property.dateAdded}
                        </div>
                      </div>
                      <Button size="sm" className="bg-gradient-primary hover:bg-primary-dark">
                        View Details
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>

            {/* Pagination */}
            <div className="mt-8 flex justify-center">
              <Pagination>
                <PaginationContent>
                  <PaginationItem>
                    <PaginationPrevious href="#" />
                  </PaginationItem>
                  <PaginationItem>
                    <PaginationLink href="#" isActive>1</PaginationLink>
                  </PaginationItem>
                  <PaginationItem>
                    <PaginationLink href="#">2</PaginationLink>
                  </PaginationItem>
                  <PaginationItem>
                    <PaginationLink href="#">3</PaginationLink>
                  </PaginationItem>
                  <PaginationItem>
                    <PaginationNext href="#" />
                  </PaginationItem>
                </PaginationContent>
              </Pagination>
            </div>
          </div>

          {/* Sidebar */}
          <div className="lg:col-span-1">
            {/* Contact Agent Card */}
            <Card className="mb-6 sticky top-4">
              <CardContent className="p-6">
                <div className="text-center mb-6">
                  <div className="w-20 h-20 rounded-full bg-gradient-primary mx-auto mb-4 flex items-center justify-center text-white text-2xl font-bold">
                    KR
                  </div>
                  <h3 className="text-xl font-bold mb-2">Need Help Finding Your Dream Property?</h3>
                  <p className="text-muted-foreground text-sm">
                    Our experienced agents are here to assist you with your property search
                  </p>
                </div>
                
                <div className="space-y-4">
                  <Button className="w-full bg-gradient-primary hover:bg-primary-dark">
                    <Phone className="h-4 w-4 mr-2" />
                    Call Now: +263 77 123 4567
                  </Button>
                  
                  <Button variant="outline" className="w-full">
                    <Mail className="h-4 w-4 mr-2" />
                    Email Inquiry
                  </Button>
                  
                  <div className="pt-4 border-t">
                    <h4 className="font-semibold mb-3">Why Choose Khalida Realty?</h4>
                    <ul className="space-y-2 text-sm text-muted-foreground">
                      <li className="flex items-center">
                        <Star className="h-3 w-3 mr-2 text-yellow-500" />
                        15+ Years Experience
                      </li>
                      <li className="flex items-center">
                        <Star className="h-3 w-3 mr-2 text-yellow-500" />
                        Local Market Expertise
                      </li>
                      <li className="flex items-center">
                        <Star className="h-3 w-3 mr-2 text-yellow-500" />
                        Professional Service
                      </li>
                      <li className="flex items-center">
                        <Star className="h-3 w-3 mr-2 text-yellow-500" />
                        Trusted by 1000+ Clients
                      </li>
                    </ul>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Market Statistics */}
            <Card className="mb-6">
              <CardContent className="p-6">
                <h3 className="text-lg font-bold mb-4">Market Statistics</h3>
                <div className="space-y-4">
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Active Listings</span>
                    <span className="font-semibold">2,890</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Avg. Property Price</span>
                    <span className="font-semibold">$185,000</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Properties Sold (30d)</span>
                    <span className="font-semibold">156</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Market Growth</span>
                    <span className="font-semibold text-green-600">+5.2%</span>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Newsletter Signup */}
            <Card>
              <CardContent className="p-6">
                <h3 className="text-lg font-bold mb-3">Stay Updated</h3>
                <p className="text-sm text-muted-foreground mb-4">
                  Get notified about new properties matching your criteria
                </p>
                <div className="space-y-3">
                  <Input placeholder="Your email address" />
                  <Button className="w-full bg-gradient-primary hover:bg-primary-dark">
                    Subscribe to Alerts
                  </Button>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>

      <Footer />
    </div>
  );
};

export default Listings;