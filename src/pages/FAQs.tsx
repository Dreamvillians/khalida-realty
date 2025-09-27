import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { MessageCircle, HelpCircle } from "lucide-react";
import { Button } from "@/components/ui/button";

const FAQsPage = () => {
  const faqs = [
    {
      question: "How do I get started with buying a property?",
      answer: "Start by getting pre-approved for a mortgage to understand your budget. Then, work with our experienced agents to define your criteria and begin viewing properties that match your needs."
    },
    {
      question: "What documents do I need to buy a property?",
      answer: "You'll typically need proof of income, bank statements, ID documents, proof of deposit, and pre-approval letter from your bank. Our team will guide you through the complete documentation process."
    },
    {
      question: "How long does the property buying process take?",
      answer: "The process typically takes 6-12 weeks from offer acceptance to transfer, depending on various factors like bond approval, compliance certificates, and attorney processing times."
    },
    {
      question: "Do you charge buyers fees?",
      answer: "We don't charge buyers any fees for our services. Our commission is paid by the seller. You'll only pay for bond registration, transfer costs, and other legal fees."
    },
    {
      question: "Can you help with property investment advice?",
      answer: "Yes, our team includes investment specialists who can help you analyze potential returns, growth areas, and investment strategies based on your financial goals."
    },
    {
      question: "What areas do you service?",
      answer: "We service the greater metropolitan area including all major suburbs. Our agents have specialized knowledge of different areas and can provide detailed market insights."
    },
    {
      question: "How do you determine property values?",
      answer: "We use comprehensive market analysis including recent comparable sales, current market trends, property condition, and location factors to provide accurate valuations."
    },
    {
      question: "Do you offer rental management services?",
      answer: "Yes, we offer full property management services including tenant screening, rent collection, maintenance coordination, and regular property inspections."
    }
  ];

  return (
    <div className="min-h-screen bg-background">
      <Navigation />
      <div className="pt-16">
        {/* Hero Section */}
        <section className="py-20 bg-gradient-to-br from-primary/5 to-secondary/5">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <div className="inline-flex items-center justify-center w-16 h-16 bg-primary/10 rounded-full mb-6">
              <HelpCircle className="w-8 h-8 text-primary" />
            </div>
            <h1 className="text-4xl md:text-5xl font-bold text-foreground mb-6">
              Frequently Asked Questions
            </h1>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
              Find answers to common questions about buying, selling, and renting properties. 
              Can't find what you're looking for? Contact our team for personalized assistance.
            </p>
          </div>
        </section>

        {/* FAQs Section */}
        <section className="py-20">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
            <Accordion type="single" collapsible className="space-y-4">
              {faqs.map((faq, index) => (
                <AccordionItem key={index} value={`item-${index}`} className="border border-border rounded-lg px-6">
                  <AccordionTrigger className="text-left font-semibold hover:no-underline">
                    {faq.question}
                  </AccordionTrigger>
                  <AccordionContent className="text-muted-foreground pt-2">
                    {faq.answer}
                  </AccordionContent>
                </AccordionItem>
              ))}
            </Accordion>
          </div>
        </section>

        {/* Contact Section */}
        <section className="py-20 bg-muted/50">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <div className="bg-card p-8 rounded-lg shadow-sm border border-border">
              <MessageCircle className="w-12 h-12 text-primary mx-auto mb-4" />
              <h3 className="text-2xl font-bold text-foreground mb-4">
                Still Have Questions?
              </h3>
              <p className="text-muted-foreground mb-6">
                Our experienced team is here to help you with any questions about the property market, 
                buying process, or our services.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Button size="lg" className="bg-gradient-primary hover:bg-primary-dark">
                  Contact Our Team
                </Button>
                <Button variant="outline" size="lg">
                  Schedule a Consultation
                </Button>
              </div>
            </div>
          </div>
        </section>
      </div>
      <Footer />
    </div>
  );
};

export default FAQsPage;