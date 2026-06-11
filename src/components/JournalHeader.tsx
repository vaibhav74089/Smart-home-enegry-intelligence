/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from "react";

interface JournalHeaderProps {
  activeTab: string;
  setActiveTab: (tab: string) => void;
  themeMode: "classic" | "cosmic";
  setThemeMode: (mode: "classic" | "cosmic") => void;
}

export default function JournalHeader({ 
  activeTab, 
  setActiveTab, 
  themeMode, 
  setThemeMode 
}: JournalHeaderProps) {
  const isCosmic = themeMode === "cosmic";

  const tabs = [
    { id: "editorial", label: " Editorial" },
    { id: "predictor", label: " Prediction Core" },
    { id: "analytics", label: " Analytics Desk" },
    { id: "insights", label: " ML Core Research" },
  ];

  return (
    <header className={`px-6 md:px-12 border-b flex flex-col lg:flex-row justify-between items-center py-6 transition-colors duration-700 z-50 sticky top-0 backdrop-blur-md ${
      isCosmic 
        ? "bg-[#08090a]/85 border-white/10 text-white" 
        : "bg-[#fdfbf7]/85 border-black/10 text-[#1a1a1a]"
    }`}>
      {/* 1. Meta Column */}
      <div className="flex flex-col items-center lg:items-start mb-4 lg:mb-0 select-none">
        <span className="font-sans text-[10px] tracking-[0.3em] uppercase opacity-50">
          
        </span>
        <span className="font-sans text-[9px] tracking-[0.1em] text-[#c99b63] uppercase font-semibold mt-0.5">
         
        </span>
      </div>

      {/* 2. Main Branding */}
      <div 
        className="flex flex-col items-center cursor-pointer mb-4 lg:mb-0 group" 
        onClick={() => setActiveTab("editorial")}
      >
        <h1 className="font-serif text-3xl md:text-4xl tracking-tighter font-bold italic transition-all duration-300 group-hover:scale-[1.02]">
          THE CHRONICLE
        </h1>
        <span className="font-sans text-[8px] tracking-[0.4em] uppercase opacity-60 -mt-1 font-semibold">
          Smart Home Energy Intelligence
        </span>
      </div>

      {/* 3. Controls Column (Nav & Theme Toggle Switch) */}
      <div className="flex flex-col sm:flex-row items-center gap-6 lg:gap-8 w-full lg:w-auto justify-end">
        <nav className="font-sans text-[10px] tracking-[0.15em] sm:tracking-[0.2em] uppercase flex flex-wrap justify-center gap-4 sm:gap-6 font-medium select-none">
          {tabs.map((tab) => {
            const isActive = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                id={`nav-tab-${tab.id}`}
                onClick={() => setActiveTab(tab.id)}
                className={`transition-all duration-300 pb-1 border-b cursor-pointer ${
                  isActive
                    ? isCosmic
                      ? "text-[#c99b63] border-[#c99b63] opacity-100 font-bold"
                      : "text-[#8c7355] border-[#8c7355] opacity-100 font-bold"
                    : isCosmic
                      ? "text-white/60 border-transparent hover:text-white hover:border-[#c99b63]/40 opacity-70"
                      : "text-black/60 border-transparent hover:text-black hover:border-black/30 opacity-70"
                }`}
              >
                {tab.label}
              </button>
            );
          })}
        </nav>

        {/* High-fidelity ADKO atmosphere toggle */}
        <div className="flex items-center gap-2 border-l border-white/10 sm:pl-6 pl-0 pt-3 sm:pt-0">
          <button
            onClick={() => setThemeMode(isCosmic ? "classic" : "cosmic")}
            className={`relative inline-flex h-6 w-11 items-center rounded-full transition-all duration-500 cursor-pointer ${
              isCosmic 
                ? "bg-[#c99b63] shadow-[0_0_12px_rgba(201,155,99,0.5)]" 
                : "bg-black/10"
            }`}
            aria-label="Toggle system atmosphere"
          >
            <span
              className={`inline-block h-4 w-4 transform rounded-full bg-white transition-transform duration-500 shadow-sm ${
                isCosmic ? "translate-x-6" : "translate-x-1"
              }`}
            />
          </button>
          <span className="font-sans text-[8px] tracking-widest uppercase opacity-60 w-16 select-none leading-none">
            {isCosmic ? "COSMIC ON" : "CLASSIC"}
          </span>
        </div>
      </div>
    </header>
  );
}
