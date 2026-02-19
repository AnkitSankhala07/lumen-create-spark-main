import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { PricingSection } from "@/components/landing/PricingSection";
import { motion } from "framer-motion";
import { Check, HelpCircle } from "lucide-react";

const faqs = [
  {
    question: "What are credits?",
    answer: "Credits are our usage currency. Each AI tool uses a specific number of credits per generation. For example, article generation uses 5 credits, while image generation uses 10 credits.",
  },
  {
    question: "Do credits expire?",
    answer: "No! Your credits never expire. Unused credits roll over to the next month on paid plans.",
  },
  {
    question: "Can I upgrade or downgrade anytime?",
    answer: "Yes! You can change your plan at any time. Upgrades are effective immediately, and downgrades take effect at the end of your billing cycle.",
  },
  {
    question: "Is there a free trial?",
    answer: "Our Free plan is essentially a permanent free trial. You can use all tools with 50 credits per month, forever.",
  },
  {
    question: "What payment methods do you accept?",
    answer: "We accept all major credit cards, PayPal, and bank transfers for enterprise customers.",
  },
];

const Pricing = () => {
  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <main className="pt-16">
        <PricingSection />
        
        {/* FAQ Section */}
        <section className="py-24 bg-secondary/30">
          <div className="container mx-auto px-4">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="text-center mb-16"
            >
              <span className="text-primary text-sm font-semibold uppercase tracking-wider mb-4 block">
                FAQ
              </span>
              <h2 className="font-display text-4xl md:text-5xl font-bold mb-4">
                Common <span className="gradient-text">Questions</span>
              </h2>
            </motion.div>

            <div className="max-w-3xl mx-auto space-y-4">
              {faqs.map((faq, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1 }}
                  className="glass-card p-6"
                >
                  <div className="flex items-start gap-3">
                    <HelpCircle className="h-5 w-5 text-primary mt-0.5 flex-shrink-0" />
                    <div>
                      <h3 className="font-semibold text-foreground mb-2">{faq.question}</h3>
                      <p className="text-muted-foreground text-sm">{faq.answer}</p>
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
};

export default Pricing;
