import { TrendingUp, TrendingDown, BarChart3, Home, Building } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";

const MarketInsights = () => {
  const marketData = [
    {
      area: "Harare CBD",
      avgPrice: "$150,000",
      change: "+5.2%",
      trend: "up",
      listings: 142,
      type: "Mixed"
    },
    {
      area: "Borrowdale",
      avgPrice: "$380,000",
      change: "+8.7%",
      trend: "up",
      listings: 89,
      type: "Residential"
    },
    {
      area: "Mt Pleasant",
      avgPrice: "$220,000",
      change: "-2.1%",
      trend: "down",
      listings: 156,
      type: "Residential"
    },
    {
      area: "Avondale",
      avgPrice: "$280,000",
      change: "+3.4%",
      trend: "up",
      listings: 78,
      type: "Residential"
    }
  ];

  const stats = [
    {
      title: "Average Sale Price",
      value: "$245,000",
      change: "+4.2%",
      trend: "up",
      icon: Home
    },
    {
      title: "Properties Sold",
      value: "1,234",
      change: "+15.8%",
      trend: "up",
      icon: BarChart3
    },
    {
      title: "Average Days on Market",
      value: "28 days",
      change: "-12.5%",
      trend: "up",
      icon: TrendingUp
    },
    {
      title: "Active Listings",
      value: "2,890",
      change: "+7.3%",
      trend: "up",
      icon: Building
    }
  ];

  return (
    <section className="py-16 bg-muted/30">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
            Market Insights
          </h2>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            Stay informed with the latest market trends and property data across Zimbabwe
          </p>
        </div>

        {/* Market Statistics */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
          {stats.map((stat, index) => (
            <Card key={index} className="shadow-md hover:shadow-lg transition-shadow">
              <CardContent className="p-6">
                <div className="flex items-center justify-between mb-2">
                  <stat.icon className="h-8 w-8 text-primary" />
                  <Badge 
                    variant={stat.trend === "up" ? "default" : "secondary"}
                    className="flex items-center gap-1"
                  >
                    {stat.trend === "up" ? (
                      <TrendingUp className="h-3 w-3" />
                    ) : (
                      <TrendingDown className="h-3 w-3" />
                    )}
                    {stat.change}
                  </Badge>
                </div>
                <div className="text-2xl font-bold text-foreground mb-1">
                  {stat.value}
                </div>
                <div className="text-sm text-muted-foreground">
                  {stat.title}
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Area Breakdown */}
        <Card className="shadow-lg">
          <CardHeader>
            <CardTitle className="text-2xl">Popular Areas</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {marketData.map((area, index) => (
                <div key={index} className="p-4 border rounded-lg hover:bg-muted/50 transition-colors">
                  <div className="flex justify-between items-start mb-2">
                    <div>
                      <h3 className="font-semibold text-lg">{area.area}</h3>
                      <div className="text-sm text-muted-foreground">{area.type}</div>
                    </div>
                    <Badge 
                      variant={area.trend === "up" ? "default" : "secondary"}
                      className="flex items-center gap-1"
                    >
                      {area.trend === "up" ? (
                        <TrendingUp className="h-3 w-3" />
                      ) : (
                        <TrendingDown className="h-3 w-3" />
                      )}
                      {area.change}
                    </Badge>
                  </div>
                  
                  <div className="grid grid-cols-2 gap-4 mt-4">
                    <div>
                      <div className="text-sm text-muted-foreground">Avg Price</div>
                      <div className="font-semibold text-lg">{area.avgPrice}</div>
                    </div>
                    <div>
                      <div className="text-sm text-muted-foreground">Active Listings</div>
                      <div className="font-semibold text-lg">{area.listings}</div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Market Report CTA */}
        <div className="mt-12 text-center">
          <Card className="max-w-2xl mx-auto bg-gradient-primary text-primary-foreground">
            <CardContent className="p-8">
              <h3 className="text-2xl font-bold mb-4">Get Our Full Market Report</h3>
              <p className="mb-6 opacity-90">
                Download our comprehensive quarterly market analysis with detailed insights and forecasts
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <button className="bg-secondary text-secondary-foreground px-6 py-3 rounded-lg font-semibold hover:bg-secondary-light transition-colors">
                  Download Report
                </button>
                <button className="border border-primary-foreground/30 text-primary-foreground px-6 py-3 rounded-lg font-semibold hover:bg-primary-foreground/10 transition-colors">
                  Schedule Consultation
                </button>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </section>
  );
};

export default MarketInsights;