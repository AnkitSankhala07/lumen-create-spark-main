import { DashboardLayout } from "@/components/dashboard/DashboardLayout";
import { Button } from "@/components/ui/button";
import { motion } from "framer-motion";
import { useState } from "react";
import {
    Briefcase,
    Sparkles,
    Copy,
    Download,
    RefreshCw,
    FileText,
    CreditCard,
    ShieldCheck,
    Mail,
    Zap,
    ArrowRight
} from "lucide-react";
import { cn } from "@/lib/utils";

const toolCategories = [
    { id: "proposals", icon: FileText, label: "Project Proposals", description: "Convert project ideas into winning pitches", color: "text-blue-500" },
    { id: "contracts", icon: ShieldCheck, label: "Legal Contracts", description: "Standard NDAs, Service Agreements", color: "text-emerald-500" },
    { id: "invoices", icon: CreditCard, label: "Clean Invoices", description: "Professional billing templates", color: "text-purple-500" },
    { id: "emails", icon: Mail, label: "Client Outreach", description: "High-conversion cold & warm emails", color: "text-orange-500" },
];

const BusinessToolkit = () => {
    const [selectedType, setSelectedType] = useState("proposals");
    const [isGenerating, setIsGenerating] = useState(false);
    const [result, setResult] = useState("");

    const handleGenerate = async () => {
        setIsGenerating(true);
        await new Promise(resolve => setTimeout(resolve, 2500));

        setResult(`[AI GENERATED ${selectedType.toUpperCase()}]\n\nDate: \${new Date().toLocaleDateString()}\n\nRE: Professional Service Engagement\n\nBased on your requirements, we have structured this document to ensure maximum clarity and professionalism. The following sections outline the core terms, milestones, and strategic objectives...\n\n[Full ${selectedType} content following industry standards...]`);
        setIsGenerating(false);
    };

    return (
        <DashboardLayout
            title="Business Toolkit"
            description="Professional essential documents for freelancers and enterprises"
        >
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                <div className="lg:col-span-1 space-y-4">
                    <h3 className="font-display font-semibold text-lg px-2">Select Tool</h3>
                    <div className="space-y-3">
                        {toolCategories.map((tool) => {
                            const Icon = tool.icon;
                            const isActive = selectedType === tool.id;
                            return (
                                <button
                                    key={tool.id}
                                    onClick={() => setSelectedType(tool.id)}
                                    className={cn(
                                        "w-full text-left p-4 rounded-2xl border transition-all duration-300 group",
                                        isActive
                                            ? "bg-primary/10 border-primary shadow-lg shadow-primary/5"
                                            : "border-border bg-secondary/30 hover:border-primary/30"
                                    )}
                                >
                                    <div className="flex items-center gap-4">
                                        <div className={cn("p-2 rounded-lg bg-background border border-border group-hover:scale-110 transition-transform", isActive && "border-primary")}>
                                            <Icon className={cn("h-5 w-5", tool.color)} />
                                        </div>
                                        <div className="flex-1">
                                            <div className="text-sm font-bold text-foreground">{tool.label}</div>
                                            <div className="text-[10px] text-muted-foreground leading-tight">{tool.description}</div>
                                        </div>
                                        {isActive && <Zap className="h-3 w-3 text-primary fill-current" />}
                                    </div>
                                </button>
                            );
                        })}
                    </div>

                    <Button
                        variant="gradient"
                        size="lg"
                        className="w-full h-14"
                        onClick={handleGenerate}
                        disabled={isGenerating}
                    >
                        {isGenerating ? <RefreshCw className="h-5 w-5 animate-spin" /> : <Sparkles className="h-5 w-5" />}
                        Generate {toolCategories.find(t => t.id === selectedType)?.label}
                    </Button>
                </div>

                <motion.div
                    initial={{ opacity: 0, scale: 0.98 }}
                    animate={{ opacity: 1, scale: 1 }}
                    className="lg:col-span-2 glass-card p-6 min-h-[600px] flex flex-col"
                >
                    <div className="flex items-center justify-between mb-6">
                        <h2 className="font-display text-lg font-semibold text-foreground flex items-center gap-2">
                            <div className="h-2 w-2 rounded-full bg-primary" />
                            Professional Document
                        </h2>
                        {result && (
                            <div className="flex gap-2">
                                <Button variant="outline" size="sm" onClick={() => navigator.clipboard.writeText(result)}>
                                    <Copy className="h-4 w-4 mr-2" /> Copy
                                </Button>
                            </div>
                        )}
                    </div>

                    <div className="flex-1 bg-background/50 rounded-xl border border-border p-8 font-serif leading-relaxed text-foreground shadow-inner">
                        {result ? (
                            <div className="whitespace-pre-wrap animate-in fade-in slide-in-from-bottom-2 duration-500">
                                {result}
                            </div>
                        ) : (
                            <div className="h-full flex flex-col items-center justify-center text-center text-muted-foreground opacity-50">
                                <Briefcase className="h-16 w-16 mb-4" />
                                <p className="max-w-[250px]">Select a toolkit category and generate your professional document blueprint.</p>
                            </div>
                        )}
                    </div>

                    <div className="mt-4 pt-4 border-t border-border flex justify-between items-center text-xs text-muted-foreground">
                        <span>Powered by Akxton AI Engineering</span>
                        {result && <span className="flex items-center gap-1 text-primary font-medium">Ready to export <ArrowRight className="h-3 w-3" /></span>}
                    </div>
                </motion.div>
            </div>
        </DashboardLayout>
    );
};

export default BusinessToolkit;
