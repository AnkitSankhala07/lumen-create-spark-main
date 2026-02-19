import { motion } from "framer-motion";
import { 
  FileText, 
  Image, 
  FileSearch, 
  Eraser, 
  Wand2, 
  LayoutGrid,
  Calendar,
  Search,
  ArrowRight
} from "lucide-react";
import { Link } from "react-router-dom";

const tools = [
  {
    icon: FileText,
    title: "Article Generator",
    description: "Generate SEO-optimized articles with AI. Choose tone, length, and structure.",
    href: "/dashboard/article-generator",
    color: "from-cyan-500 to-blue-500",
  },
  {
    icon: Image,
    title: "AI Image Generator",
    description: "Create stunning images from text prompts. Multiple styles and sizes.",
    href: "/dashboard/image-generator",
    color: "from-purple-500 to-pink-500",
  },
  {
    icon: FileSearch,
    title: "Resume Analyzer",
    description: "Get ATS score, skill gaps, and improvement suggestions for your resume.",
    href: "/dashboard/resume-analyzer",
    color: "from-green-500 to-emerald-500",
  },
  {
    icon: Eraser,
    title: "Background Remover",
    description: "Remove backgrounds from images instantly with AI precision.",
    href: "/dashboard/background-remover",
    color: "from-orange-500 to-red-500",
  },
  {
    icon: Wand2,
    title: "Object Remover",
    description: "Remove unwanted objects from photos seamlessly.",
    href: "/dashboard/object-remover",
    color: "from-violet-500 to-purple-500",
  },
  {
    icon: LayoutGrid,
    title: "Content Repurposer",
    description: "Transform articles into social posts, tweets, and newsletters.",
    href: "/dashboard/content-repurposer",
    color: "from-pink-500 to-rose-500",
  },
  {
    icon: Search,
    title: "SEO Optimizer",
    description: "Analyze and improve your content for better search rankings.",
    href: "/dashboard/seo-optimizer",
    color: "from-teal-500 to-cyan-500",
  },
  {
    icon: Calendar,
    title: "Content Calendar",
    description: "Generate content plans for 7, 15, or 30 days automatically.",
    href: "/dashboard/content-calendar",
    color: "from-amber-500 to-orange-500",
  },
];

export function ToolsSection() {
  return (
    <section id="tools" className="py-24 relative">
      {/* Background */}
      <div className="absolute inset-0 -z-10">
        <div className="absolute top-1/2 left-0 w-96 h-96 bg-primary/10 rounded-full blur-3xl" />
        <div className="absolute bottom-0 right-0 w-80 h-80 bg-accent/10 rounded-full blur-3xl" />
      </div>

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
            Powerful AI Tools
          </span>
          <h2 className="font-display text-4xl md:text-5xl font-bold mb-4">
            Everything You Need,{" "}
            <span className="gradient-text">One Platform</span>
          </h2>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
            Access our complete suite of AI-powered tools to supercharge your productivity and creativity.
          </p>
        </motion.div>

        {/* Tools Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {tools.map((tool, index) => (
            <motion.div
              key={tool.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
            >
              <Link
                to={tool.href}
                className="block tool-card group h-full"
              >
                <div className={`inline-flex p-3 rounded-xl bg-gradient-to-br ${tool.color} mb-4`}>
                  <tool.icon className="h-6 w-6 text-white" />
                </div>
                <h3 className="font-display text-lg font-semibold mb-2 text-foreground group-hover:text-primary transition-colors">
                  {tool.title}
                </h3>
                <p className="text-sm text-muted-foreground mb-4">
                  {tool.description}
                </p>
                <div className="flex items-center text-primary text-sm font-medium opacity-0 group-hover:opacity-100 transition-opacity">
                  Try Now <ArrowRight className="h-4 w-4 ml-1" />
                </div>
              </Link>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
