import React, { useState } from "react";
import { Scale, ArrowRight, Award, Trophy, Compass, GitCommit, Check, ArrowUpRight } from "lucide-react";

interface ComparePanelProps {
  currentBlueprint: any;
  historyList: any[];
  theme: "dark" | "light";
}

export default function ComparePanel({ currentBlueprint, historyList, theme }: ComparePanelProps) {
  const [selectedHistId, setSelectedHistId] = useState("");

  const selectedHistBlueprint = historyList.find((b) => b.id === selectedHistId);

  // Filter out current active blueprint from select triggers
  const otherHistories = historyList.filter((b) => b.id !== currentBlueprint?.id);

  return (
    <div id="compare-panel" className="space-y-6">
      <div className={`p-6 rounded-3xl border ${
        theme === "dark" ? "bg-slate-900/40 border-slate-800" : "bg-white border-slate-100 shadow-sm"
      }`}>
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 justify-between leading-tight mb-5 pb-3 border-b border-slate-200 dark:border-slate-800/60">
          <div className="flex items-center gap-3">
            <div className="p-2.5 bg-indigo-500/10 text-indigo-500 rounded-xl">
              <Scale className="w-5.5 h-5.5" />
            </div>
            <div>
              <span className="text-[10px] uppercase font-bold text-slate-400 dark:text-slate-500 tracking-wider font-mono">
                Comparative Hub
              </span>
              <h3 className="text-sm font-bold text-slate-900 dark:text-white">
                Compare Progress and Audits Side-by-Side
              </h3>
            </div>
          </div>
          
          <div className="flex items-center gap-2">
            <label className="text-xs font-semibold text-slate-500 dark:text-slate-400 font-mono">Select Previous Blueprint:</label>
            <select
              value={selectedHistId}
              onChange={(e) => setSelectedHistId(e.target.value)}
              className={`px-3 py-1.5 rounded-xl text-xs font-semibold focus:outline-none ${
                theme === "dark" ? "bg-slate-800 border-slate-700 text-slate-200" : "bg-slate-50 border-slate-200 text-slate-700"
              }`}
            >
              <option value="">-- Choose Historical Blueprint --</option>
              {otherHistories.map((h, i) => (
                <option key={h.id || i} value={h.id}>
                  {h.role} ({new Date(h.createdAt || Date.now()).toLocaleDateString([], { month: "short", day: "numeric" })})
                </option>
              ))}
            </select>
          </div>
        </div>

        {!selectedHistBlueprint ? (
          <div className="py-16 text-center max-w-sm mx-auto space-y-3">
            <Trophy className="w-10 h-10 text-slate-400 dark:text-slate-600 mx-auto" />
            <h4 className="text-sm font-bold text-slate-900 dark:text-slate-100">Compare History Logs</h4>
            <p className="text-xs text-slate-500 dark:text-slate-400 leading-normal">
              Generate additional blueprints or select an older, saved career planning snapshot from the selector to measure target achievements, score deltas, and progress details.
            </p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-stretch pt-2">
            
            {/* COLUMN 1: PAST BLUEPRINT */}
            <div className="p-5 rounded-2xl border border-slate-200 dark:border-slate-800/80 bg-slate-50/50 dark:bg-slate-950/20 relative">
              <span className="absolute top-4 right-4 text-[10px] font-bold text-slate-400 dark:text-slate-500 font-mono">PREVIOUS STAGE</span>
              
              <div className="mb-4">
                <span className="text-[9px] uppercase font-semibold text-indigo-500 font-mono">
                  Created {new Date(selectedHistBlueprint.createdAt).toLocaleDateString()}
                </span>
                <h4 className="text-base font-bold text-slate-950 dark:text-white mt-0.5">
                  {selectedHistBlueprint.role}
                </h4>
                <p className="text-xs text-slate-400 dark:text-slate-500">
                  Target: {selectedHistBlueprint.educationLevel} &bull; Hours/wk: {selectedHistBlueprint.availableHoursPerWeek}
                </p>
              </div>

              {/* Score bar */}
              <div className="bg-slate-100 dark:bg-slate-900 p-4 rounded-xl mb-4 text-center">
                <div className="text-2xl font-black text-slate-600 dark:text-slate-400 mb-1">
                  {selectedHistBlueprint.readinessScore}%
                </div>
                <div className="text-[10px] uppercase font-bold tracking-wider text-slate-400 dark:text-slate-500 font-mono">
                  Initial Readiness Rating
                </div>
              </div>

              {/* Skills Delta checklist */}
              <div className="space-y-4">
                <div>
                  <h5 className="text-[11px] font-bold uppercase text-slate-400 dark:text-slate-500 mb-2 font-mono">Known Skills at the Time:</h5>
                  <div className="flex flex-wrap gap-1">
                    {selectedHistBlueprint.existingSkills.map((s: string, idx: number) => (
                      <span key={idx} className="text-[10px] px-2.5 py-0.5 rounded-md bg-slate-150 dark:bg-slate-900 border border-slate-200 dark:border-slate-800 text-slate-500 dark:text-slate-400 font-semibold select-none">
                        {s}
                      </span>
                    ))}
                  </div>
                </div>

                <div>
                  <h5 className="text-[11px] font-bold uppercase text-slate-400 dark:text-slate-500 mb-2 font-mono">Missing Gaps Identified:</h5>
                  <div className="flex flex-wrap gap-1">
                    {selectedHistBlueprint.missingSkills.map((s: string, idx: number) => (
                      <span key={idx} className="text-[10px] px-2.5 py-0.5 rounded-md bg-red-500/5 text-red-500/80 border border-red-500/10 font-medium">
                        {s}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </div>

            {/* COLUMN 2: ACTIVE CURRENT BLUEPRINT */}
            <div className="p-5 rounded-2xl border border-indigo-500/30 bg-indigo-505/5 dark:bg-indigo-950/5 relative bg-gradient-to-tr from-indigo-500/5 to-purple-500/5">
              <span className="absolute top-4 right-4 text-[10px] font-bold text-indigo-500 font-mono">CURRENT WORKSPACE</span>
              
              <div className="mb-4">
                <span className="text-[9px] uppercase font-semibold text-indigo-500 font-mono">
                  Active Strategy
                </span>
                <h4 className="text-base font-bold text-slate-950 dark:text-white mt-0.5">
                  {currentBlueprint.role}
                </h4>
                <p className="text-xs text-slate-400 dark:text-slate-500">
                  Target: {currentBlueprint.educationLevel} &bull; Hours/wk: {currentBlueprint.availableHoursPerWeek}
                </p>
              </div>

              {/* Score gap analysis comparing current vs past */}
              <div className="bg-indigo-500/10 dark:bg-indigo-950/30 border border-indigo-500/20 p-4 rounded-xl mb-4 flex items-center justify-between text-center">
                <div className="flex-1">
                  <div className="text-2xl font-black text-indigo-600 dark:text-indigo-400 mb-1">
                    {currentBlueprint.readinessScore}%
                  </div>
                  <div className="text-[9px] uppercase font-bold tracking-wider text-slate-400 dark:text-slate-500 font-mono">
                    Current Base Score
                  </div>
                </div>

                <div className="flex items-center text-slate-400">
                  <ArrowRight className="w-5 h-5 mx-2" />
                </div>

                <div className="flex-1 bg-emerald-500/10 dark:bg-emerald-950/20 rounded-xl p-1 relative border border-emerald-500/20">
                  <div className="text-2xl font-black text-emerald-500 mb-1">
                    {currentBlueprint.readinessScore - selectedHistBlueprint.readinessScore >= 0 ? "+" : ""}
                    {currentBlueprint.readinessScore - selectedHistBlueprint.readinessScore}
                  </div>
                  <div className="text-[9px] uppercase font-bold tracking-wider text-slate-400 dark:text-emerald-500 font-mono">
                    Audit Improvement
                  </div>
                </div>
              </div>

              {/* Target capabilities matched comparison section */}
              <div className="space-y-4">
                <div>
                  <h5 className="text-[11px] font-bold uppercase text-indigo-550 dark:text-indigo-400 mb-2 font-mono">New Skills Learned or Matched:</h5>
                  <div className="flex flex-wrap gap-1">
                    {currentBlueprint.existingSkills.map((s: string, idx: number) => {
                      const previouslyExisted = selectedHistBlueprint.existingSkills.includes(s);
                      return (
                        <span
                          key={idx}
                          className={`text-[10px] px-2.5 py-0.5 rounded-md font-semibold flex items-center gap-1 border ${
                            !previouslyExisted
                              ? "bg-emerald-500/10 text-emerald-500 border-emerald-500/20"
                              : "bg-indigo-500/5 text-indigo-500 border-indigo-500/10"
                          }`}
                        >
                          {s} {!previouslyExisted && <Award className="w-3 h-3 text-emerald-500" />}
                        </span>
                      );
                    })}
                  </div>
                </div>

                <div>
                  <h5 className="text-[11px] font-bold uppercase text-slate-450 dark:text-slate-450 mb-2 font-mono">Current Missing Goals:</h5>
                  <div className="flex flex-wrap gap-1">
                    {currentBlueprint.missingSkills.map((s: string, idx: number) => {
                      const previouslyMissing = selectedHistBlueprint.missingSkills.includes(s);
                      return (
                        <span
                          key={idx}
                          className={`text-[10px] px-2.5 py-0.5 rounded-md font-medium border ${
                            !previouslyMissing
                              ? "bg-amber-500/5 text-amber-500 border-amber-500/10"
                              : "bg-slate-100 dark:bg-slate-900 border-slate-200 dark:border-slate-800 text-slate-400 dark:text-slate-500"
                          }`}
                        >
                          {s} {!previouslyMissing && <ArrowUpRight className="w-3 h-3 text-amber-500" />}
                        </span>
                      );
                    })}
                  </div>
                </div>
              </div>

            </div>

          </div>
        )}
      </div>
    </div>
  );
}
