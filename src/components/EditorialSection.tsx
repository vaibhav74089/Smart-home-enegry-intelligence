/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from "react";
import { BookOpen, HelpCircle, ArrowRight, TrendingUp, Cpu, Server } from "lucide-react";

interface EditorialSectionProps {
  onStartPredictor: () => void;
  onStartAnalytics: () => void;
  themeMode?: "classic" | "cosmic";
}

export default function EditorialSection({ 
  onStartPredictor, 
  onStartAnalytics, 
  themeMode = "cosmic" 
}: EditorialSectionProps) {
  const isCosmic = themeMode === "cosmic";

  return (
    <div className={`flex flex-col lg:flex-row flex-1 overflow-y-auto lg:overflow-hidden transition-all duration-700 ${
      isCosmic 
        ? "bg-transparent text-[#efede8]" 
        : "bg-[#fdfbf7] text-[#1a1a1a]"
    }`}>
      {/* LEFT COLUMN: Large Display Broadsheet Feature */}
      <section className={`w-full lg:w-[60%] flex flex-col p-8 md:p-14 lg:p-16 justify-between border-b lg:border-b-0 min-h-[500px] lg:min-h-0 transition-colors duration-700 ${
        isCosmic 
          ? "border-r border-white/10 bg-[#08090a]/40 backdrop-blur-sm" 
          : "border-r border-black/10 bg-[#fdfbf7]"
      }`}>
        <div className="space-y-8 z-10 relative">
          <span className={`font-sans text-[11px] uppercase tracking-[0.2em] font-bold block ${
            isCosmic ? "text-[#c99b63]" : "text-[#8c7355]"
          }`}>
            Long-Form Scientific Feature
          </span>
          
          <h2 className="font-serif text-5xl md:text-7xl lg:text-8xl leading-[0.85] tracking-tighter mb-4">
            PASSIVE<br />
            <span className={`italic text-4xl md:text-6xl lg:text-7xl ml-4 md:ml-8 font-light ${
              isCosmic ? "text-[#c99b63] font-medium" : "text-[#8c7355]"
            }`}>
              Thermodynamics
            </span>
          </h2>
          
          <p className={`max-w-xl text-lg md:text-xl leading-relaxed font-serif font-light mt-8 ${
            isCosmic ? "text-[#e2e0da]/90" : "text-black/85"
          }`}>
            An empirical investigation into silent kitchen grids, latent relative room humidities, and the external meteorological vectors governing residential power consumption. Compiled from 19,735 recordings of a low-energy smart dwelling over five winter months.
          </p>

          {/* Clean metadata badge row with glows in dark mode */}
          <div className={`grid grid-cols-2 md:grid-cols-3 gap-6 pt-6 border-t font-sans ${
            isCosmic ? "border-white/10" : "border-black/5"
          }`}>
            <div>
              <span className={`text-[10px] uppercase tracking-wider block ${
                isCosmic ? "text-white/40" : "text-black/40"
              }`}>Dataset</span>
              <span className={`text-xs font-semibold ${isCosmic ? "text-[#2da4a8]" : "text-black/80"}`}>KAG Energydata</span>
            </div>
            <div>
              <span className={`text-[10px] uppercase tracking-wider block ${
                isCosmic ? "text-white/40" : "text-black/40"
              }`}>Observations</span>
              <span className={`text-xs font-semibold ${isCosmic ? "text-[#c99b63]" : "text-[#8c7355]"}`}>19,735 Samples</span>
            </div>
            <div>
              <span className={`text-[10px] uppercase tracking-wider block ${
                isCosmic ? "text-white/40" : "text-black/40"
              }`}>Attributes</span>
              <span className="text-xs font-semibold">29 Architectural Metrics</span>
            </div>
          </div>
        </div>

        {/* Action Button */}
        <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-6 mt-12 lg:mt-6 z-10 relative">
          <button
            id="start-predictor-btn"
            onClick={onStartPredictor}
            className={`group px-8 py-4 font-sans text-xs uppercase tracking-[0.25em] font-semibold flex items-center justify-center gap-2 transition-all duration-500 rounded-sm cursor-pointer ${
              isCosmic 
                ? "bg-[#c99b63] hover:bg-white text-black hover:shadow-[0_0_24px_rgba(201,155,99,0.4)]" 
                : "bg-[#1a1a1a] text-[#fdfbf7] hover:bg-[#8c7355]"
            }`}
          >
            Start Prediction Experience
            <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
          </button>
          
          <div className="hidden sm:flex items-center gap-4">
            <div className={`h-[1px] w-12 md:w-20 ${isCosmic ? "bg-white/15" : "bg-black/20"}`}></div>
            <span className="font-sans text-[9px] uppercase tracking-[0.3em] opacity-40">
              Est. Reading time: 6 mins
            </span>
          </div>
        </div>
      </section>

      {/* RIGHT COLUMN: Anthology Lists & Highlight Card */}
      <section className={`flex-1 flex flex-col justify-between overflow-y-auto lg:overflow-hidden transition-colors duration-700 ${
        isCosmic ? "bg-[#0c0d10]/60 backdrop-blur-sm" : "bg-[#faf7f2]"
      }`}>
        
        {/* Upper list - beautiful hover panels in dark mode */}
        <div className={`p-8 md:p-12 overflow-y-auto max-h-[60%] border-b ${
          isCosmic ? "border-white/10" : "border-black/10"
        }`}>
          <h3 className="font-sans text-[10px] uppercase tracking-[0.2em] mb-8 opacity-40 font-bold">
            CURRENT ANTHOLOGY: MODEL STAGES
          </h3>
          
          <ul className="space-y-6 font-serif">
            <li 
              className={`group cursor-pointer border-b pb-4 last:border-0 last:pb-0 transition-transform hover:translate-x-1 duration-300 ${
                isCosmic ? "border-white/5" : "border-black/5"
              }`}
              onClick={onStartAnalytics}
            >
              <div className="flex items-start gap-4">
                <span className={`font-sans text-[10px] font-bold opacity-60 group-hover:opacity-100 transition-opacity mt-1 ${
                  isCosmic ? "text-[#c99b63]" : "text-[#8c7355]"
                }`}>
                  01
                </span>
                <div>
                  <h4 className={`text-lg leading-tight tracking-tight group-hover:text-[#c99b63] transition-colors font-medium ${
                    isCosmic ? "text-white" : "text-black"
                  }`}>
                    The Chrono Modulation: Parsing Passive Temporal Drivers
                  </h4>
                  <p className={`font-sans text-xs font-normal mt-1 leading-relaxed ${
                    isCosmic ? "text-white/60" : "text-black/60"
                  }`}>
                    How engineering 'hour of day' and 'weekday' indexes exposed peak consumer behaviors, elevating predictive baseline performance.
                  </p>
                </div>
              </div>
            </li>

            <li 
              className={`group cursor-pointer border-b pb-4 last:border-0 last:pb-0 transition-transform hover:translate-x-1 duration-300 ${
                isCosmic ? "border-white/5" : "border-black/5"
              }`}
              onClick={onStartAnalytics}
            >
              <div className="flex items-start gap-4">
                <span className={`font-sans text-[10px] font-bold opacity-60 group-hover:opacity-100 transition-opacity mt-1 ${
                  isCosmic ? "text-[#c99b63]" : "text-[#8c7355]"
                }`}>
                  02
                </span>
                <div>
                  <h4 className={`text-lg leading-tight tracking-tight group-hover:text-[#c99b63] transition-colors font-medium ${
                    isCosmic ? "text-white" : "text-black"
                  }`}>
                    The Noise Exclusion: Expelling rv1 & rv2
                  </h4>
                  <p className={`font-sans text-xs font-normal mt-1 leading-relaxed ${
                    isCosmic ? "text-white/60" : "text-black/60"
                  }`}>
                    Exposing random noise vectors introduced during research. Removing artificial variances yielded a clean, highly reliable signal.
                  </p>
                </div>
              </div>
            </li>

            <li 
              className="group cursor-pointer pb-2 transition-transform hover:translate-x-1 duration-300"
              onClick={onStartPredictor}
            >
              <div className="flex items-start gap-4">
                <span className={`font-sans text-[10px] font-bold opacity-60 group-hover:opacity-100 transition-opacity mt-1 ${
                  isCosmic ? "text-[#c99b63]" : "text-[#8c7355]"
                }`}>
                  03
                </span>
                <div>
                  <h4 className={`text-lg leading-tight tracking-tight group-hover:text-[#c99b63] transition-colors font-medium ${
                    isCosmic ? "text-white" : "text-black"
                  }`}>
                    Integrating The What-If Simulator Desk
                  </h4>
                  <p className={`font-sans text-xs font-normal mt-1 leading-relaxed ${
                    isCosmic ? "text-white/60" : "text-black/60"
                  }`}>
                    A decision-support tool empowering direct tuning of thermodynamic settings to view carbon footprint mitigations in real time.
                  </p>
                </div>
              </div>
            </li>
          </ul>
        </div>

        {/* Lower Highlight Block (High Contrast dark with golden glows and gradient overlays) */}
        <div className={`p-8 md:p-12 flex flex-col justify-between flex-1 min-h-[250px] lg:min-h-0 relative overflow-hidden transition-all duration-700 ${
          isCosmic 
            ? "bg-gradient-to-br from-[#101216] via-[#161a22] to-[#0a151b] text-white border-t border-white/5" 
            : "bg-[#1a1a1a] text-[#fdfbf7]"
        }`}>
          {isCosmic && (
            <div className="absolute right-0 bottom-0 w-44 h-44 bg-[#c99b63]/5 rounded-full blur-3xl pointer-events-none" />
          )}

          <div className="space-y-4 z-10">
            <div className="flex items-center gap-2">
              <Cpu className={`w-4 h-4 ${isCosmic ? "text-[#c99b63]" : "text-[#8c7355]"}`} />
              <h3 className="font-sans text-[9px] uppercase tracking-[0.25em] opacity-50 font-bold">
                ACTIVE PIPELINE CONFIGURATION
              </h3>
            </div>
            
            <div className="space-y-1">
              <span className={`text-3xl font-serif font-light block tracking-tight ${
                isCosmic ? "text-[#c99b63]" : "text-white"
              }`}>
                XGBoost Regressor
              </span>
              <p className={`font-mono text-[10px] uppercase tracking-widest font-semibold flex items-center gap-1.5 ${
                isCosmic ? "text-[#2da4a8]" : "text-[#8c7355]"
              }`}>
                <span className={`inline-block w-1.5 h-1.5 rounded-full animate-pulse ${
                  isCosmic ? "bg-[#2da4a8]" : "bg-[#8c7355]"
                }`}></span>
                R² SCORE: 0.643 — BIAS CORRECTED
              </p>
            </div>
            
            <p className={`font-sans text-xs opacity-75 font-light leading-relaxed max-w-md ${
              isCosmic ? "text-white/80" : "text-white/75"
            }`}>
              The final pipeline includes standard scaling, date conversion to temporal indices, and multi-stage decision boosting. Random variables are suppressed.
            </p>
          </div>

          <button
            id="launch-research-btn"
            onClick={onStartPredictor}
            className={`w-full py-4 font-sans text-[10px] uppercase tracking-[0.3em] font-semibold transition-all duration-500 mt-8 cursor-pointer rounded-sm ${
              isCosmic
                ? "border border-[#c99b63]/40 text-[#c99b63] hover:border-[#c99b63] hover:bg-[#c99b63] hover:text-black hover:shadow-[0_0_15px_rgba(201,155,99,0.3)]"
                : "border border-white/20 hover:border-white/60 text-[#fdfbf7] hover:bg-[#fdfbf7] hover:text-[#1a1a1a]"
            }`}
          >
            Launch Research Sandbox
          </button>
        </div>
      </section>
    </div>
  );
}
