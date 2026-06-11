/**
 * @license
 * SPDX-License-Identifier: Apache-2.5
 */

import React from "react";
import { modelComparisons, featureImportances } from "../utils/predict";
import { Cpu, ShieldCheck, HelpCircle, ArrowUpRight, Zap, RefreshCw, BarChart2 } from "lucide-react";

interface InsightsSectionProps {
  themeMode?: "classic" | "cosmic";
}

export default function InsightsSection({ themeMode = "cosmic" }: InsightsSectionProps) {
  const isCosmic = themeMode === "cosmic";
  const bestModel = modelComparisons.find((m) => m.name.includes("XGBoost")) || modelComparisons[3];

  return (
    <div className={`flex-1 overflow-y-auto transition-colors duration-700 ${
      isCosmic ? "bg-transparent text-[#efede8]" : "bg-[#fdfbf7] text-[#1a1a1a]"
    } p-6 md:p-12 font-serif`}>
      <div className="max-w-7xl mx-auto space-y-12">
        
        {/* Title Board */}
        <div className={`border-b pb-6 space-y-1 ${isCosmic ? "border-white/10" : "border-black/10"}`}>
          <span className={`font-sans text-[10px] uppercase tracking-[0.25em] font-bold block ${
            isCosmic ? "text-[#c99b63]" : "text-[#8c7355]"
          }`}>
            STATISTICAL RECORDERS — SECTION 4
          </span>
          <h2 className="text-4xl font-bold tracking-tight">
            Model Validation & Core Insights
          </h2>
          <p className={`font-sans text-xs max-w-xl ${isCosmic ? "text-[#e2e0da]/70" : "text-black/60"}`}>
            A comprehensive evaluation of regression models, temporal feature derivations, and relative feature weights trained over the low-energy smart dwelling measurements dataset.
          </p>
        </div>

        {/* 1. SECTOR IMPORTANCE CHRONICLE */}
        <section className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          
          {/* Models validation comparison table */}
          <div className={`col-span-1 lg:col-span-7 border p-6 md:p-8 space-y-6 rounded-sm ${
            isCosmic ? "border-white/10 bg-[#0d0e12]/60 backdrop-blur-sm shadow-xl" : "border-black/10 bg-white"
          }`}>
            <div>
              <h3 className="text-xl font-bold tracking-tight flex items-center gap-2">
                <ShieldCheck className={`w-5 h-5 ${isCosmic ? "text-[#c99b63]" : "text-[#8c7355]"}`} />
                Regression Algorithm Leaderboard
              </h3>
              <p className={`font-sans text-xs leading-relaxed mt-1 ${isCosmic ? "text-white/60" : "text-black/50"}`}>
                Comparative analysis of four distinct supervised machine learning formulations. Accuracy was calculated based on continuous test sets (80-20 train-test split, 19,735 cumulative samples).
              </p>
            </div>

            <div className="overflow-x-auto font-sans">
              <table className="w-full text-left text-xs mb-4">
                <thead>
                  <tr className={`border-b uppercase opacity-40 text-[9px] tracking-widest font-semibold ${
                    isCosmic ? "border-white/10" : "border-black/10"
                  }`}>
                    <th className="py-3">Algorithm</th>
                    <th className="py-3 text-right">MAE</th>
                    <th className="py-3 text-right">RMSE</th>
                    <th className="py-3 text-right">R² Score</th>
                    <th className="py-3 text-right">Status</th>
                  </tr>
                </thead>
                <tbody className={`divide-y ${isCosmic ? "divide-white/5" : "divide-black/5"}`}>
                  {modelComparisons.map((model) => {
                    const isBest = model.name.includes("XGBoost");
                    return (
                      <tr 
                        key={model.name} 
                        className={`transition-colors ${
                          isBest 
                            ? isCosmic 
                              ? "bg-white/[0.03]" 
                              : "bg-black/[0.02]" 
                            : isCosmic 
                              ? "hover:bg-white/[0.01]" 
                              : "hover:bg-black/[0.01]"
                        }`}
                      >
                        <td className="py-4">
                          <div className={`font-serif text-sm font-bold ${isCosmic ? "text-white" : "text-black"}`}>{model.name}</div>
                          <span className="text-[10px] opacity-50 block mt-0.5">{model.type}</span>
                        </td>
                        <td className="py-4 text-right font-mono opacity-80">{model.mae.toFixed(2)} Wh</td>
                        <td className="py-4 text-right font-mono opacity-80">{model.rmse.toFixed(1)} Wh</td>
                        <td className={`py-4 text-right font-mono font-bold ${
                          isBest 
                            ? isCosmic ? "text-[#c99b63]" : "text-[#8c7355]" 
                            : "opacity-80"
                        }`}>
                          {model.r2.toFixed(3)}
                        </td>
                        <td className="py-4 text-right font-semibold">
                          {isBest ? (
                            <span className={`text-[9px] uppercase tracking-widest px-2.5 py-1 ${
                              isCosmic 
                                ? "bg-[#c99b63]/20 text-[#c99b63] border border-[#c99b63]/30" 
                                : "bg-[#8c7355]/20 text-[#8c7355]"
                            }`}>
                              Selected (Best)
                            </span>
                          ) : (
                            <span className="text-[9px] uppercase tracking-widest opacity-35">
                              Baseline
                            </span>
                          )}
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>

            {/* In-depth annotation */}
            <div className={`p-4 border font-sans space-y-2 rounded-sm ${
              isCosmic ? "bg-white/5 border-white/5" : "bg-[#faf7f2] border-black/5"
            }`}>
              <h4 className="text-[11px] uppercase tracking-wider font-bold flex items-center gap-1.5ClassName">
                <Cpu className={`w-3.5 h-3.5 ${isCosmic ? "text-[#c99b63]" : "text-[#8c7355]"}`} />
                Modeling Note: The regularization effect of XGBoost
              </h4>
              <p className={`text-xs leading-relaxed ${isCosmic ? "text-white/70" : "text-black/60"}`}>
                While the Random Forest regressor achieves a robust R² score of 0.584, XGBoost is selected as the production model. Its regulative hyper-parameters (namely L1/L2 weights) suppress transient outdoor weather spikes, which otherwise distort linear-style networks during winter windstorms.
              </p>
            </div>
          </div>

          {/* Feature Weights (Horizontal Column bars) */}
          <div className={`col-span-1 lg:col-span-5 border p-6 md:p-8 space-y-6 rounded-sm ${
            isCosmic ? "border-white/10 bg-[#0d0e12]/60 backdrop-blur-sm shadow-xl" : "border-black/10 bg-white"
          }`}>
            <div>
              <h3 className="text-xl font-bold tracking-tight flex items-center gap-2">
                <BarChart2 className={`w-5 h-5 ${isCosmic ? "text-[#c99b63]" : "text-[#8c7355]"}`} />
                Relative Feature Importances
              </h3>
              <p className={`font-sans text-xs leading-relaxed mt-1 ${isCosmic ? "text-white/60" : "text-black/50"}`}>
                F-scores compiled during XGBoost compilation training. Values represent fractional contributions toward total gain in predictions.
              </p>
            </div>

            <div className="space-y-4 font-sans max-h-[420px] overflow-y-auto pr-1">
              {featureImportances.map((item) => {
                const percent = item.importance * 100;
                
                // Color mapping for aesthetic categorization
                const colorMap = isCosmic ? {
                  Temporal: "bg-[#c99b63] shadow-[0_0_8px_rgba(201,155,99,0.3)]",
                  Lighting: "bg-[#2da4a8] shadow-[0_0_8px_rgba(45,164,168,0.3)]",
                  Thermal: "bg-[#dd4b63] shadow-[0_0_8px_rgba(221,75,99,0.3)]",
                  Humidity: "bg-[#3b82f6] shadow-[0_0_8px_rgba(59,130,246,0.3)]",
                  Weather: "bg-[#8c52ff] shadow-[0_0_8px_rgba(140,82,255,0.3)]"
                } : {
                  Temporal: "bg-[#8c7355]",
                  Lighting: "bg-[#1a1a1a]",
                  Thermal: "bg-[#bca07c]",
                  Humidity: "bg-[#ccd1cb]",
                  Weather: "bg-[#d0c9bd]"
                };
                
                return (
                  <div key={item.feature} className="space-y-1 text-xs">
                    <div className="flex justify-between items-baseline">
                      <span className="font-medium opacity-90">{item.displayName}</span>
                      <span className="font-mono text-[10px] opacity-50 font-bold">
                        {(item.importance * 100).toFixed(1)}% weight
                      </span>
                    </div>
                    {/* Bar visualization */}
                    <div className="h-2 w-full bg-black/5 rounded-none overflow-hidden bg-opacity-20">
                      <div 
                        style={{ width: `${percent * 2.5}%` }} 
                        className={`h-full ${colorMap[item.category] || "bg-[#8c7355]"} transition-all duration-500`}
                      ></div>
                    </div>
                  </div>
                );
              })}
            </div>

            {/* Feature categories legend */}
            <div className={`flex flex-wrap gap-x-4 gap-y-2 pt-4 border-t font-sans text-[10px] opacity-75 ${
              isCosmic ? "border-white/10" : "border-black/5"
            }`}>
              <span className="flex items-center gap-1">
                <span className={`w-2 h-2 ${isCosmic ? "bg-[#c99b63]" : "bg-[#8c7355]"}`}></span>Temporal
              </span>
              <span className="flex items-center gap-1">
                <span className={`w-2 h-2 ${isCosmic ? "bg-[#2da4a8]" : "bg-[#1a1a1a]"}`}></span>Lighting
              </span>
              <span className="flex items-center gap-1">
                <span className={`w-2 h-2 ${isCosmic ? "bg-[#dd4b63]" : "bg-[#bca07c]"}`}></span>Thermal
              </span>
              <span className="flex items-center gap-1">
                <span className={`w-2 h-2 ${isCosmic ? "bg-[#3b82f6]" : "bg-[#ccd1cb]"}`}></span>Humidity
              </span>
              <span className="flex items-center gap-1">
                <span className={`w-2 h-2 ${isCosmic ? "bg-[#8c52ff]" : "bg-[#d0c9bd]"}`}></span>Weather
              </span>
            </div>
          </div>

        </section>

        {/* 2. THE ENGINEERING DIGEST */}
        <section className={`border p-8 md:p-12 space-y-6 rounded-sm transition-all duration-500 ${
          isCosmic ? "border-white/10 bg-[#0d0e12]/60 backdrop-blur-sm" : "border-black/10 bg-[#faf7f2]"
        }`}>
          <span className={`font-sans text-[10px] uppercase tracking-[0.25em] font-bold block ${
            isCosmic ? "text-[#c99b63]" : "text-[#8c7355]"
          }`}>
            EMPIRICAL DATA CLEANING CHRONOLOGY
          </span>
          
          <h3 className="text-3xl font-bold tracking-tight max-w-2xl font-serif">
            Removing Synthetic Entropy: The Expulsion of rv1 and rv2 Random Variables
          </h3>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 font-serif leading-relaxed text-sm opacity-90">
            <div className="space-y-2 p-1">
              <h4 className="font-sans text-xs uppercase tracking-wider font-bold">
                01 / The Contamination Problem
              </h4>
              <p className="font-light">
                During original dataset indexing, researchers purposefully injected two random uniform noise vectors (<code className="font-mono text-xs bg-black/5 px-1 py-0.5 border border-white/5">rv1</code> and <code className="font-mono text-xs bg-black/5 px-1 py-0.5 border border-white/5">rv2</code>) with zero thermodynamic properties. During linear regressions, these metrics introduces baseline confusion.
              </p>
            </div>

            <div className="space-y-2 p-1">
              <h4 className="font-sans text-xs uppercase tracking-wider font-bold">
                02 / Temporal Extraction
              </h4>
              <p className="font-light">
                Additionally, raw strings represent 'date' values. Dropping standard date columns while extracting localized <code className="font-mono text-xs bg-black/5 px-1 py-0.5 border border-white/5">hour</code>, <code className="font-mono text-xs bg-black/5 px-1 py-0.5 border border-white/5">day</code>, <code className="font-mono text-xs bg-black/5 px-1 py-0.5 border border-white/5">month</code>, and <code className="font-mono text-xs bg-black/5 px-1 py-0.5 border border-white/5">weekday</code> indices matches temporal home occupation curves perfectly.
              </p>
            </div>

            <div className="space-y-2 p-1">
              <h4 className="font-sans text-xs uppercase tracking-wider font-bold">
                03 / Quantifiable Outcomes
              </h4>
              <p className="font-light max-w-sm">
                Excluding the artificial vectors while supplying scaled temporal matrices increased test R² performance from <strong>0.174</strong> to <strong>0.643</strong>, indicating structured operational behavior modeled gracefully.
              </p>
            </div>
          </div>
        </section>

      </div>
    </div>
  );
}
