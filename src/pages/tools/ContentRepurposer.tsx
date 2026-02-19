import { DashboardLayout } from "@/components/dashboard/DashboardLayout";
import { Button } from "@/components/ui/button";
import { motion } from "framer-motion";
import { useState } from "react";
import {
    Share2,
    Sparkles,
    Copy,
    Download,
    RefreshCw,
    Twitter,
    Linkedin,
    Mail,
    Youtube,
    Instagram,
    FileText
} from "lucide-react";
import { cn } from "@/lib/utils";

const platforms = [
    { id: "linkedin", icon: Linkedin, label: "LinkedIn Post", color: "bg-blue-600" },
    { id: "twitter", icon: Twitter, label: "Twitter Thread", color: "bg-sky-500" },
    { id: "instagram", icon: Instagram, label: "IG Caption", color: "bg-pink-600" },
    { id: "newsletter", icon: Mail, label: "Newsletter", color: "bg-orange-500" },
    { id: "youtube", icon: Youtube, label: "Video Script", color: "bg-red-600" },
];

const ContentRepurposer = () => {
    const [content, setContent] = useState("");
    const [selectedPlatforms, setSelectedPlatforms] = useState<string[]>(["linkedin"]);
    const [isGenerating, setIsGenerating] = useState(false);
    const [results, setResults] = useState<{ [key: string]: string }>({});

    const togglePlatform = (id: string) => {
        setSelectedPlatforms(prev =>
            prev.includes(id) ? prev.filter(p => p !== id) : [...prev, id]
        );
    };

    const handleGenerate = async () => {
        setIsGenerating(true);
        await new Promise(resolve => setTimeout(resolve, 2500));

        const newResults: { [key: string]: string } = {};
        selectedPlatforms.forEach(p => {
            newResults[p] = `This is a repurposed version of your content for ${p.toUpperCase()}. \n\nKey takeaways transformed into ${p} style...\n\n#AI #Repurposing #LumenSpark`;
        });

        setResults(newResults);
        setIsGenerating(false);
    };

    return (
        <DashboardLayout
            title="Content Repurposer"
            description="Turn one article into multi-platform social content"
        >
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                <motion.div
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    className="glass-card p-6"
                >
                    <div className="flex items-center gap-3 mb-6">
                        <div className="p-2 rounded-lg bg-gradient-to-br from-indigo-500 to-purple-500">
                            <Share2 className="h-5 w-5 text-white" />
                        </div>
                        <div>
                            <h2 className="font-display text-lg font-semibold text-foreground">Source Content</h2>
                            <p className="text-sm text-muted-foreground">Paste your article or long-form post</p>
                        </div>
                    </div>

                    <div className="space-y-5">
                        <textarea
                            value={content}
                            onChange={(e) => setContent(e.target.value)}
                            placeholder="Paste your long-form article here..."
                            className="input-field min-h-[250px] resize-none"
                        />

                        <div>
                            <label className="block text-sm font-medium text-foreground mb-3">
                                Target Platforms
                            </label>
                            <div className="flex flex-wrap gap-3">
                                {platforms.map((p) => {
                                    const Icon = p.icon;
                                    const isActive = selectedPlatforms.includes(p.id);
                                    return (
                                        <button
                                            key={p.id}
                                            onClick={() => togglePlatform(p.id)}
                                            className={cn(
                                                "flex items-center gap-2 px-4 py-2 rounded-xl border transition-all duration-300",
                                                isActive
                                                    ? "bg-primary/10 border-primary text-primary"
                                                    : "border-border bg-secondary/50 text-muted-foreground hover:border-primary/50"
                                            )}
                                        >
                                            <Icon className={cn("h-4 w-4", isActive ? "text-primary" : "text-muted-foreground")} />
                                            <span className="text-sm font-medium">{p.label}</span>
                                        </button>
                                    );
                                })}
                            </div>
                        </div>

                        <Button
                            variant="gradient"
                            size="lg"
                            className="w-full"
                            onClick={handleGenerate}
                            disabled={isGenerating || !content || selectedPlatforms.length === 0}
                        >
                            {isGenerating ? (
                                <>
                                    <RefreshCw className="h-4 w-4 animate-spin" />
                                    Repurposing...
                                </>
                            ) : (
                                <>
                                    <Sparkles className="h-4 w-4" />
                                    Transform Content
                                </>
                            )}
                        </Button>
                    </div>
                </motion.div>

                <motion.div
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    className="space-y-4"
                >
                    {selectedPlatforms.length > 0 && !Object.keys(results).length && !isGenerating && (
                        <div className="glass-card p-12 text-center text-muted-foreground">
                            <div className="p-4 rounded-full bg-secondary w-16 h-16 flex items-center justify-center mx-auto mb-4 border border-border">
                                <FileText className="h-8 w-8 opacity-50" />
                            </div>
                            <p>Select platforms and click transform to see magic</p>
                        </div>
                    )}

                    {isGenerating && (
                        <div className="space-y-4">
                            {[1, 2].map(i => (
                                <div key={i} className="glass-card p-6 animate-pulse">
                                    <div className="h-4 w-24 bg-secondary rounded mb-4" />
                                    <div className="space-y-2">
                                        <div className="h-3 w-full bg-secondary rounded" />
                                        <div className="h-3 w-5/6 bg-secondary rounded" />
                                    </div>
                                </div>
                            ))}
                        </div>
                    )}

                    {Object.entries(results).map(([id, text], index) => {
                        const platform = platforms.find(p => p.id === id);
                        const Icon = platform?.icon || Share2;

                        return (
                            <motion.div
                                key={id}
                                initial={{ opacity: 0, y: 10 }}
                                animate={{ opacity: 1, y: 0 }}
                                transition={{ delay: index * 0.1 }}
                                className="glass-card p-6"
                            >
                                <div className="flex items-center justify-between mb-4">
                                    <div className="flex items-center gap-2">
                                        <div className={cn("p-1.5 rounded-lg text-white", platform?.color)}>
                                            <Icon className="h-4 w-4" />
                                        </div>
                                        <span className="font-semibold text-sm">{platform?.label}</span>
                                    </div>
                                    <div className="flex gap-2">
                                        <Button variant="ghost" size="sm" onClick={() => navigator.clipboard.writeText(text)}>
                                            <Copy className="h-4 w-4" />
                                        </Button>
                                    </div>
                                </div>
                                <div className="text-sm text-foreground bg-secondary/30 rounded-lg p-4 border border-border whitespace-pre-wrap">
                                    {text}
                                </div>
                            </motion.div>
                        );
                    })}
                </motion.div>
            </div>
        </DashboardLayout>
    );
};

export default ContentRepurposer;
