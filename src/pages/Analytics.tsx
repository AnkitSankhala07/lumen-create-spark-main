import { DashboardLayout } from "@/components/dashboard/DashboardLayout";
import { motion } from "framer-motion";
import {
    TrendingUp,
    BarChart3,
    Clock,
    Zap,
    Coins,
    MousePointer2,
    Calendar,
    ArrowUpRight,
    ArrowDownRight,
    Sparkles
} from "lucide-react";
import {
    AreaChart,
    Area,
    XAxis,
    YAxis,
    CartesianGrid,
    Tooltip,
    ResponsiveContainer,
    BarChart,
    Bar,
    Cell
} from 'recharts';

const data = [
    { name: 'Mon', articles: 4, images: 12, resumes: 2 },
    { name: 'Tue', articles: 7, images: 8, resumes: 5 },
    { name: 'Wed', articles: 5, images: 15, resumes: 3 },
    { name: 'Thu', articles: 9, images: 22, resumes: 4 },
    { name: 'Fri', articles: 12, images: 18, resumes: 6 },
    { name: 'Sat', articles: 15, images: 25, resumes: 8 },
    { name: 'Sun', articles: 10, images: 20, resumes: 5 },
];

const toolUsage = [
    { name: 'Article Gen', value: 45, color: '#06b6d4' },
    { name: 'Image Studio', value: 30, color: '#8b5cf6' },
    { name: 'Resume Match', value: 15, color: '#10b981' },
    { name: 'Repurposer', value: 10, color: '#f59e0b' },
];

const Analytics = () => {
    return (
        <DashboardLayout
            title="Performance Insights"
            description="Deep dive into your productivity and content generation metrics"
        >
            <div className="space-y-6">
                {/* Top Metric Cards */}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
                    {[
                        { label: "Productivity Score", value: "92%", change: "+5.4%", isPositive: true, icon: TrendingUp },
                        { label: "Content Output", value: "1,240", change: "+12.2%", isPositive: true, icon: Zap },
                        { label: "Time Saved (Est)", value: "142h", change: "+15.2h", isPositive: true, icon: Clock },
                        { label: "Credit Efficiency", value: "88%", change: "-2.1%", isPositive: false, icon: Coins },
                    ].map((stat, i) => (
                        <motion.div
                            key={i}
                            initial={{ opacity: 0, y: 10 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: i * 0.1 }}
                            className="glass-card p-5"
                        >
                            <div className="flex items-center justify-between mb-3">
                                <div className="p-2 rounded-lg bg-primary/10">
                                    <stat.icon className="h-5 w-5 text-primary" />
                                </div>
                                <div className={`flex items-center gap-1 text-xs font-bold ${stat.isPositive ? 'text-green-500' : 'text-rose-500'}`}>
                                    {stat.change}
                                    {stat.isPositive ? <ArrowUpRight className="h-3 w-3" /> : <ArrowDownRight className="h-3 w-3" />}
                                </div>
                            </div>
                            <div className="text-2xl font-bold text-foreground mb-1">{stat.value}</div>
                            <div className="text-xs text-muted-foreground uppercase tracking-wider font-semibold">{stat.label}</div>
                        </motion.div>
                    ))}
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                    {/* Main Chart */}
                    <motion.div
                        initial={{ opacity: 0, scale: 0.98 }}
                        animate={{ opacity: 1, scale: 1 }}
                        className="lg:col-span-2 glass-card p-6"
                    >
                        <div className="flex items-center justify-between mb-8">
                            <div>
                                <h3 className="font-display text-lg font-semibold flex items-center gap-2">
                                    <BarChart3 className="h-5 w-5 text-primary" />
                                    Generation History
                                </h3>
                                <p className="text-sm text-muted-foreground">Daily content output across all pipelines</p>
                            </div>
                            <div className="flex bg-secondary/50 rounded-lg p-1">
                                <button className="px-3 py-1 text-xs font-medium rounded-md bg-background text-foreground shadow-sm">Daily</button>
                                <button className="px-3 py-1 text-xs font-medium text-muted-foreground hover:text-foreground">Weekly</button>
                            </div>
                        </div>

                        <div className="h-[350px] w-full">
                            <ResponsiveContainer width="100%" height="100%">
                                <AreaChart data={data}>
                                    <defs>
                                        <linearGradient id="colorArt" x1="0" y1="0" x2="0" y2="1">
                                            <stop offset="5%" stopColor="#3b82f6" stopOpacity={0.3} />
                                            <stop offset="95%" stopColor="#3b82f6" stopOpacity={0} />
                                        </linearGradient>
                                        <linearGradient id="colorImg" x1="0" y1="0" x2="0" y2="1">
                                            <stop offset="5%" stopColor="#8b5cf6" stopOpacity={0.3} />
                                            <stop offset="95%" stopColor="#8b5cf6" stopOpacity={0} />
                                        </linearGradient>
                                    </defs>
                                    <CartesianGrid strokeDasharray="3 3" stroke="#333" vertical={false} />
                                    <XAxis
                                        dataKey="name"
                                        stroke="#888"
                                        fontSize={12}
                                        tickLine={false}
                                        axisLine={false}
                                    />
                                    <YAxis
                                        stroke="#888"
                                        fontSize={12}
                                        tickLine={false}
                                        axisLine={false}
                                        tickFormatter={(value) => `${value}`}
                                    />
                                    <Tooltip
                                        contentStyle={{ backgroundColor: '#18181b', border: '1px solid #27272a', borderRadius: '8px' }}
                                        itemStyle={{ fontSize: '12px' }}
                                    />
                                    <Area
                                        type="monotone"
                                        dataKey="articles"
                                        stroke="#3b82f6"
                                        strokeWidth={2}
                                        fillOpacity={1}
                                        fill="url(#colorArt)"
                                    />
                                    <Area
                                        type="monotone"
                                        dataKey="images"
                                        stroke="#8b5cf6"
                                        strokeWidth={2}
                                        fillOpacity={1}
                                        fill="url(#colorImg)"
                                    />
                                </AreaChart>
                            </ResponsiveContainer>
                        </div>
                    </motion.div>

                    {/* Right Sidebar Stats */}
                    <div className="space-y-6">
                        <motion.div
                            initial={{ opacity: 0, x: 20 }}
                            animate={{ opacity: 1, x: 0 }}
                            className="glass-card p-6"
                        >
                            <h3 className="font-bold text-sm uppercase tracking-wider text-muted-foreground mb-6">Tool Popularity</h3>
                            <div className="space-y-6">
                                {toolUsage.map((tool, i) => (
                                    <div key={i} className="space-y-2">
                                        <div className="flex justify-between text-sm">
                                            <span className="font-medium">{tool.name}</span>
                                            <span className="text-muted-foreground">{tool.value}%</span>
                                        </div>
                                        <div className="h-1.5 w-full bg-secondary rounded-full overflow-hidden">
                                            <motion.div
                                                initial={{ width: 0 }}
                                                animate={{ width: `${tool.value}%` }}
                                                transition={{ duration: 1, delay: 0.5 + (i * 0.1) }}
                                                className="h-full rounded-full"
                                                style={{ backgroundColor: tool.color }}
                                            />
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </motion.div>

                        <motion.div
                            initial={{ opacity: 0, x: 20 }}
                            animate={{ opacity: 1, x: 0 }}
                            className="glass-card p-6 bg-gradient-to-br from-primary/10 to-transparent"
                        >
                            <div className="flex items-center gap-2 mb-4">
                                <Sparkles className="h-5 w-5 text-primary" />
                                <h3 className="font-bold">Optimization Tip</h3>
                            </div>
                            <p className="text-xs text-muted-foreground leading-relaxed">
                                You're generating 40% more articles on Fridays. Consider scheduling your content repurposed for LinkedIn on Saturday mornings to maximize engagement.
                            </p>
                            <button className="mt-4 text-xs font-bold text-primary flex items-center gap-1 hover:underline">
                                View Schedule <ArrowUpRight className="h-3 w-3" />
                            </button>
                        </motion.div>
                    </div>
                </div>
            </div>
        </DashboardLayout>
    );
};

export default Analytics;
