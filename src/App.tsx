import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Index from "./pages/Index";
import NotFound from "./pages/NotFound";
import Pricing from "./pages/Pricing";
import Login from "./pages/Login";
import Signup from "./pages/Signup";
import Dashboard from "./pages/Dashboard";
import Analytics from "./pages/Analytics";
import ArticleGenerator from "./pages/tools/ArticleGenerator";
import ImageGenerator from "./pages/tools/ImageGenerator";
import ResumeAnalyzer from "./pages/tools/ResumeAnalyzer";
import ContentRepurposer from "./pages/tools/ContentRepurposer";
import BrandBuilder from "./pages/tools/BrandBuilder";
import JobMatcher from "./pages/tools/JobMatcher";
import PromptOptimizer from "./pages/tools/PromptOptimizer";
import BusinessToolkit from "./pages/tools/BusinessToolkit";

const queryClient = new QueryClient();

const App = () => (
  <QueryClientProvider client={queryClient}>
    <TooltipProvider>
      <Toaster />
      <Sonner />
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<Index />} />
          <Route path="/pricing" element={<Pricing />} />
          <Route path="/login" element={<Login />} />
          <Route path="/signup" element={<Signup />} />
          <Route path="/dashboard" element={<Dashboard />} />
          <Route path="/dashboard/analytics" element={<Analytics />} />
          <Route path="/dashboard/article-generator" element={<ArticleGenerator />} />
          <Route path="/dashboard/image-generator" element={<ImageGenerator />} />
          <Route path="/dashboard/resume-analyzer" element={<ResumeAnalyzer />} />
          <Route path="/dashboard/content-repurposer" element={<ContentRepurposer />} />
          <Route path="/dashboard/brand-builder" element={<BrandBuilder />} />
          <Route path="/dashboard/job-matcher" element={<JobMatcher />} />
          <Route path="/dashboard/prompt-optimizer" element={<PromptOptimizer />} />
          <Route path="/dashboard/business-toolkit" element={<BusinessToolkit />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </BrowserRouter>
    </TooltipProvider>
  </QueryClientProvider>
);

export default App;
