/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from "react";
import JournalHeader from "./components/JournalHeader";
import EditorialSection from "./components/EditorialSection";
import PredictorSection from "./components/PredictorSection";
import AnalyticsSection from "./components/AnalyticsSection";
import InsightsSection from "./components/InsightsSection";

export default function App() {
  const [activeTab, setActiveTab] = useState<string>("editorial");
  const [themeMode, setThemeMode] = useState<"classic" | "cosmic">("cosmic");

  const isCosmic = themeMode === "cosmic";

  return (
    <div className={`min-h-screen flex flex-col justify-between transition-all duration-700 relative overflow-hidden select-none ${
      isCosmic 
        ? "dark-mode-roots bg-[#08090a] text-[#efede8] selection:bg-[#c99b63]/30 selection:text-white" 
        : "bg-[#fdfbf7] text-[#1a1a1a] selection:bg-[#8c7355]/20 selection:text-black"
    }`}>
      {/* Dynamic Animated Ambient Spheres (inspired by ADKO's colorful premium fluid layout) */}
      {isCosmic && (
        <div className="absolute inset-0 pointer-events-none overflow-hidden z-0">
          <div className="absolute top-[12%] left-[10%] w-[35vw] h-[35vw] rounded-full bg-gradient-to-tr from-[#c99b63]/12 to-[#2da4a8]/12 blur-[100px] animate-float-1" />
          <div className="absolute bottom-[15%] right-[5%] w-[40vw] h-[40vw] rounded-full bg-gradient-to-br from-[#dd4b63]/8 to-[#8c52ff]/12 blur-[120px] animate-float-2" />
          <div className="absolute top-[50%] left-[45%] w-[25vw] h-[25vw] rounded-full bg-gradient-to-r from-[#2da4a8]/6 to-[#c99b63]/10 blur-[90px] animate-pulse duration-[6000ms] infinite" />
        </div>
      )}

      {/* 1. Header Grid */}
      <JournalHeader 
        activeTab={activeTab} 
        setActiveTab={setActiveTab} 
        themeMode={themeMode}
        setThemeMode={setThemeMode}
      />

      {/* 2. Main Tab content frame with soft fade transitions */}
      <main className="flex-1 flex flex-col min-h-[calc(100vh-14rem)] md:min-h-[calc(100vh-11rem)] z-10 relative">
        {activeTab === "editorial" && (
          <EditorialSection 
            themeMode={themeMode}
            onStartPredictor={() => setActiveTab("predictor")}
            onStartAnalytics={() => setActiveTab("analytics")}
          />
        )}
        
        {activeTab === "predictor" && (
          <PredictorSection themeMode={themeMode} />
        )}
        
        {activeTab === "analytics" && (
          <AnalyticsSection themeMode={themeMode} />
        )}
        
        {activeTab === "insights" && (
          <InsightsSection themeMode={themeMode} />
        )}
      </main>

      {/* 3. Broadside Footer */}
      <footer className={`px-6 md:px-12 py-6 border-t flex flex-col sm:flex-row items-center justify-between font-sans text-[9px] uppercase tracking-[0.2em] opacity-40 gap-4 z-10 ${
        isCosmic ? "border-white/10" : "border-black/10"
      }`}>
        <span>© 2026 Chronicle Smart Energy Group</span>
        <span>A joint research initiative on low-energy smart dwellings</span>
        <span>All Rights Reserved</span>
      </footer>
    </div>
  );
}
