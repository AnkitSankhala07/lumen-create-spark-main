import { motion } from "framer-motion";
import { Zap, Shield, CreditCard, History, Users, BarChart3 } from "lucide-react";

const features = [
  {
    icon: Zap,
    title: "Lightning Fast",
    description: "Get results in seconds, not minutes. Our optimized AI models deliver instant outputs.",
  },
  {
    icon: Shield,
    title: "Enterprise Security",
    description: "Bank-grade encryption and secure data handling. Your data never leaves our servers.",
  },
  {
    icon: CreditCard,
    title: "Flexible Credits",
    description: "Pay only for what you use. Credits never expire and roll over monthly.",
  },
  {
    icon: History,
    title: "Full History",
    description: "Access all your generations anytime. Search, filter, and reuse past outputs.",
  },
  {
    icon: Users,
    title: "Team Collaboration",
    description: "Share projects and outputs with your team. Manage permissions easily.",
  },
  {
    icon: BarChart3,
    title: "Usage Analytics",
    description: "Track your usage patterns and optimize your workflow with detailed insights.",
  },
];

export function FeaturesSection() {
  return (
    <section id="features" className="py-24 bg-secondary/30 relative">
      <div className="container mx-auto px-4">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="text-center mb-16"
        >
          <span className="text-primary text-sm font-semibold uppercase tracking-wider mb-4 block">
            Why Choose Akxton
          </span>
          <h2 className="font-display text-4xl md:text-5xl font-bold mb-4">
            Built for{" "}
            <span className="gradient-text">Professionals</span>
          </h2>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
            Every feature designed with power users in mind. Scale from solo creator to enterprise team.
          </p>
        </motion.div>

        {/* Features Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {features.map((feature, index) => (
            <motion.div
              key={feature.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="glass-card p-6"
            >
              <div className="inline-flex p-3 rounded-xl bg-primary/10 mb-4">
                <feature.icon className="h-6 w-6 text-primary" />
              </div>
              <h3 className="font-display text-xl font-semibold mb-2 text-foreground">
                {feature.title}
              </h3>
              <p className="text-muted-foreground">
                {feature.description}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
