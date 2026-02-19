import { DashboardLayout } from "@/components/dashboard/DashboardLayout";
import { Button } from "@/components/ui/button";
import { motion } from "framer-motion";
import { useState } from "react";
import {
    Wand2,
    Sparkles,
    Copy,
    RefreshCw,
    MessageSquare,
    Zap,
    Target,
    Rocket,
    ArrowRight
} from "lucide-react";
import { cn } from "@/lib/utils";

const modes = [
    { id: "balanced", label: "Balanced", icon: Target },
    { id: "creative", label: "Creative", icon: Sparkles },
    { id: "technical", label: "Technical", icon: Rocket },
];

const PromptOptimizer = () => {
    const [prompt, setPrompt] = useState("");
    const [mode, setMode] = useState("balanced");
    const [isOptimizing, setIsOptimizing] = useState(false);
    const [optimizedPrompt, setOptimizedPrompt] = useState("");

    const handleOptimize = async () => {
        setIsOptimizing(true);
        await new Promise(resolve => setTimeout(resolve, 2000));

        setOptimizedPrompt(`Act as an expert ${mode === "technical" ? "engineer" : "content creator"}. \n\nGoal: Create a highly detailed and structured response regarding "${prompt}". \n\nRequirements:\n1. Use a professional tone.\n2. Include specific examples.\n3. Optimize for clarity and impact.\n4. Avoid generic filler language.`);
        setIsOptimizing(false);
    };

    return (
        <DashboardLayout
            title="AI Prompt Optimizer"
            description="Turn simple ideas into powerful, high-conversion AI prompts"
        >
            <div className="max-w-4xl mx-auto space-y-6">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="glass-card p-6"
                >
                    <div className="flex flex-col md:flex-row gap-6">
                        <div className="flex-1 space-y-4">
                            <div className="flex items-center gap-2 mb-2">
                                <MessageSquare className="h-5 w-5 text-primary" />
                                <h2 className="font-semibold">Your Original Prompt</h2>
                            </div>
                            <textarea
                                value={prompt}
                                onChange={(e) => setPrompt(e.target.value)}
                                placeholder="e.g., Write about healthy food"
                                className="input-field min-h-[150px] resize-none text-lg"
                            />

                            <div>
                                <label className="block text-sm font-medium text-muted-foreground mb-3">Optimization Mode</label>
                                <div className="flex gap-3">
                                    {modes.map((m) => {
                                        const Icon = m.icon;
                                        return (
                                            <button
                                                key={m.id}
                                                onClick={() => setMode(m.id)}
                                                className={cn(
                                                    "flex-1 flex flex-col items-center gap-2 p-3 rounded-xl border transition-all duration-300",
                                                    mode === m.id
                                                        ? "bg-primary/10 border-primary text-primary shadow-lg shadow-primary/5"
                                                        : "border-border bg-secondary/50 text-muted-foreground hover:border-primary/50"
                                                )}
                                            >
                                                <Icon className="h-5 w-5" />
                                                <span className="text-xs font-bold uppercase tracking-wider">{m.label}</span>
                                            </button>
                                        );
                                    })}
                                </div>
                            </div>

                            <Button
                                variant="gradient"
                                size="xl"
                                className="w-full"
                                onClick={handleOptimize}
                                disabled={isOptimizing || !prompt}
                            >
                                {isOptimizing ? (
                                    <>
                                        <RefreshCw className="h-5 w-5 animate-spin" />
                                        Engineering Prompt...
                                    </>
                                ) : (
                                    <>
                                        <Zap className="h-5 w-5 fill-current" />
                                        Optimize Prompt (2 credits)
                                    </>
                                )}
                            </Button>
                        </div>

                        <div className="hidden md:flex items-center">
                            <ArrowRight className="h-8 w-8 text-muted-foreground/30" />
                        </div>

                        <div className="flex-1 space-y-4">
                            <div className="flex items-center justify-between mb-2">
                                <div className="flex items-center gap-2">
                                    <Wand2 className="h-5 w-5 text-accent" />
                                    <h2 className="font-semibold">Optimized Result</h2>
                                </div>
                                {optimizedPrompt && (
                                    <Button variant="ghost" size="sm" onClick={() => navigator.clipboard.writeText(optimizedPrompt)}>
                                        <Copy className="h-4 w-4" />
                                    </Button>
                                )}
                            </div>

                            <div className={cn(
                                "min-h-[300px] h-[calc(100%-80px)] rounded-xl border border-border bg-secondary/30 p-5 relative overflow-auto",
                                !optimizedPrompt && "flex items-center justify-center text-center"
                            )}>
                                {optimizedPrompt ? (
                                    <div className="text-foreground whitespace-pre-wrap font-mono text-sm leading-relaxed">
                                        {optimizedPrompt}
                                    </div>
                                ) : (
                                    <div className="max-w-[200px]">
                                        <Sparkles className="h-10 w-10 text-muted-foreground mx-auto mb-3 opacity-20" />
                                        <p className="text-sm text-muted-foreground italic">
                                            Generate a prompt to see its engineered version here
                                        </p>
                                    </div>
                                )}

                                {isOptimizing && (
                                    <div className="absolute inset-0 bg-background/50 backdrop-blur-sm flex items-center justify-center">
                                        <div className="flex flex-col items-center gap-3">
                                            <div className="h-10 w-10 border-4 border-primary/30 border-t-primary rounded-full animate-spin" />
                                        </div>
                                    </div>
                                )}
                            </div>
                        </div>
                    </div>
                </motion.div>

                {/* Benefits Section */}
                <div className="grid grid-cols-3 gap-4">
                    {[
                        { title: "Better Output", info: "Detailed structure leads to 10x better AI responses." },
                        { title: "Cost Efficiency", info: "Fewer tokens wasted on clarifying questions." },
                        { title: "Context Aware", info: "Automatically adds system instructions & persona." }
                    ].map((benefit, i) => (
                        <div key={i} className="glass-card p-4 bg-secondary/50">
                            <h4 className="text-sm font-bold mb-1 text-primary tracking-tight">{benefit.title}</h4>
                            <p className="text-[11px] text-muted-foreground leading-snug">{benefit.info}</p>
                        </div>
                    ))}
                </div>
            </div>
        </DashboardLayout>
    );
};

export default PromptOptimizer;
