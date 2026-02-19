import { DashboardLayout } from "@/components/dashboard/DashboardLayout";
import { motion } from "framer-motion";
import {
  FileText,
  Image,
  FileSearch,
  Eraser,
  Coins,
  TrendingUp,
  Clock,
  Zap,
  Sparkles,
  Target,
  Wand2,
  Calendar,
  Briefcase
} from "lucide-react";
import { Link } from "react-router-dom";

const quickTools = [
  { icon: FileText, label: "Article Generator", href: "/dashboard/article-generator", color: "from-cyan-500 to-blue-500" },
  { icon: Image, label: "Image Generator", href: "/dashboard/image-generator", color: "from-purple-500 to-pink-500" },
  { icon: Zap, label: "Content Repurposer", href: "/dashboard/content-repurposer", color: "from-indigo-500 to-purple-500" },
  { icon: Sparkles, label: "Brand Builder", href: "/dashboard/brand-builder", color: "from-amber-500 to-orange-500" },
  { icon: Target, label: "Job Matcher (ATS)", href: "/dashboard/job-matcher", color: "from-emerald-500 to-teal-500" },
  { icon: Wand2, label: "Prompt Optimizer", href: "/dashboard/prompt-optimizer", color: "from-rose-500 to-pink-500" },
  { icon: Briefcase, label: "Business Toolkit", href: "/dashboard/business-toolkit", color: "from-blue-600 to-indigo-600" },
  { icon: FileSearch, label: "Resume Analyzer", href: "/dashboard/resume-analyzer", color: "from-green-500 to-emerald-500" },
  { icon: Calendar, label: "Social Calendar", href: "/dashboard/content-calendar", color: "from-orange-500 to-red-500" },
];

const recentActivity = [
  { tool: "Article Generator", title: "10 Ways to Boost Productivity", time: "2 hours ago", credits: 5 },
  { tool: "Image Generator", title: "Futuristic City Skyline", time: "5 hours ago", credits: 10 },
  { tool: "Resume Analyzer", title: "Resume_JohnDoe.pdf", time: "1 day ago", credits: 8 },
  { tool: "Article Generator", title: "Complete Guide to AI Tools", time: "2 days ago", credits: 5 },
];

const stats = [
  { label: "Credits Used", value: "550", change: "+12%", icon: Coins },
  { label: "Generations", value: "127", change: "+8%", icon: Zap },
  { label: "Time Saved", value: "24h", change: "+15%", icon: Clock },
  { label: "Productivity", value: "89%", change: "+5%", icon: TrendingUp },
];

const Dashboard = () => {
  return (
    <DashboardLayout title="Dashboard" description="Welcome back, John!">
      {/* Stats */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
        {stats.map((stat, index) => (
          <motion.div
            key={stat.label}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.1 }}
            className="glass-card p-5"
          >
            <div className="flex items-center justify-between mb-3">
              <div className="p-2 rounded-lg bg-primary/10">
                <stat.icon className="h-5 w-5 text-primary" />
              </div>
              <span className="text-xs font-medium text-green-500">{stat.change}</span>
            </div>
            <div className="text-2xl font-bold text-foreground mb-1">{stat.value}</div>
            <div className="text-sm text-muted-foreground">{stat.label}</div>
          </motion.div>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Quick Access Tools */}
        <div className="lg:col-span-2">
          <h2 className="font-display text-lg font-semibold text-foreground mb-4">Quick Access</h2>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {quickTools.map((tool, index) => (
              <motion.div
                key={tool.label}
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: index * 0.1 }}
              >
                <Link
                  to={tool.href}
                  className="block glass-card p-5 text-center group hover:scale-105 transition-all duration-300"
                >
                  <div className={`inline-flex p-3 rounded-xl bg-gradient-to-br ${tool.color} mb-3 group-hover:scale-110 transition-transform`}>
                    <tool.icon className="h-6 w-6 text-white" />
                  </div>
                  <p className="text-sm font-medium text-foreground">{tool.label}</p>
                </Link>
              </motion.div>
            ))}
          </div>

          {/* Credits Overview */}
          <div className="mt-6">
            <h2 className="font-display text-lg font-semibold text-foreground mb-4">Credits Overview</h2>
            <div className="glass-card p-6">
              <div className="flex items-center justify-between mb-4">
                <div>
                  <p className="text-3xl font-bold text-foreground">450</p>
                  <p className="text-sm text-muted-foreground">credits remaining</p>
                </div>
                <div className="text-right">
                  <p className="text-sm text-muted-foreground">Plan: Pro</p>
                  <p className="text-sm text-primary font-medium">500 credits/month</p>
                </div>
              </div>
              <div className="h-3 bg-secondary rounded-full overflow-hidden">
                <div
                  className="h-full bg-gradient-to-r from-primary to-accent rounded-full transition-all duration-500"
                  style={{ width: "90%" }}
                />
              </div>
              <p className="text-xs text-muted-foreground mt-2">Resets in 12 days</p>
            </div>
          </div>
        </div>

        {/* Recent Activity */}
        <div>
          <h2 className="font-display text-lg font-semibold text-foreground mb-4">Recent Activity</h2>
          <div className="glass-card p-4 space-y-4">
            {recentActivity.map((activity, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: index * 0.1 }}
                className="flex items-start gap-3 pb-4 border-b border-border last:border-0 last:pb-0"
              >
                <div className="w-2 h-2 rounded-full bg-primary mt-2 flex-shrink-0" />
                <div className="flex-1 min-w-0">
                  <p className="text-sm font-medium text-foreground truncate">{activity.title}</p>
                  <p className="text-xs text-muted-foreground">{activity.tool}</p>
                  <div className="flex items-center justify-between mt-1">
                    <span className="text-xs text-muted-foreground">{activity.time}</span>
                    <span className="text-xs text-primary">-{activity.credits} credits</span>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </DashboardLayout>
  );
};

export default Dashboard;
