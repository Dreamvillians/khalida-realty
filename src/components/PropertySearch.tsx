import { useState } from "react";
import { Search, MapPin, Filter, Home, Building, Warehouse, TreePine, Bed, Bath, Car, DollarSign } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";

const PropertySearch = () => {
  const [searchType, setSearchType] = useState("buy");
  const [showAdvanced, setShowAdvanced] = useState(false);

  const propertyTypes = [
    { value: "house", label: "House", icon: Home },
    { value: "apartment", label: "Apartment", icon: Building },
    { value: "commercial", label: "Commercial", icon: Warehouse },
    { value: "land", label: "Land", icon: TreePine },
  ];

  return (
    <section className="py-16 bg-muted/30">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
            Find Your Perfect Property
          </h2>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            Search through thousands of properties across Zimbabwe with our advanced search tools
          </p>
        </div>

        <Card className="max-w-5xl mx-auto shadow-xl bg-card/95 backdrop-blur-sm">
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

            {/* Basic Search */}
            <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-4">
              <div className="relative">
                <MapPin className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground h-5 w-5" />
                <Input 
                  placeholder="Location (Harare, Bulawayo, etc.)" 
                  className="pl-10 h-12"
                />
              </div>
              
              <Select>
                <SelectTrigger className="h-12">
                  <SelectValue placeholder="Property Type" />
                </SelectTrigger>
                <SelectContent>
                  {propertyTypes.map(type => (
                    <SelectItem key={type.value} value={type.value}>
                      <div className="flex items-center gap-2">
                        <type.icon className="h-4 w-4" />
                        {type.label}
                      </div>
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>

              <Select>
                <SelectTrigger className="h-12">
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

              <Button className="h-12 bg-gradient-primary hover:bg-primary-dark">
                <Search className="h-5 w-5 mr-2" />
                Search
              </Button>
            </div>

            {/* Advanced Search Toggle */}
            <Button
              variant="ghost"
              onClick={() => setShowAdvanced(!showAdvanced)}
              className="mb-4"
            >
              <Filter className="h-4 w-4 mr-2" />
              {showAdvanced ? "Hide" : "Show"} Advanced Filters
            </Button>

            {/* Advanced Filters */}
            {showAdvanced && (
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4 p-4 bg-muted/50 rounded-lg">
                <Select>
                  <SelectTrigger>
                    <Bed className="h-4 w-4 mr-2" />
                    <SelectValue placeholder="Bedrooms" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="1">1+ Bedrooms</SelectItem>
                    <SelectItem value="2">2+ Bedrooms</SelectItem>
                    <SelectItem value="3">3+ Bedrooms</SelectItem>
                    <SelectItem value="4">4+ Bedrooms</SelectItem>
                    <SelectItem value="5">5+ Bedrooms</SelectItem>
                  </SelectContent>
                </Select>

                <Select>
                  <SelectTrigger>
                    <Bath className="h-4 w-4 mr-2" />
                    <SelectValue placeholder="Bathrooms" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="1">1+ Bathrooms</SelectItem>
                    <SelectItem value="2">2+ Bathrooms</SelectItem>
                    <SelectItem value="3">3+ Bathrooms</SelectItem>
                    <SelectItem value="4">4+ Bathrooms</SelectItem>
                  </SelectContent>
                </Select>

                <Select>
                  <SelectTrigger>
                    <Car className="h-4 w-4 mr-2" />
                    <SelectValue placeholder="Parking" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="1">1+ Parking</SelectItem>
                    <SelectItem value="2">2+ Parking</SelectItem>
                    <SelectItem value="3">3+ Parking</SelectItem>
                    <SelectItem value="4">4+ Parking</SelectItem>
                  </SelectContent>
                </Select>

                <Input placeholder="Min Size (sqm)" />
                <Input placeholder="Max Size (sqm)" />
                
                <Select>
                  <SelectTrigger>
                    <SelectValue placeholder="Property Age" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="new">New (0-2 years)</SelectItem>
                    <SelectItem value="recent">Recent (3-10 years)</SelectItem>
                    <SelectItem value="established">Established (11-20 years)</SelectItem>
                    <SelectItem value="older">Older (20+ years)</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            )}

            {/* Quick Filters */}
            <div className="flex flex-wrap gap-2 mt-4">
              <Badge variant="outline" className="cursor-pointer hover:bg-primary hover:text-primary-foreground">
                Pool
              </Badge>
              <Badge variant="outline" className="cursor-pointer hover:bg-primary hover:text-primary-foreground">
                Garden
              </Badge>
              <Badge variant="outline" className="cursor-pointer hover:bg-primary hover:text-primary-foreground">
                Security
              </Badge>
              <Badge variant="outline" className="cursor-pointer hover:bg-primary hover:text-primary-foreground">
                Furnished
              </Badge>
              <Badge variant="outline" className="cursor-pointer hover:bg-primary hover:text-primary-foreground">
                Pet Friendly
              </Badge>
            </div>
          </CardContent>
        </Card>
      </div>
    </section>
  );
};

export default PropertySearch;