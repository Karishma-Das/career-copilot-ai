import { useState, useEffect } from "react";
import { Loader2, Sparkles, BrainCircuit, Rocket, Target, Shield } from "lucide-react";
import { motion } from "motion/react";

interface LoadingBlueprintProps {
  educationLevel: string;
  targetRole: string;
  targetCompanyType: string;
}

const STEPS = [
  { text: "Ingesting candidate profile and metrics...", icon: BrainCircuit },
  { text: "Benchmarking current skills against industry requirements...", icon: Target },
  { text: "Synthesizing customized Month-by-Month learning roadmap...", icon: Sparkles },
  { text: "Generating custom portfolio project specifications...", icon: Rocket },
  { text: "Curating tailored coding prep and mock interview plans...", icon: Shield },
  { text: "Structuring weekly goals and 30-60-90 Day commitments...", icon: Sparkles },
];

export default function LoadingBlueprint({ educationLevel, targetRole, targetCompanyType }: LoadingBlueprintProps) {
  const [currentStepIndex, setCurrentStepIndex] = useState(0);
  const [progress, setProgress] = useState(5);

  useEffect(() => {
    // Increment progress counter realistically
    const progressInterval = setInterval(() => {
      setProgress((prev) => {
        if (prev >= 95) return 95;
        // Slow down as we reach the end
        const increment = prev > 70 ? 2 : 4;
        return prev + increment;
      });
    }, 450);

    // Stagger step information
    const stepsInterval = setInterval(() => {
      setCurrentStepIndex((prev) => {
        if (prev < STEPS.length - 1) {
          return prev + 1;
        }
        return prev;
      });
    }, 4000);

    return () => {
      clearInterval(progressInterval);
      clearInterval(stepsInterval);
    };
  }, []);

  const ActiveIcon = STEPS[currentStepIndex].icon;

  return (
    <div id="loading-blueprint" className="flex flex-col items-center justify-center py-20 px-4 text-center max-w-lg mx-auto">
      <motion.div
        initial={{ scale: 0.9, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ duration: 0.5 }}
        className="relative mb-8"
      >
        <div className="absolute inset-0 bg-blue-500/10 rounded-full blur-xl animate-pulse" />
        <div className="relative p-6 bg-white dark:bg-slate-900 rounded-2xl border border-blue-100 dark:border-slate-800 shadow-xl flex items-center justify-center">
          <Loader2 className="w-12 h-12 text-blue-600 dark:text-blue-400 animate-spin" />
        </div>
      </motion.div>

      <h3 className="text-xl font-display font-semibold text-slate-800 dark:text-white mb-2">
        Building Your Blueprint
      </h3>
      <p className="text-sm text-slate-500 dark:text-slate-400 mb-6">
        Designing optimal pathways for <span className="text-blue-600 dark:text-blue-400 font-medium">{targetRole}</span> at <span className="font-medium text-indigo-600 dark:text-indigo-400">{targetCompanyType}</span>
      </p>

      {/* Progress Bar Container */}
      <div className="w-full h-2.5 bg-slate-100 dark:bg-slate-800 rounded-full overflow-hidden mb-6 relative">
        <motion.div
          className="h-full bg-gradient-to-r from-blue-500 to-indigo-600 rounded-full"
          animate={{ width: `${progress}%` }}
          transition={{ ease: "easeInOut", duration: 0.3 }}
        />
      </div>

      {/* Progress Percentage */}
      <span className="font-mono text-xs text-blue-600 dark:text-blue-400 font-semibold mb-6">
        {progress}% Completed
      </span>

      {/* Steps List */}
      <div className="w-full bg-slate-50 dark:bg-slate-900/60 rounded-xl p-4 border border-slate-100 dark:border-slate-800 text-left">
        <div className="flex items-center gap-3 text-slate-700 dark:text-slate-300">
          <ActiveIcon className="w-5 h-5 text-indigo-500 dark:text-indigo-400 shrink-0 animate-bounce" />
          <p className="text-xs md:text-sm font-medium transition-all duration-300">
            {STEPS[currentStepIndex].text}
          </p>
        </div>
        
        {/* Sub-steps checklist indicators */}
        <div className="grid grid-cols-6 gap-1.5 mt-4">
          {STEPS.map((_, idx) => (
            <div
              key={idx}
              className={`h-1 rounded-full transition-all duration-500 ${
                idx < currentStepIndex
                  ? "bg-emerald-500"
                  : idx === currentStepIndex
                  ? "bg-blue-500 animate-pulse"
                  : "bg-slate-200 dark:bg-slate-800"
              }`}
            />
          ))}
        </div>
      </div>
      
      <p className="text-xs text-slate-400 dark:text-slate-500 mt-4 italic">
        This usually takes around 8-15 seconds to formulate advanced enterprise blueprints.
      </p>
    </div>
  );
}
