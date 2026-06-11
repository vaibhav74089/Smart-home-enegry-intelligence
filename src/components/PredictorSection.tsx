/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from "react";
import { 
  predictApplianceEnergy, 
  ApplianceInput, 
  defaultInput, 
  ROOMS_DICT 
} from "../utils/predict";
import { 
  Sliders, 
  Sparkles, 
  Leaf, 
  DollarSign, 
  Zap, 
  Clock, 
  Thermometer, 
  Droplets, 
  RotateCcw,
  CheckCircle,
  HelpCircle,
  TrendingDown,
  LayoutGrid
} from "lucide-react";

interface PredictorSectionProps {
  themeMode?: "classic" | "cosmic";
}

export default function PredictorSection({ themeMode = "cosmic" }: PredictorSectionProps) {
  const isCosmic = themeMode === "cosmic";

  // Main form inputs state
  const [inputs, setInputs] = useState<ApplianceInput>({ ...defaultInput });
  const [isComputing, setIsComputing] = useState(false);
  const [computedOutput, setComputedOutput] = useState<number | null>(null);
  const [activePreset, setActivePreset] = useState<string>("default");

  // Advanced section accordion active state
  const [collapsedGroup, setCollapsedGroup] = useState<"thermal" | "humidity" | "weather" | "general">("general");

  // What-If comparisons state (Live dynamic changes)
  const [humidityOffset, setHumidityOffset] = useState<number>(0); // -30% to +30%
  const [tempOffset, setTempOffset] = useState<number>(0); // -5 °C to +5 °C
  const [lightingOffset, setLightingOffset] = useState<number>(0); // -20 Wh to +50 Wh

  const [activeHoverRoom, setActiveHoverRoom] = useState<string | null>(null);

  // Calculate current prediction
  const currentPrediction = predictApplianceEnergy(inputs);
  
  // Automatically calculate the prediction outcome
  useEffect(() => {
    if (computedOutput === null) {
      setComputedOutput(currentPrediction);
    }
  }, []);

  // Set selected simulation presets
  const applyPreset = (presetKey: string) => {
    setActivePreset(presetKey);
    let newInputs = { ...defaultInput };

    switch (presetKey) {
      case "ecofriendly":
        newInputs.lights = 0;
        newInputs.T1 = 19.5;
        newInputs.T2 = 18.5;
        newInputs.T3 = 19.5;
        newInputs.T7 = 18.0;
        newInputs.T8 = 19.5;
        newInputs.T9 = 19.0;
        newInputs.RH_1 = 35.0;
        newInputs.RH_2 = 36.5;
        newInputs.RH_3 = 35.2;
        break;
      case "heavyactivity":
        newInputs.lights = 80;
        newInputs.T1 = 24.5;
        newInputs.T2 = 23.5;
        newInputs.T3 = 24.2;
        newInputs.hour = 18; 
        newInputs.RH_1 = 52.0;
        newInputs.RH_2 = 55.0;
        break;
      case "winterstorm":
        newInputs.T_out = -2.5;
        newInputs.Windspeed = 14.5;
        newInputs.RH_out = 92.0;
        newInputs.T1 = 22.0;
        newInputs.T2 = 21.5;
        break;
      default:
        newInputs = { ...defaultInput };
        break;
    }
    setInputs(newInputs);
    triggerRecompute(newInputs);
  };

  const triggerRecompute = (customInputs?: ApplianceInput) => {
    setIsComputing(true);
    const targetPayload = customInputs || inputs;
    setTimeout(() => {
      setComputedOutput(predictApplianceEnergy(targetPayload));
      setIsComputing(false);
    }, 400);
  };

  const handleInputChange = (field: keyof ApplianceInput, val: number) => {
    const updated = { ...inputs, [field]: val };
    setInputs(updated);
    setComputedOutput(predictApplianceEnergy(updated));
  };

  const resetToDefault = () => {
    setInputs({ ...defaultInput });
    setComputedOutput(predictApplianceEnergy(defaultInput));
    setActivePreset("default");
    setHumidityOffset(0);
    setTempOffset(0);
    setLightingOffset(0);
  };

  const simulatedInputs = (() => {
    const sim = { ...inputs };
    const roomsHum = ["RH_1", "RH_2", "RH_3", "RH_4", "RH_5", "RH_7", "RH_8", "RH_9"] as const;
    roomsHum.forEach(room => {
      sim[room] = Math.max(10, Math.min(95, sim[room] + humidityOffset));
    });
    const roomsTemp = ["T1", "T2", "T3", "T4", "T5", "T7", "T8", "T9"] as const;
    roomsTemp.forEach(room => {
      sim[room] = Math.max(12, Math.min(32, sim[room] + tempOffset));
    });
    sim.lights = Math.max(0, Math.min(100, sim.lights + lightingOffset));
    return sim;
  })();

  const simulatedOutput = predictApplianceEnergy(simulatedInputs);
  const baselineOutput = computedOutput || currentPrediction;
  const differenceWh = simulatedOutput - baselineOutput;
  const percentChange = baselineOutput > 0 ? (differenceWh / baselineOutput) * 100 : 0;

  const baseKwhMonth = (baselineOutput * 24 * 30) / 1000;
  const simKwhMonth = (simulatedOutput * 24 * 30) / 1000;
  const kwhSavedMonth = baseKwhMonth - simKwhMonth;

  const COST_RATE = 0.15;
  const costSavedMonth = kwhSavedMonth * COST_RATE;
  const simCostMonth = simKwhMonth * COST_RATE;
  const CO2_RATE = 0.407;
  const co2SavedMonth = kwhSavedMonth * CO2_RATE;

  // Rooms list mapped to active inputs
  const roomsBlueprint = [
    { id: "T1", label: "Kitchen Hub", temp: inputs.T1, hum: inputs.RH_1, tKey: "T1" as const, rKey: "RH_1" as const },
    { id: "T2", label: "Living Room Space", temp: inputs.T2, hum: inputs.RH_2, tKey: "T2" as const, rKey: "RH_2" as const },
    { id: "T3", label: "Laundry Care", temp: inputs.T3, hum: inputs.RH_3, tKey: "T3" as const, rKey: "RH_3" as const },
    { id: "T4", label: "Central Office", temp: inputs.T4, hum: inputs.RH_4, tKey: "T4" as const, rKey: "RH_4" as const },
    { id: "T5", label: "Gourmet Bath", temp: inputs.T5, hum: inputs.RH_5, tKey: "T5" as const, rKey: "RH_5" as const },
    { id: "T7", label: "Ironing Sanctuary", temp: inputs.T7, hum: inputs.RH_7, tKey: "T7" as const, rKey: "RH_7" as const },
    { id: "T8", label: "Teenager Bed", temp: inputs.T8, hum: inputs.RH_8, tKey: "T8" as const, rKey: "RH_8" as const },
    { id: "T9", label: "Parents Residence", temp: inputs.T9, hum: inputs.RH_9, tKey: "T9" as const, rKey: "RH_9" as const },
  ];

  // Map temperature values to colored levels for animated feedback
  const getThermodynamicOptimalColor = (temp: number) => {
    if (temp < 18.5) return "from-cyan-500/20 to-blue-500/10 border-cyan-400 text-cyan-200 shadow-[0_0_15px_rgba(6,182,212,0.2)]";
    if (temp <= 22) return "from-emerald-500/20 to-teal-500/10 border-emerald-400 text-emerald-200 shadow-[0_0_15px_rgba(16,185,129,0.2)]";
    return "from-amber-500/20 to-red-500/10 border-amber-400 text-amber-200 shadow-[0_0_15px_rgba(245,158,11,0.2)]";
  };

  const getLightThermodynamicColor = (temp: number) => {
    if (temp < 18.5) return "bg-blue-50 border-blue-200 text-blue-700";
    if (temp <= 22) return "bg-emerald-50 border-emerald-200 text-emerald-800";
    return "bg-amber-50 border-amber-200 text-amber-800";
  };

  return (
    <div className={`flex flex-col xl:flex-row flex-1 overflow-y-auto divide-y xl:divide-y-0 xl:divide-x transition-colors duration-700 ${
      isCosmic 
        ? "bg-transparent text-[#efede8] divide-white/10" 
        : "bg-[#fdfbf7] text-[#1a1a1a] divide-black/10"
    }`}>
      
      {/* 1. INPUT PANEL (LEFT) */}
      <section className={`w-full xl:w-[50%] p-6 md:p-10 flex flex-col justify-between transition-colors duration-700 ${
        isCosmic ? "bg-[#08090a]/40 backdrop-blur-sm" : "bg-[#fdfbf7]"
      }`}>
        <div className="space-y-6">
          <div className={`pb-4 border-b ${isCosmic ? "border-white/10" : "border-black/10"}`}>
            <span className={`font-sans text-[10px] uppercase tracking-[0.2em] font-semibold block mb-1 ${
              isCosmic ? "text-[#c99b63]" : "text-[#8c7355]"
            }`}>
              SANDBOX TUNING DESK
            </span>
            <h3 className="font-serif text-3xl font-bold tracking-tight">
              System Parameters
            </h3>
            <p className={`font-sans text-xs mt-1 max-w-lg ${isCosmic ? "text-[#e2e0da]/70" : "text-black/60"}`}>
              Adjust environmental heat registers, dampening index, external weather elements, and temporal metrics to trigger the XGBoost regressor model.
            </p>
          </div>

          {/* Preset Buttons featuring sleek active glow lines */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 font-sans text-[10px] tracking-wider uppercase font-semibold">
            {[
              { id: "default", label: "Default Mode" },
              { id: "ecofriendly", label: "Eco-Care State" },
              { id: "heavyactivity", label: "High Occupancy" },
              { id: "winterstorm", label: "Winter Blizzard" }
            ].map((pSet) => {
              const pActive = activePreset === pSet.id;
              return (
                <button
                  key={pSet.id}
                  onClick={() => applyPreset(pSet.id)}
                  className={`p-3 text-center border transition-all duration-500 rounded-sm cursor-pointer ${
                    pActive
                      ? isCosmic
                        ? "bg-[#c99b63] text-black border-[#c99b63] shadow-[0_0_15px_rgba(201,155,99,0.4)] font-bold"
                        : "bg-[#1a1a1a] text-white border-black font-bold"
                      : isCosmic
                        ? "border-white/10 text-white/70 hover:border-white/30 hover:bg-white/5"
                        : "border-black/10 text-black hover:border-black/30 hover:bg-black/5"
                  }`}
                >
                  {pSet.label}
                </button>
              );
            })}
          </div>

          {/* Accordion Parameter Groups */}
          <div className={`border bg-[#faf7f2]/10 divide-y font-sans ${
            isCosmic ? "border-white/10 divide-white/10" : "border-black/10 divide-black/10"
          }`}>
            
            {/* GROUP A: GENERAL & LIGHTS */}
            <div className="p-4 space-y-4">
              <button 
                onClick={() => setCollapsedGroup("general")}
                className="w-full flex justify-between items-center bg-transparent border-0 p-0 text-left cursor-pointer"
              >
                <span className="text-[11px] font-bold tracking-wider uppercase flex items-center gap-2">
                  <Clock className={`w-3.5 h-3.5 ${isCosmic ? "text-[#c99b63]" : "text-[#8c7355]"}`} />
                  1. Temporal & Lighting Loads
                </span>
                <span className={`text-xs font-serif italic ${isCosmic ? "text-[#c99b63]" : "text-[#8c7355]"}`}>
                  lights: {inputs.lights} Wh / hour: {inputs.hour}:00
                </span>
              </button>

              {collapsedGroup === "general" && (
                <div id="general-params-block" className={`space-y-4 pt-3 border-t ${
                  isCosmic ? "border-white/10" : "border-black/5"
                }`}>
                  <div>
                    <div className="flex justify-between text-[11px] font-medium mb-1">
                      <span className="flex items-center gap-1.5 opacity-80">
                        Active Lighting Load (lights)
                      </span>
                      <span className="font-mono font-bold">{inputs.lights} Wh</span>
                    </div>
                    <input 
                      type="range"
                      min="0"
                      max="100"
                      step="5"
                      value={inputs.lights}
                      onChange={(e) => handleInputChange("lights", Number(e.target.value))}
                      className="w-full premium-range"
                    />
                  </div>

                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <span className="text-[10px] uppercase block mb-1 opacity-60">Time of Day (Hour)</span>
                      <select 
                        value={inputs.hour} 
                        onChange={(e) => handleInputChange("hour", Number(e.target.value))}
                        className={`w-full p-2 text-xs border uppercase font-sans focus:outline-none focus:border-[#c99b63] rounded-sm ${
                          isCosmic 
                            ? "border-white/10 bg-[#0c0d10] text-white" 
                            : "border-black/15 bg-white text-black"
                        }`}
                      >
                        {Array.from({ length: 24 }).map((_, h) => (
                          <option key={h} className="bg-[#0c0d10]" value={h}>{h < 10 ? `0${h}` : h}:00 {h >= 17 && h <= 21 ? '— Peak Hour' : ''}</option>
                        ))}
                      </select>
                    </div>

                    <div>
                      <span className="text-[10px] uppercase block mb-1 opacity-60">Day of Week</span>
                      <select 
                        value={inputs.weekday} 
                        onChange={(e) => handleInputChange("weekday", Number(e.target.value))}
                        className={`w-full p-2 text-xs border uppercase font-sans focus:outline-none focus:border-[#c99b63] rounded-sm ${
                          isCosmic 
                            ? "border-white/10 bg-[#0c0d10] text-white" 
                            : "border-black/15 bg-white text-black"
                        }`}
                      >
                        <option className="bg-[#0c0d10]" value="0">Sunday (Weekend)</option>
                        <option className="bg-[#0c0d10]" value="1">Monday</option>
                        <option className="bg-[#0c0d10]" value="2">Tuesday</option>
                        <option className="bg-[#0c0d10]" value="3">Wednesday</option>
                        <option className="bg-[#0c0d10]" value="4">Thursday</option>
                        <option className="bg-[#0c0d10]" value="5">Friday</option>
                        <option className="bg-[#0c0d10]" value="6">Saturday (Weekend)</option>
                      </select>
                    </div>
                  </div>
                </div>
              )}
            </div>

            {/* GROUP B: THERMAL TEMPERATURE REGISTERS */}
            <div className="p-4 space-y-4">
              <button 
                onClick={() => setCollapsedGroup("thermal")}
                className="w-full flex justify-between items-center bg-transparent border-0 p-0 text-left cursor-pointer"
              >
                <span className="text-[11px] font-bold tracking-wider uppercase flex items-center gap-2">
                  <Thermometer className={`w-3.5 h-3.5 ${isCosmic ? "text-[#c99b63]" : "text-[#8c7355]"}`} />
                  2. Room Temperatures
                </span>
                <span className={`text-xs font-serif italic ${isCosmic ? "text-[#c99b63]" : "text-[#8c7355]"}`}>
                  Living: {inputs.T2}°C / Kitchen: {inputs.T1}°C
                </span>
              </button>

              {collapsedGroup === "thermal" && (
                <div id="thermal-params-block" className={`space-y-4 pt-3 border-t ${
                  isCosmic ? "border-white/10" : "border-black/5"
                }`}>
                  <p className="text-[10px] italic opacity-60 leading-normal">
                    Indoor temperature registers determine localized thermal cooling and central radiant heating workloads.
                  </p>

                  <div className="grid grid-cols-2 gap-4">
                    {[
                      { key: "T1" as const, label: "T1 — Kitchen Temp" },
                      { key: "T2" as const, label: "T2 — Living Room" },
                      { key: "T3" as const, label: "T3 — Laundry Care" },
                      { key: "T9" as const, label: "T9 — Parents Bed" }
                    ].map((tReg) => (
                      <div key={tReg.key}>
                        <span className="text-[10px] uppercase opacity-75 block mb-1">{tReg.label}</span>
                        <div className="flex items-center gap-2">
                          <input 
                            type="range" min="15" max="30" step="0.5" value={inputs[tReg.key]}
                            onChange={(e) => handleInputChange(tReg.key, Number(e.target.value))}
                            className="w-full premium-range"
                          />
                          <span className="text-xs font-mono font-semibold w-10 text-right">{inputs[tReg.key]}°C</span>
                        </div>
                      </div>
                    ))}
                  </div>

                  <div className={`p-2.5 border text-[9px] flex flex-wrap gap-x-4 gap-y-1 ${
                    isCosmic ? "bg-white/5 border-white/5" : "bg-[#fdfbf7] border-black/5"
                  }`}>
                    <span><strong>T4 (Office):</strong> {inputs.T4}°C</span>
                    <span><strong>T5 (Bathroom):</strong> {inputs.T5}°C</span>
                    <span><strong>T7 (Ironing Room):</strong> {inputs.T7}°C</span>
                    <span><strong>T8 (Teenager space):</strong> {inputs.T8}°C</span>
                  </div>
                </div>
              )}
            </div>

            {/* GROUP C: HUMIDITY DAMPENING */}
            <div className="p-4 space-y-4">
              <button 
                onClick={() => setCollapsedGroup("humidity")}
                className="w-full flex justify-between items-center bg-transparent border-0 p-0 text-left cursor-pointer"
              >
                <span className="text-[11px] font-bold tracking-wider uppercase flex items-center gap-2">
                  <Droplets className={`w-3.5 h-3.5 ${isCosmic ? "text-[#c99b63]" : "text-[#8c7355]"}`} />
                  3. Relative Humidity Registers
                </span>
                <span className={`text-xs font-serif italic ${isCosmic ? "text-[#c99b63]" : "text-[#8c7355]"}`}>
                  Kitchen: {inputs.RH_1}% / Living: {inputs.RH_2}%
                </span>
              </button>

              {collapsedGroup === "humidity" && (
                <div id="humidity-params-block" className={`space-y-4 pt-3 border-t ${
                  isCosmic ? "border-white/10" : "border-black/5"
                }`}>
                  <div className="grid grid-cols-2 gap-4">
                    {[
                      { key: "RH_1" as const, label: "RH_1 — Kitchen (%)" },
                      { key: "RH_2" as const, label: "RH_2 — Living (%)" },
                      { key: "RH_3" as const, label: "RH_3 — Laundry (%)" },
                      { key: "RH_9" as const, label: "RH_9 — Parents bed (%)" }
                    ].map((rhReg) => (
                      <div key={rhReg.key}>
                        <span className="text-[10px] uppercase opacity-75 block mb-1">{rhReg.label}</span>
                        <div className="flex items-center gap-2">
                          <input 
                            type="range" min="20" max="80" step="1" value={inputs[rhReg.key]}
                            onChange={(e) => handleInputChange(rhReg.key, Number(e.target.value))}
                            className="w-full premium-range"
                          />
                          <span className="text-xs font-mono font-semibold w-10 text-right">{inputs[rhReg.key]}%</span>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>

            {/* GROUP D: EXTERNAL WEATHER GRID */}
            <div className="p-4 space-y-4">
              <button 
                onClick={() => setCollapsedGroup("weather")}
                className="w-full flex justify-between items-center bg-transparent border-0 p-0 text-left cursor-pointer"
              >
                <span className="text-[11px] font-bold tracking-wider uppercase flex items-center gap-2">
                  <Sliders className={`w-3.5 h-3.5 ${isCosmic ? "text-[#c99b63]" : "text-[#8c7355]"}`} />
                  4. Meteorological Fields
                </span>
                <span className={`text-xs font-serif italic ${isCosmic ? "text-[#c99b63]" : "text-[#8c7355]"}`}>
                  Out Space: {inputs.T_out}°C / Wind: {inputs.Windspeed} m/s
                </span>
              </button>

              {collapsedGroup === "weather" && (
                <div id="weather-params-block" className={`space-y-4 pt-3 border-t ${
                  isCosmic ? "border-white/10" : "border-black/5"
                }`}>
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <span className="text-[10px] uppercase opacity-75 block mb-1">T_out — Outside Temp</span>
                      <div className="flex items-center gap-2">
                        <input 
                          type="range" min="-10" max="25" step="0.5" value={inputs.T_out}
                          onChange={(e) => handleInputChange("T_out", Number(e.target.value))}
                          className="w-full premium-range"
                        />
                        <span className="text-xs font-mono font-semibold w-10 text-right">{inputs.T_out}°C</span>
                      </div>
                    </div>

                    <div>
                      <span className="text-[10px] uppercase opacity-75 block mb-1">Windspeed (m/s)</span>
                      <div className="flex items-center gap-2">
                        <input 
                          type="range" min="0" max="20" step="0.5" value={inputs.Windspeed}
                          onChange={(e) => handleInputChange("Windspeed", Number(e.target.value))}
                          className="w-full premium-range"
                        />
                        <span className="text-xs font-mono font-semibold w-10 text-right">{inputs.Windspeed}</span>
                      </div>
                    </div>

                    <div>
                      <span className="text-[10px] uppercase opacity-75 block mb-1">RH_out — Outside Humidity</span>
                      <div className="flex items-center gap-2">
                        <input 
                          type="range" min="10" max="100" step="1" value={inputs.RH_out}
                          onChange={(e) => handleInputChange("RH_out", Number(e.target.value))}
                          className="w-full premium-range"
                        />
                        <span className="text-xs font-mono font-semibold w-10 text-right">{inputs.RH_out}%</span>
                      </div>
                    </div>

                    <div>
                      <span className="text-[10px] uppercase opacity-75 block mb-1">Dewpoint (°C)</span>
                      <div className="flex items-center gap-2">
                        <input 
                          type="range" min="-12" max="18" step="0.5" value={inputs.Tdewpoint}
                          onChange={(e) => handleInputChange("Tdewpoint", Number(e.target.value))}
                          className="w-full premium-range"
                        />
                        <span className="text-xs font-mono font-semibold w-10 text-right">{inputs.Tdewpoint}°C</span>
                      </div>
                    </div>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Footer actions of Panel */}
        <div className={`flex justify-between items-center pt-8 border-t mt-12 ${
          isCosmic ? "border-white/10" : "border-black/10"
        }`}>
          <button
            onClick={resetToDefault}
            className={`text-[10px] font-sans font-semibold uppercase tracking-widest transition-colors flex items-center gap-1.5 bg-transparent border-0 cursor-pointer ${
              isCosmic ? "text-[#c99b63] hover:text-white" : "text-[#8c7355] hover:text-black"
            }`}
          >
            <RotateCcw className="w-3 h-3" />
            Reset parameters
          </button>
          
          <button
            onClick={() => triggerRecompute()}
            className={`px-6 py-3 text-[10px] font-sans font-semibold tracking-widest uppercase transition-all duration-500 flex items-center gap-2 rounded-sm cursor-pointer ${
              isCosmic 
                ? "bg-[#c99b63] hover:bg-white text-black shadow-[0_0_12px_rgba(201,155,99,0.3)] animate-pulse" 
                : "bg-[#1a1a1a] hover:bg-[#8c7355] text-white"
            }`}
          >
            {isComputing ? (
              <>
                <span className="inline-block w-2.5 h-2.5 border-2 border-white/30 border-t-white rounded-full animate-spin"></span>
                Fitting Model...
              </>
            ) : (
              <>
                <Sparkles className="w-3 h-3" />
                Force Run XGBoost
              </>
            )}
          </button>
        </div>
      </section>

      {/* 2. RESULTS & WHAT-IF SIMULATOR DECK (RIGHT) */}
      <section className={`flex-1 p-6 md:p-10 flex flex-col justify-between transition-colors duration-700 ${
        isCosmic ? "bg-[#0c0d10]/45 backdrop-blur-sm" : "bg-[#faf7f2]"
      }`}>
        <div className="space-y-6">
          
          {/* TOP EXPOSITION CARD (PREDICTION VISUAL) */}
          <div className={`p-8 relative overflow-hidden flex flex-col justify-between min-h-[160px] rounded-sm transition-all duration-700 ${
            isCosmic 
              ? "bg-gradient-to-r from-[#14161b] to-[#0c141a] border border-white/5 shadow-xl glow-active" 
              : "bg-[#1a1a1a] text-[#fdfbf7]"
          }`}>
            <div className="absolute right-0 top-0 opacity-10 font-mono text-[140px] leading-none select-none font-bold italic pointer-events-none -mr-10">
              Wh
            </div>

            <div className="z-10">
              <span className={`font-mono text-[9px] uppercase tracking-[0.25em] font-semibold block mb-1 ${
                isCosmic ? "text-[#c99b63]" : "text-[#8c7355]"
              }`}>
                Active Inference Output
              </span>
              <h4 className={`font-serif text-3xl font-light opacity-90 ${isCosmic ? "text-[#efede8]" : "text-white"}`}>
                Predicted Appliances Energy
              </h4>
            </div>

            <div className="flex items-baseline gap-3 z-10 mt-6">
              {isComputing ? (
                <div className={`text-4xl md:text-5xl font-mono tracking-tight font-light animate-pulse ${
                  isCosmic ? "text-[#c99b63]" : "text-[#8c7355]"
                }`}>
                  CALCULATING...
                </div>
              ) : (
                <>
                  <span id="predicted-output-val" className={`text-5xl md:text-6xl font-mono tracking-tight font-bold ${
                    isCosmic ? "text-[#c99b63]" : "text-[#fdfbf7]"
                  }`}>
                    {computedOutput !== null ? computedOutput : currentPrediction}
                  </span>
                  <span className={`font-sans text-xs uppercase tracking-widest font-bold ${
                    isCosmic ? "text-[#2da4a8]" : "text-[#8c7355]"
                  }`}>
                    Watt-Hours (Wh)
                  </span>
                </>
              )}
            </div>
          </div>

          {/* ADVANCED LIVE ROOM BLUEPRINT VISUALIZER: Highly requested interactive grid */}
          <div className={`p-5 border rounded-sm ${
            isCosmic ? "border-white/10 bg-[#0d0e12]/60" : "border-black/5 bg-white"
          }`}>
            <h4 className="text-xs font-bold tracking-[0.2em] uppercase mb-3 flex items-center gap-1.5">
              <LayoutGrid className={`w-3.5 h-3.5 ${isCosmic ? "text-[#2da4a8]" : "text-[#8c7355]"}`} />
              Thermodynamic Smart Dwelling Nodes
            </h4>
            <p className="text-[10px] opacity-60 mb-4">
              Real-time temperature and climate optimization mapping. Rooms light up dynamically to indicate environmental status. Hover for micro-adjustments.
            </p>

            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
              {roomsBlueprint.map((room) => {
                const thermalColor = isCosmic 
                  ? getThermodynamicOptimalColor(room.temp) 
                  : getLightThermodynamicColor(room.temp);

                return (
                  <div
                    key={room.id}
                    onMouseEnter={() => setActiveHoverRoom(room.id)}
                    onMouseLeave={() => setActiveHoverRoom(null)}
                    className={`p-3 border rounded-sm transition-all duration-500 bg-gradient-to-br flex flex-col justify-between h-24 relative select-none transform hover:scale-[1.03] ${thermalColor}`}
                  >
                    <div className="flex justify-between items-start">
                      <span className="font-sans text-[8px] tracking-wide font-semibold opacity-80 uppercase leading-tight">
                        {room.label}
                      </span>
                      <span className="font-mono text-[9px] uppercase opacity-40 font-bold">{room.id}</span>
                    </div>

                    <div className="space-y-0.5 mt-auto">
                      <div className="flex justify-between items-baseline">
                        <span className="text-[10px] opacity-60">Temp:</span>
                        <span className="font-mono text-xs font-bold">{room.temp.toFixed(1)}°C</span>
                      </div>
                      <div className="flex justify-between items-baseline">
                        <span className="text-[10px] opacity-60">Moist:</span>
                        <span className="font-mono text-[10px] opacity-85">{room.hum.toFixed(0)}%</span>
                      </div>
                    </div>

                    {/* Interactive inline quick increments on blueprint! */}
                    {activeHoverRoom === room.id && (
                      <div className="absolute inset-0 bg-[#0c0d12]/95 backdrop-blur-md rounded-sm p-2 flex flex-col justify-around items-center transition-all duration-300">
                        <span className="text-[9px] font-semibold text-[#c99b63] uppercase tracking-wider">Quick Adjust</span>
                        <div className="flex gap-2">
                          <button
                            onClick={() => handleInputChange(room.tKey, Math.max(15, room.temp - 1))}
                            className="bg-white/10 hover:bg-white/20 text-white font-mono text-[10px] px-2 py-0.5 rounded-sm"
                          >
                            -1°
                          </button>
                          <button
                            onClick={() => handleInputChange(room.tKey, Math.min(30, room.temp + 1))}
                            className="bg-white/10 hover:bg-white/20 text-[#c99b63] font-mono text-[10px] px-2 py-0.5 rounded-sm"
                          >
                            +1°
                          </button>
                        </div>
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </div>

          {/* THE FAMOUS WHAT-IF SIMULATOR AREA */}
          <div className={`pt-6 border-t ${isCosmic ? "border-white/10" : "border-black/10"} space-y-6`}>
            <div>
              <span className={`font-sans text-[10px] uppercase tracking-[0.25em] font-bold block mb-1 ${
                isCosmic ? "text-[#c99b63]" : "text-[#8c7355]"
              }`}>
                DECISION-SUPPORT ENVIRONMENT
              </span>
              <h3 className="font-serif text-2xl font-bold tracking-tight">
                The What-If Simulation Desk
              </h3>
              <p className={`font-sans text-xs leading-relaxed mt-1 ${isCosmic ? "text-[#e2e0da]/70" : "text-black/60"}`}>
                Tweak parameters dynamically relative to your active snapshot parameters. Simulate changes in interior humidity, baseline thermal comfort, or lighting settings to model mitigations live.
              </p>
            </div>

            {/* Simulated Offset Sliders with highly responsive glowing layout */}
            <div className={`space-y-4 font-sans p-5 border ${
              isCosmic ? "border-white/10 bg-[#0d0e12]/60" : "border-black/10 bg-white"
            }`}>
              
              <div>
                <div className="flex justify-between text-[11px] font-semibold mb-1">
                  <span>Modulate Air Moisture (Humidity offset)</span>
                  <span className={`font-mono font-bold ${isCosmic ? "text-[#2da4a8]" : "text-[#8c7355]"}`}>
                    {humidityOffset > 0 ? `+${humidityOffset}` : humidityOffset}% RH
                  </span>
                </div>
                <input 
                  type="range" min="-30" max="30" step="5" value={humidityOffset}
                  onChange={(e) => setHumidityOffset(Number(e.target.value))}
                  className="w-full premium-range"
                />
                <span className="text-[9px] opacity-65 block mt-1">Reduces or increases humidity of all 8 interior spaces simultaneously.</span>
              </div>

              <div>
                <div className="flex justify-between text-[11px] font-semibold mb-1">
                  <span>Modulate Interior Warmth (Thermal offset)</span>
                  <span className={`font-mono font-bold ${isCosmic ? "text-[#c99b63]" : "text-[#8c7355]"}`}>
                    {tempOffset > 0 ? `+${tempOffset}` : tempOffset}°C
                  </span>
                </div>
                <input 
                  type="range" min="-5" max="5" step="0.5" value={tempOffset}
                  onChange={(e) => setTempOffset(Number(e.target.value))}
                  className="w-full premium-range"
                />
                <span className="text-[9px] opacity-65 block mt-1">Adjusts thermodynamic settings in all rooms to represent cooling or heating loops.</span>
              </div>

              <div>
                <div className="flex justify-between text-[11px] font-semibold mb-1">
                  <span>Modulate Direct Lighting Overhead</span>
                  <span className={`font-mono font-bold ${isCosmic ? "text-[#c99b63]" : "text-[#8c7355]"}`}>
                    {lightingOffset > 0 ? `+${lightingOffset}` : lightingOffset} Wh
                  </span>
                </div>
                <input 
                  type="range" min="-20" max="50" step="5" value={lightingOffset}
                  onChange={(e) => setLightingOffset(Number(e.target.value))}
                  className="w-full premium-range"
                />
              </div>

              {/* Reset simulator state */}
              {(tempOffset !== 0 || humidityOffset !== 0 || lightingOffset !== 0) && (
                <button
                  onClick={() => {
                    setHumidityOffset(0);
                    setTempOffset(0);
                    setLightingOffset(0);
                  }}
                  className={`text-[9px] uppercase font-bold transition-colors underline flex items-center gap-1 cursor-pointer border-0 bg-transparent ${
                    isCosmic ? "text-[#c99b63] hover:text-white" : "text-black/50 hover:text-black"
                  }`}
                >
                  Clear What-If Adjustments
                </button>
              )}
            </div>

            {/* METRIC COMPARISON ROW */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 font-sans">
              
              {/* Metric Card: Output Change */}
              <div className={`p-5 border flex flex-col justify-between ${
                isCosmic ? "border-white/10 bg-[#0d0e12]/60" : "border-black/10 bg-[#faf7f2]"
              }`}>
                <div>
                  <span className={`text-[9px] tracking-widest uppercase block font-bold ${
                    isCosmic ? "text-[#c99b63]" : "text-[#8c7355]"
                  }`}>
                    SIMULATION IMPACT
                  </span>
                  <p className="text-xs opacity-75 font-medium">Predicted Simulated Demand</p>
                </div>

                <div className="mt-4 flex items-baseline gap-2">
                  <span className="text-3xl font-mono tracking-tight font-bold">
                    {simulatedOutput} Wh
                  </span>
                  <span className="text-xs opacity-60">vs {baselineOutput} Wh</span>
                </div>

                <div className="mt-2 text-xs flex items-center gap-1 font-semibold">
                  {differenceWh === 0 ? (
                    <span className="opacity-60">Neutral — No delta</span>
                  ) : differenceWh < 0 ? (
                    <span className="text-green-400 flex items-center gap-0.5 animate-pulse">
                      <TrendingDown className="w-3.5 h-3.5" />
                      {percentChange.toFixed(1)}% Demand Decrease
                    </span>
                  ) : (
                    <span className="text-orange-400 font-bold">
                      +{percentChange.toFixed(1)}% Demand Increase
                    </span>
                  )}
                </div>
              </div>

              {/* Metric Card: Carbon Mitigations + Economics */}
              <div className={`p-5 border flex flex-col justify-between ${
                isCosmic ? "border-white/10 bg-[#0d0e12]/60" : "border-black/10 bg-[#faf7f2]"
              }`}>
                <div>
                  <span className={`text-[9px] tracking-widest uppercase block font-bold ${
                    isCosmic ? "text-[#c99b63]" : "text-[#8c7355]"
                  }`}>
                    MONTHLY IMPACT FORECAST
                  </span>
                  <p className="text-xs opacity-75 font-normal">Continuous operations monthly extrapolation</p>
                </div>

                <div className="grid grid-cols-2 gap-2 mt-4">
                  <div className="space-y-0.5">
                    <span className="text-[9px] uppercase opacity-55 block">Cost Variance</span>
                    <span className={`text-sm font-mono font-bold ${costSavedMonth >= 0 ? 'text-green-400' : 'text-orange-400'}`}>
                      {costSavedMonth >= 0 ? `-$${costSavedMonth.toFixed(2)}` : `+$${Math.abs(costSavedMonth).toFixed(2)}`}
                    </span>
                  </div>
                  <div className="space-y-0.5">
                    <span className="text-[9px] uppercase opacity-55 block">Carbon Mitigated</span>
                    <span className={`text-sm font-mono font-bold ${co2SavedMonth >= 0 ? 'text-green-400' : 'text-orange-400'}`}>
                      {co2SavedMonth >= 0 ? `${co2SavedMonth.toFixed(1)} kg CO2` : `+${Math.abs(co2SavedMonth).toFixed(1)} kg`}
                    </span>
                  </div>
                </div>

                <div className={`text-[10px] italic leading-relaxed pt-3 border-t mt-2 ${
                  isCosmic ? "border-white/5 opacity-60" : "border-black/10 opacity-60"
                }`}>
                  Extrapolated monthly impact: {simCostMonth.toFixed(2)} USD / month.
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className={`text-[9px] font-sans opacity-40 uppercase tracking-widest border-t pt-6 mt-8 ${
          isCosmic ? "border-white/10" : "border-black/10"
        }`}>
          Note: This simulated sandbox serves operational predictions conforming exactly to the linear weights and boosted regression structures fitted to our smart home database.
        </div>
      </section>

    </div>
  );
}
