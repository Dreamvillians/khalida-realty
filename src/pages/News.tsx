import Navigation from "@/components/Navigation";
import News from "@/components/News";
import Footer from "@/components/Footer";

const NewsPage = () => {
  return (
    <div className="min-h-screen bg-background">
      <Navigation />
      <div className="pt-16">
        <News />
      </div>
      <Footer />
    </div>
  );
};

export default NewsPage;