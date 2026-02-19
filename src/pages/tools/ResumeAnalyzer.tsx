import { DashboardLayout } from "@/components/dashboard/DashboardLayout";
import { Button } from "@/components/ui/button";
import { motion } from "framer-motion";
import { useState } from "react";
import { 
  FileSearch, 
  Upload, 
  RefreshCw,
  CheckCircle2,
  XCircle,
  AlertCircle,
  Download,
  FileText
} from "lucide-react";
import { cn } from "@/lib/utils";

const mockAnalysis = {
  atsScore: 78,
  sections: {
    format: { score: 85, label: "Format & Layout", status: "good" },
    keywords: { score: 65, label: "Keywords", status: "warning" },
    experience: { score: 90, label: "Experience", status: "good" },
    education: { score: 80, label: "Education", status: "good" },
    skills: { score: 70, label: "Skills Match", status: "warning" },
  },
  suggestions: [
    { type: "improve", text: "Add more industry-specific keywords like 'agile', 'scrum', 'CI/CD'" },
    { type: "improve", text: "Include quantifiable achievements with numbers and percentages" },
    { type: "good", text: "Clear and professional formatting" },
    { type: "good", text: "Strong action verbs used throughout" },
    { type: "warning", text: "Consider adding a professional summary section" },
  ],
  missingKeywords: ["agile", "scrum", "kubernetes", "AWS", "microservices"],
};

const ResumeAnalyzer = () => {
  const [file, setFile] = useState<File | null>(null);
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [analysis, setAnalysis] = useState<typeof mockAnalysis | null>(null);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      setFile(e.target.files[0]);
      setAnalysis(null);
    }
  };

  const handleAnalyze = async () => {
    setIsAnalyzing(true);
    // Simulate analysis
    await new Promise(resolve => setTimeout(resolve, 2500));
    setAnalysis(mockAnalysis);
    setIsAnalyzing(false);
  };

  const getScoreColor = (score: number) => {
    if (score >= 80) return "text-green-500";
    if (score >= 60) return "text-yellow-500";
    return "text-red-500";
  };

  const getStatusIcon = (status: string) => {
    switch (status) {
      case "good": return <CheckCircle2 className="h-4 w-4 text-green-500" />;
      case "warning": return <AlertCircle className="h-4 w-4 text-yellow-500" />;
      default: return <XCircle className="h-4 w-4 text-red-500" />;
    }
  };

  return (
    <DashboardLayout 
      title="Resume Analyzer" 
      description="Get ATS score and improvement suggestions"
    >
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Upload Section */}
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          className="glass-card p-6"
        >
          <div className="flex items-center gap-3 mb-6">
            <div className="p-2 rounded-lg bg-gradient-to-br from-green-500 to-emerald-500">
              <FileSearch className="h-5 w-5 text-white" />
            </div>
            <div>
              <h2 className="font-display text-lg font-semibold text-foreground">Upload Resume</h2>
              <p className="text-sm text-muted-foreground">Supports PDF and DOCX files</p>
            </div>
          </div>

          <div className="space-y-5">
            {/* File Upload */}
            <div
              className={cn(
                "border-2 border-dashed rounded-xl p-8 text-center transition-colors cursor-pointer",
                file ? "border-primary bg-primary/5" : "border-border hover:border-primary/50"
              )}
              onClick={() => document.getElementById("resume-upload")?.click()}
            >
              <input
                type="file"
                id="resume-upload"
                accept=".pdf,.docx"
                onChange={handleFileChange}
                className="hidden"
              />
              {file ? (
                <div className="flex items-center justify-center gap-3">
                  <FileText className="h-8 w-8 text-primary" />
                  <div className="text-left">
                    <p className="text-sm font-medium text-foreground">{file.name}</p>
                    <p className="text-xs text-muted-foreground">
                      {(file.size / 1024).toFixed(1)} KB
                    </p>
                  </div>
                </div>
              ) : (
                <>
                  <Upload className="h-10 w-10 text-muted-foreground mx-auto mb-3" />
                  <p className="text-foreground font-medium mb-1">Drop your resume here</p>
                  <p className="text-sm text-muted-foreground">or click to browse</p>
                </>
              )}
            </div>

            {/* Job Description (Optional) */}
            <div>
              <label className="block text-sm font-medium text-foreground mb-2">
                Job Description (Optional)
              </label>
              <textarea
                placeholder="Paste the job description to get personalized keyword suggestions..."
                rows={4}
                className="input-field resize-none"
              />
            </div>

            {/* Analyze Button */}
            <Button
              variant="gradient"
              size="lg"
              className="w-full"
              onClick={handleAnalyze}
              disabled={isAnalyzing || !file}
            >
              {isAnalyzing ? (
                <>
                  <RefreshCw className="h-4 w-4 animate-spin" />
                  Analyzing...
                </>
              ) : (
                <>
                  <FileSearch className="h-4 w-4" />
                  Analyze Resume (8 credits)
                </>
              )}
            </Button>
          </div>
        </motion.div>

        {/* Analysis Results */}
        <motion.div
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          className="glass-card p-6"
        >
          <div className="flex items-center justify-between mb-6">
            <h2 className="font-display text-lg font-semibold text-foreground">Analysis Results</h2>
            {analysis && (
              <Button variant="ghost" size="sm">
                <Download className="h-4 w-4 mr-2" />
                Download Report
              </Button>
            )}
          </div>

          {analysis ? (
            <div className="space-y-6">
              {/* ATS Score */}
              <div className="text-center p-6 rounded-xl bg-secondary/50 border border-border">
                <p className="text-sm text-muted-foreground mb-2">ATS Score</p>
                <p className={cn("text-5xl font-bold mb-2", getScoreColor(analysis.atsScore))}>
                  {analysis.atsScore}
                </p>
                <p className="text-sm text-muted-foreground">out of 100</p>
              </div>

              {/* Section Scores */}
              <div className="space-y-3">
                {Object.entries(analysis.sections).map(([key, section]) => (
                  <div key={key} className="flex items-center gap-3">
                    {getStatusIcon(section.status)}
                    <span className="text-sm text-foreground flex-1">{section.label}</span>
                    <span className={cn("text-sm font-semibold", getScoreColor(section.score))}>
                      {section.score}%
                    </span>
                  </div>
                ))}
              </div>

              {/* Missing Keywords */}
              <div>
                <p className="text-sm font-medium text-foreground mb-2">Missing Keywords</p>
                <div className="flex flex-wrap gap-2">
                  {analysis.missingKeywords.map((keyword) => (
                    <span
                      key={keyword}
                      className="px-2 py-1 rounded-md bg-destructive/10 text-destructive text-xs"
                    >
                      {keyword}
                    </span>
                  ))}
                </div>
              </div>

              {/* Suggestions */}
              <div className="space-y-2">
                <p className="text-sm font-medium text-foreground mb-2">Suggestions</p>
                {analysis.suggestions.slice(0, 3).map((suggestion, index) => (
                  <div
                    key={index}
                    className={cn(
                      "flex items-start gap-2 p-3 rounded-lg text-sm",
                      suggestion.type === "good" && "bg-green-500/10",
                      suggestion.type === "improve" && "bg-blue-500/10",
                      suggestion.type === "warning" && "bg-yellow-500/10"
                    )}
                  >
                    {suggestion.type === "good" && <CheckCircle2 className="h-4 w-4 text-green-500 mt-0.5" />}
                    {suggestion.type === "improve" && <AlertCircle className="h-4 w-4 text-blue-500 mt-0.5" />}
                    {suggestion.type === "warning" && <AlertCircle className="h-4 w-4 text-yellow-500 mt-0.5" />}
                    <span className="text-muted-foreground">{suggestion.text}</span>
                  </div>
                ))}
              </div>
            </div>
          ) : (
            <div className="min-h-[400px] rounded-lg bg-secondary/50 border border-border flex items-center justify-center text-muted-foreground">
              <div className="text-center">
                <FileSearch className="h-12 w-12 mx-auto mb-3 opacity-50" />
                <p>Upload a resume to see analysis results</p>
              </div>
            </div>
          )}
        </motion.div>
      </div>
    </DashboardLayout>
  );
};

export default ResumeAnalyzer;
