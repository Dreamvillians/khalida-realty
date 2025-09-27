import { Calendar, Clock, User, ChevronRight } from "lucide-react";
import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";

const News = () => {
  const newsArticles = [
    {
      title: "Zimbabwe Property Market Shows Strong Growth in Q3 2024",
      excerpt: "Latest data reveals significant price appreciation across major urban centers, with Harare leading the recovery in residential property values.",
      image: "/placeholder.svg",
      category: "Market Analysis",
      date: "September 20, 2024",
      readTime: "5 min read",
      author: "Khalida Realty Research Team",
      featured: true
    },
    {
      title: "New Residential Development Opens in Borrowdale",
      excerpt: "Luxury gated community featuring 150 modern homes with state-of-the-art amenities now available for viewing.",
      image: "/placeholder.svg",
      category: "New Developments",
      date: "September 18, 2024",
      readTime: "3 min read",
      author: "Property News Team"
    },
    {
      title: "First-Time Buyer's Guide: Navigating Zimbabwe's Property Market",
      excerpt: "Essential tips and strategies for first-time homebuyers in Zimbabwe, including financing options and legal considerations.",
      image: "/placeholder.svg",
      category: "Buyer Guides",
      date: "September 15, 2024",
      readTime: "7 min read",
      author: "Sarah Johnson"
    },
    {
      title: "Commercial Real Estate Investment Opportunities in Harare",
      excerpt: "Explore the growing commercial property sector with insights into office spaces, retail, and mixed-use developments.",
      image: "/placeholder.svg",
      category: "Investment",
      date: "September 12, 2024",
      readTime: "6 min read",
      author: "Michael Chen"
    },
    {
      title: "Property Maintenance Tips for the Rainy Season",
      excerpt: "Prepare your property for Zimbabwe's rainy season with these essential maintenance tips to protect your investment.",
      image: "/placeholder.svg",
      category: "Property Care",
      date: "September 10, 2024",
      readTime: "4 min read",
      author: "Maintenance Expert"
    },
    {
      title: "2024 Property Tax Updates: What You Need to Know",
      excerpt: "Important changes to property tax regulations and how they affect property owners across Zimbabwe.",
      image: "/placeholder.svg",
      category: "Legal & Tax",
      date: "September 8, 2024",
      readTime: "8 min read",
      author: "Legal Team"
    }
  ];

  const categories = [
    "All",
    "Market Analysis",
    "New Developments",
    "Buyer Guides",
    "Investment",
    "Property Care",
    "Legal & Tax"
  ];

  return (
    <section className="py-16 bg-muted/30">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
            Latest News & Insights
          </h2>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            Stay updated with the latest property market trends, investment tips, and industry news
          </p>
        </div>

        {/* Category Filter */}
        <div className="flex flex-wrap gap-2 justify-center mb-12">
          {categories.map((category, index) => (
            <Badge 
              key={index}
              variant={index === 0 ? "default" : "outline"}
              className="cursor-pointer hover:bg-primary hover:text-primary-foreground transition-colors px-4 py-2"
            >
              {category}
            </Badge>
          ))}
        </div>

        {/* Featured Article */}
        {newsArticles.filter(article => article.featured).map((article, index) => (
          <Card key={index} className="mb-12 shadow-xl overflow-hidden">
            <div className="grid grid-cols-1 lg:grid-cols-2">
              <div className="aspect-video lg:aspect-auto bg-muted">
                <img 
                  src={article.image} 
                  alt={article.title}
                  className="w-full h-full object-cover"
                />
              </div>
              <CardContent className="p-8 flex flex-col justify-center">
                <Badge className="mb-4 w-fit bg-secondary text-secondary-foreground">
                  Featured Article
                </Badge>
                <h3 className="text-2xl md:text-3xl font-bold text-foreground mb-4">
                  {article.title}
                </h3>
                <p className="text-muted-foreground mb-6 text-lg leading-relaxed">
                  {article.excerpt}
                </p>
                <div className="flex flex-wrap items-center gap-4 text-sm text-muted-foreground mb-6">
                  <div className="flex items-center gap-1">
                    <Calendar className="h-4 w-4" />
                    {article.date}
                  </div>
                  <div className="flex items-center gap-1">
                    <Clock className="h-4 w-4" />
                    {article.readTime}
                  </div>
                  <div className="flex items-center gap-1">
                    <User className="h-4 w-4" />
                    {article.author}
                  </div>
                </div>
                <Button className="w-fit bg-gradient-primary">
                  Read Full Article
                  <ChevronRight className="h-4 w-4 ml-2" />
                </Button>
              </CardContent>
            </div>
          </Card>
        ))}

        {/* Regular Articles Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {newsArticles.filter(article => !article.featured).map((article, index) => (
            <Card key={index} className="shadow-lg hover:shadow-xl transition-shadow overflow-hidden group cursor-pointer">
              <div className="aspect-video bg-muted overflow-hidden">
                <img 
                  src={article.image} 
                  alt={article.title}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                />
              </div>
              <CardHeader className="pb-2">
                <Badge variant="outline" className="w-fit mb-2">
                  {article.category}
                </Badge>
                <h3 className="text-xl font-bold text-foreground group-hover:text-primary transition-colors">
                  {article.title}
                </h3>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground mb-4 line-clamp-3">
                  {article.excerpt}
                </p>
                <div className="flex flex-wrap items-center gap-2 text-xs text-muted-foreground">
                  <div className="flex items-center gap-1">
                    <Calendar className="h-3 w-3" />
                    {article.date}
                  </div>
                  <div className="flex items-center gap-1">
                    <Clock className="h-3 w-3" />
                    {article.readTime}
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Newsletter Signup */}
        <Card className="mt-16 bg-gradient-primary text-primary-foreground">
          <CardContent className="p-8 text-center">
            <h3 className="text-2xl font-bold mb-4">Stay Informed</h3>
            <p className="mb-6 opacity-90 max-w-2xl mx-auto">
              Subscribe to our newsletter for weekly market updates, exclusive property listings, and expert insights delivered to your inbox.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 max-w-md mx-auto">
              <input 
                type="email" 
                placeholder="Enter your email address"
                className="flex-1 px-4 py-3 rounded-lg text-foreground bg-background border-0"
              />
              <Button className="bg-secondary text-secondary-foreground hover:bg-secondary-light px-8">
                Subscribe
              </Button>
            </div>
          </CardContent>
        </Card>
      </div>
    </section>
  );
};

export default News;