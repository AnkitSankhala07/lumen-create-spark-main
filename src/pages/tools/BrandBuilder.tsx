import { DashboardLayout } from "@/components/dashboard/DashboardLayout";
import { Button } from "@/components/ui/button";
import { motion } from "framer-motion";
import { useState } from "react";
import {
    BadgeCheck,
    Sparkles,
    Copy,
    RefreshCw,
    User,
    Briefcase,
    Target,
    Smile,
    Type,
    Layout
} from "lucide-react";
import { cn } from "@/lib/utils";

const tones = ["Professional", "Witty", "Minimalist", "Bold", "Empathetic"];

const BrandBuilder = () => {
    const [formData, setFormData] = useState({
        name: "",
        industry: "",
        skills: "",
        personality: "Professional"
    });
    const [isGenerating, setIsGenerating] = useState(false);
    const [brandResult, setBrandResult] = useState<any>(null);

    const handleGenerate = async () => {
        setIsGenerating(true);
        await new Promise(resolve => setTimeout(resolve, 3000));

        setBrandResult({
            bio: "Visionary professional leveraging deep expertise in " + (formData.industry || "the field") + " to drive meaningful impact.",
            tagline: "Building the future of " + (formData.industry || "innovation"),
            tone: "The brand voice is " + formData.personality + " and authoritative, yet accessible.",
            headline: "Specialist in " + (formData.skills.split(",")[0] || "Strategic Solutions") + " | Industry Leader",
            content_style: "Focus on educational value with a mix of thought leadership and community engagement."
        });
        setIsGenerating(false);
    };

    return (
        <DashboardLayout
            title="Personal Brand Builder"
            description="Automate your professional identity and brand voice"
        >
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                <motion.div
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    className="glass-card p-6"
                >
                    <div className="flex items-center gap-3 mb-6">
                        <div className="p-2 rounded-lg bg-gradient-to-br from-amber-500 to-orange-500">
                            <BadgeCheck className="h-5 w-5 text-white" />
                        </div>
                        <div>
                            <h2 className="font-display text-lg font-semibold text-foreground">Brand Identity</h2>
                            <p className="text-sm text-muted-foreground">Tell us who you are</p>
                        </div>
                    </div>

                    <div className="space-y-5">
                        <div>
                            <label className="block text-sm font-medium text-foreground mb-2">Full Name</label>
                            <div className="relative">
                                <User className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                                <input
                                    type="text"
                                    placeholder="e.g., Jane Smith"
                                    className="input-field pl-10"
                                    value={formData.name}
                                    onChange={e => setFormData({ ...formData, name: e.target.value })}
                                />
                            </div>
                        </div>

                        <div className="grid grid-cols-2 gap-4">
                            <div>
                                <label className="block text-sm font-medium text-foreground mb-2">Industry</label>
                                <div className="relative">
                                    <Briefcase className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                                    <input
                                        type="text"
                                        placeholder="e.g., Fintech"
                                        className="input-field pl-10"
                                        value={formData.industry}
                                        onChange={e => setFormData({ ...formData, industry: e.target.value })}
                                    />
                                </div>
                            </div>
                            <div>
                                <label className="block text-sm font-medium text-foreground mb-2">Personality</label>
                                <select
                                    className="input-field"
                                    value={formData.personality}
                                    onChange={e => setFormData({ ...formData, personality: e.target.value })}
                                >
                                    {tones.map(t => <option key={t} value={t}>{t}</option>)}
                                </select>
                            </div>
                        </div>

                        <div>
                            <label className="block text-sm font-medium text-foreground mb-2">Key Skills (comma separated)</label>
                            <input
                                type="text"
                                placeholder="e.g., UI Design, Project Management, Python"
                                className="input-field"
                                value={formData.skills}
                                onChange={e => setFormData({ ...formData, skills: e.target.value })}
                            />
                        </div>

                        <Button
                            variant="gradient"
                            size="lg"
                            className="w-full"
                            onClick={handleGenerate}
                            disabled={isGenerating || !formData.name}
                        >
                            {isGenerating ? (
                                <>
                                    <RefreshCw className="h-4 w-4 animate-spin" />
                                    Crafting Brand...
                                </>
                            ) : (
                                <>
                                    <Sparkles className="h-4 w-4" />
                                    Generate Brand Profile
                                </>
                            )}
                        </Button>
                    </div>
                </motion.div>

                <div className="space-y-6">
                    {!brandResult && !isGenerating ? (
                        <div className="glass-card p-12 text-center h-full flex flex-col justify-center border-dashed border-2">
                            <div className="p-4 rounded-full bg-secondary w-16 h-16 flex items-center justify-center mx-auto mb-4">
                                <Target className="h-8 w-8 text-muted-foreground opacity-30" />
                            </div>
                            <h3 className="font-semibold mb-2">Build Your Identity</h3>
                            <p className="text-sm text-muted-foreground">Fill in the profile details to generate your unique professional brand assets.</p>
                        </div>
                    ) : isGenerating ? (
                        <div className="space-y-6">
                            {[1, 2, 3].map(i => (
                                <div key={i} className="glass-card p-6 border-l-4 border-primary/30 animate-pulse">
                                    <div className="h-4 w-32 bg-secondary rounded mb-4" />
                                    <div className="h-2 w-full bg-secondary rounded" />
                                </div>
                            ))}
                        </div>
                    ) : (
                        <motion.div
                            initial={{ opacity: 0, scale: 0.95 }}
                            animate={{ opacity: 1, scale: 1 }}
                            className="space-y-6"
                        >
                            {/* Brand Summary */}
                            <div className="glass-card p-6 bg-gradient-to-br from-primary/5 to-accent/5 overflow-hidden relative">
                                <Sparkles className="absolute -right-4 -top-4 h-24 w-24 text-primary/10 rotate-12" />
                                <h3 className="text-xl font-bold mb-4 flex items-center gap-2">
                                    <BadgeCheck className="h-5 w-5 text-primary" />
                                    {formData.name}'s Brand Kit
                                </h3>

                                <div className="space-y-6">
                                    <div>
                                        <div className="flex items-center gap-2 mb-2 text-primary font-medium text-xs uppercase tracking-wider">
                                            <Type className="h-3 w-3" /> Professional Headline
                                        </div>
                                        <p className="text-base text-foreground font-semibold">{brandResult.headline}</p>
                                    </div>

                                    <div>
                                        <div className="flex items-center gap-2 mb-2 text-primary font-medium text-xs uppercase tracking-wider">
                                            <Smile className="h-3 w-3" /> Tagline
                                        </div>
                                        <p className="text-lg italic text-foreground font-display">"{brandResult.tagline}"</p>
                                    </div>

                                    <div>
                                        <div className="flex items-center gap-2 mb-2 text-primary font-medium text-xs uppercase tracking-wider">
                                            <Layout className="h-3 w-3" /> Professional Bio
                                        </div>
                                        <div className="bg-background/50 rounded-lg p-3 text-sm text-foreground border border-border/50">
                                            {brandResult.bio}
                                        </div>
                                    </div>

                                    <div className="grid grid-cols-2 gap-4">
                                        <div className="p-3 bg-secondary/50 rounded-lg border border-border/50">
                                            <div className="text-[10px] uppercase font-bold text-muted-foreground mb-1">Tone & Voice</div>
                                            <div className="text-xs font-medium">{brandResult.tone}</div>
                                        </div>
                                        <div className="p-3 bg-secondary/50 rounded-lg border border-border/50">
                                            <div className="text-[10px] uppercase font-bold text-muted-foreground mb-1">Content Style</div>
                                            <div className="text-xs font-medium">{brandResult.content_style}</div>
                                        </div>
                                    </div>
                                </div>

                                <div className="mt-6 flex gap-3">
                                    <Button className="flex-1 gap-2">
                                        <Copy className="h-4 w-4" /> Copy Entire Kit
                                    </Button>
                                </div>
                            </div>
                        </motion.div>
                    )}
                </div>
            </div>
        </DashboardLayout>
    );
};

export default BrandBuilder;
