import { DashboardLayout } from "@/components/dashboard/DashboardLayout";
import { Button } from "@/components/ui/button";
import { motion } from "framer-motion";
import { useState } from "react";
import {
    Target,
    Sparkles,
    FileCheck,
    Search,
    AlertCircle,
    TrendingUp,
    Cpu,
    Layers,
    CheckCircle2,
    XCircle
} from "lucide-react";
import { Progress } from "@/components/ui/progress";

const JobMatcher = () => {
    const [jobDescription, setJobDescription] = useState("");
    const [isAnalyzing, setIsAnalyzing] = useState(false);
    const [analysis, setAnalysis] = useState<any>(null);

    const handleAnalyze = async () => {
        setIsAnalyzing(true);
        await new Promise(resolve => setTimeout(resolve, 3500));

        setAnalysis({
            score: 78,
            missingKeywords: ["Distributed Systems", "Kubernetes", "Redis", "gRPC"],
            skillGap: "Experience with cloud-native architectures and container orchestration is required.",
            strengths: ["React.js", "TypeScript", "Frontend Performance", "UI/UX Design"],
            recommendation: "Optimize your 'Experience' section to highlight your work with high-scale applications."
        });
        setIsAnalyzing(false);
    };

    return (
        <DashboardLayout
            title="Job Match & ATS Booster"
            description="Compare your resume against job descriptions for the perfect match"
        >
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                <motion.div
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    className="glass-card p-6"
                >
                    <div className="flex items-center gap-3 mb-6">
                        <div className="p-2 rounded-lg bg-gradient-to-br from-indigo-500 to-cyan-500">
                            <Layers className="h-5 w-5 text-white" />
                        </div>
                        <div>
                            <h2 className="font-display text-lg font-semibold text-foreground">Paste Job Post</h2>
                            <p className="text-sm text-muted-foreground">The AI will analyze your latest resume against this description</p>
                        </div>
                    </div>

                    <div className="space-y-5">
                        <textarea
                            value={jobDescription}
                            onChange={(e) => setJobDescription(e.target.value)}
                            placeholder="Paste the full job description here..."
                            className="input-field min-h-[300px] resize-none"
                        />

                        <Button
                            variant="gradient"
                            size="lg"
                            className="w-full"
                            onClick={handleAnalyze}
                            disabled={isAnalyzing || !jobDescription}
                        >
                            {isAnalyzing ? (
                                <>
                                    <Cpu className="h-4 w-4 animate-spin" />
                                    Analyzing ATS Compatibility...
                                </>
                            ) : (
                                <>
                                    <Target className="h-4 w-4" />
                                    Analyze Job Match (10 credits)
                                </>
                            )}
                        </Button>
                    </div>
                </motion.div>

                <div className="space-y-6">
                    {!analysis && !isAnalyzing ? (
                        <div className="glass-card p-12 text-center h-full flex flex-col justify-center border-dashed border-2">
                            <div className="p-4 rounded-full bg-secondary w-16 h-16 flex items-center justify-center mx-auto mb-4">
                                <Search className="h-8 w-8 text-muted-foreground opacity-30" />
                            </div>
                            <h3 className="font-semibold mb-2">Ready for Analysis</h3>
                            <p className="text-sm text-muted-foreground">Input a job description to see how well your profile matches the employer's requirements.</p>
                        </div>
                    ) : isAnalyzing ? (
                        <div className="glass-card p-8 h-full flex flex-col items-center justify-center space-y-6">
                            <div className="relative">
                                <div className="h-24 w-24 rounded-full border-4 border-primary/20 border-t-primary animate-spin" />
                                <Target className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 h-8 w-8 text-primary" />
                            </div>
                            <div className="text-center">
                                <h3 className="text-lg font-bold mb-2">Simulating Employment Agency AI</h3>
                                <p className="text-sm text-muted-foreground">Scoring resume semantics and keyword frequency...</p>
                            </div>
                        </div>
                    ) : (
                        <motion.div
                            initial={{ opacity: 0, scale: 0.95 }}
                            animate={{ opacity: 1, scale: 1 }}
                            className="space-y-4"
                        >
                            {/* Match Score Card */}
                            <div className="glass-card p-6 border-l-4 border-green-500">
                                <div className="flex items-center justify-between mb-6">
                                    <div>
                                        <h3 className="text-xl font-bold">Match Score</h3>
                                        <p className="text-sm text-muted-foreground">ATS compatibility rating</p>
                                    </div>
                                    <div className="text-3xl font-bold text-green-500">{analysis.score}%</div>
                                </div>
                                <Progress value={analysis.score} className="h-3 mb-2" />
                                <p className="text-xs text-muted-foreground flex items-center gap-1 mt-3">
                                    <TrendingUp className="h-3 w-3 text-green-500" />
                                    You are in the top 15% of candidates for this role.
                                </p>
                            </div>

                            {/* Missing Keywords */}
                            <div className="glass-card p-6">
                                <div className="flex items-center gap-2 mb-4 text-orange-500">
                                    <AlertCircle className="h-5 w-5" />
                                    <h3 className="font-semibold font-display">Missing Keywords</h3>
                                </div>
                                <div className="flex flex-wrap gap-2">
                                    {analysis.missingKeywords.map((kw: string) => (
                                        <span key={kw} className="px-3 py-1 bg-orange-500/10 text-orange-500 border border-orange-500/20 rounded-full text-xs font-medium">
                                            + {kw}
                                        </span>
                                    ))}
                                </div>
                            </div>

                            {/* Strengths & Weaknesses */}
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                <div className="glass-card p-4 border-t-2 border-emerald-500">
                                    <div className="flex items-center gap-2 mb-3 text-emerald-500">
                                        <CheckCircle2 className="h-4 w-4" />
                                        <span className="text-xs font-bold uppercase">Strengths</span>
                                    </div>
                                    <div className="space-y-2">
                                        {analysis.strengths.map((s: string) => (
                                            <div key={s} className="text-xs text-foreground flex items-center gap-2">
                                                <div className="h-1.5 w-1.5 rounded-full bg-emerald-500" /> {s}
                                            </div>
                                        ))}
                                    </div>
                                </div>
                                <div className="glass-card p-4 border-t-2 border-rose-500">
                                    <div className="flex items-center gap-2 mb-3 text-rose-500">
                                        <XCircle className="h-4 w-4" />
                                        <span className="text-xs font-bold uppercase">Skill Gap</span>
                                    </div>
                                    <p className="text-xs text-muted-foreground leading-relaxed">
                                        {analysis.skillGap}
                                    </p>
                                </div>
                            </div>

                            {/* Tailored Advice */}
                            <div className="glass-card p-5 bg-primary/5 border border-primary/20">
                                <div className="flex items-center gap-2 mb-3 text-primary">
                                    <Sparkles className="h-5 w-5" />
                                    <h3 className="font-semibold text-sm">Actionable Advice</h3>
                                </div>
                                <p className="text-sm text-foreground leading-relaxed">
                                    {analysis.recommendation}
                                </p>
                                <Button variant="outline" size="sm" className="mt-4 w-full border-primary/20 text-primary hover:bg-primary/10">
                                    Generate Tailored Resume
                                </Button>
                            </div>
                        </motion.div>
                    )}
                </div>
            </div>
        </DashboardLayout>
    );
};

export default JobMatcher;
