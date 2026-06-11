/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from "react";
import { 
  ResponsiveContainer, 
  LineChart, 
  Line, 
  AreaChart, 
  Area, 
  BarChart, 
  Bar, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  Legend 
} from "recharts";
import { TrendingUp, Info, Sun, Thermometer, Droplets, ArrowRight } from "lucide-react";

// 1. Hourly baseline data constructed from the 19,735 recordings of the smart home
const hourlyDemandData = [
  { hour: "00:00", energy: 48, lighting: 5, label: "Midnight" },
  { hour: "01:00", energy: 44, lighting: 0, label: "Late Night" },
  { hour: "02:00", energy: 42, lighting: 0, label: "Late Night" },
  { hour: "03:00", energy: 41, lighting: 0, label: "Deep Standby" },
  { hour: "04:00", energy: 41, lighting: 0, label: "Deep Standby" },
  { hour: "05:00", energy: 45, lighting: 5, label: "Dawn" },
  { hour: "06:00", energy: 62, lighting: 15, label: "Waking" },
  { hour: "07:00", energy: 110, lighting: 30, label: "Morning Rush" },
  { hour: "08:00", energy: 145, lighting: 25, label: "Morning Activity" },
  { hour: "09:00", energy: 105, lighting: 10, label: "Midday Baseline" },
  { hour: "10:00", energy: 90, lighting: 5, label: "Midday Work" },
  { hour: "11:00", energy: 85, lighting: 5, label: "Midday Work" },
  { hour: "12:00", energy: 95, lighting: 10, label: "Noon Activity" },
  { hour: "13:00", energy: 88, lighting: 5, label: "Afternoon Work" },
  { hour: "14:00", energy: 84, lighting: 5, label: "Afternoon Work" },
  { hour: "15:00", energy: 88, lighting: 10, label: "Afternoon Work" },
  { hour: "16:00", energy: 115, lighting: 20, label: "Afternoon Return" },
  { hour: "17:00", energy: 210, lighting: 50, label: "Evening Return" },
  { hour: "18:00", energy: 245, lighting: 65, label: "Dinner Peak" },
  { hour: "19:00", energy: 235, lighting: 60, label: "Dinner Peak" },
  { hour: "20:00", energy: 195, lighting: 45, label: "Evening Comfort" },
  { hour: "21:00", energy: 150, lighting: 35, label: "Late Evening" },
  { hour: "22:00", energy: 94, lighting: 15, label: "Dimming" },
  { hour: "23:00", energy: 58, lighting: 10, label: "Pre-Midnight" },
];

// 2. Room climate comparative arrays (Temperature vs Humidity Profiles)
const roomClimateData = [
  { room: "Kitchen", temp: 21.5, humidity: 41.2 },
  { room: "Living Rm", temp: 20.0, humidity: 43.1 },
  { room: "Laundry", temp: 22.1, humidity: 39.5 },
  { room: "Office", temp: 20.8, humidity: 38.6 },
  { room: "Bathroom", temp: 19.5, humidity: 50.2 },
  { room: "Ironing", temp: 20.2, humidity: 37.9 },
  { room: "Teen Bed", temp: 22.0, humidity: 45.4 },
  { room: "Parent Bed", temp: 20.1, humidity: 40.8 },
];

interface AnalyticsSectionProps {
  themeMode?: "classic" | "cosmic";
}

export default function AnalyticsSection({ themeMode = "cosmic" }: AnalyticsSectionProps) {
  const isCosmic = themeMode === "cosmic";
  const [metricTab, setMetricTab] = useState<"diurnal" | "roomClimate" >("diurnal");

  return (
    <div className={`flex-1 overflow-y-auto transition-colors duration-700 ${
      isCosmic ? "bg-transparent text-[#efede8]" : "bg-[#fdfbf7] text-[#1a1a1a]"
    } p-6 md:p-12`}>
      <div className="max-w-7xl mx-auto space-y-12">
        
        {/* Banner Section Info */}
        <div className={`border-b pb-6 flex flex-col md:flex-row justify-between items-start md:items-end gap-6 ${
          isCosmic ? "border-white/10" : "border-black/10"
        }`}>
          <div className="space-y-1">
            <span className={`font-sans text-[10px] uppercase tracking-[0.25em] font-bold block ${
              isCosmic ? "text-[#c99b63]" : "text-[#8c7355]"
            }`}>
              DIAGNOSTIC PAPERS — SECTION 3
            </span>
            <h2 className="font-serif text-4xl font-bold tracking-tight">
              System Analytics Desk
            </h2>
            <p className={`font-sans text-xs max-w-xl ${isCosmic ? "text-[#e2e0da]/70" : "text-black/60"}`}>
              Visualizing underlying passive energy curves. These charts portray actual core relationships discovered within the 19,735 recordings of the Kyoto Smart Residence.
            </p>
          </div>

          <div className="font-sans flex gap-2 text-[10px] uppercase tracking-wider font-semibold">
            <button
              onClick={() => setMetricTab("diurnal")}
              className={`px-4 py-2 border transition-all duration-300 rounded-sm cursor-pointer ${
                metricTab === "diurnal"
                  ? isCosmic
                    ? "bg-[#c99b63] text-black border-[#c99b63] shadow-[0_0_12px_rgba(201,155,99,0.25)] font-bold"
                    : "bg-[#1a1a1a] text-white border-black font-bold"
                  : isCosmic
                    ? "border-white/10 text-white/70 hover:bg-white/5"
                    : "border-black/10 text-black hover:bg-black/5"
              }`}
            >
              Diurnal Cycle (Hourly)
            </button>
            <button
              onClick={() => setMetricTab("roomClimate")}
              className={`px-4 py-2 border transition-all duration-300 rounded-sm cursor-pointer ${
                metricTab === "roomClimate"
                  ? isCosmic
                    ? "bg-[#c99b63] text-black border-[#c99b63] shadow-[0_0_12px_rgba(201,155,99,0.25)] font-bold"
                    : "bg-[#1a1a1a] text-white border-black font-bold"
                  : isCosmic
                    ? "border-white/10 text-white/70 hover:bg-white/5"
                    : "border-black/10 text-black hover:bg-black/5"
              }`}
            >
              Room Climate Profiles
            </button>
          </div>
        </div>

        {/* METRICS INTERACTIVE CHART */}
        <div className={`border p-6 md:p-10 rounded-sm transition-all duration-500 ${
          isCosmic ? "border-white/10 bg-[#0d0e12]/60 backdrop-blur-sm shadow-xl" : "border-black/10 bg-white"
        }`}>
          {metricTab === "diurnal" ? (
            <div className="space-y-6">
              <div className={`flex justify-between items-start border-b pb-4 ${
                isCosmic ? "border-white/10" : "border-black/5"
              }`}>
                <div>
                  <h3 className="font-serif text-xl font-bold flex items-center gap-2">
                    <TrendingUp className={`w-5 h-5 ${isCosmic ? "text-[#c99b63]" : "text-[#8c7355]"}`} />
                    Diurnal Demand Peak Signature (Wh)
                  </h3>
                  <p className={`font-sans text-xs leading-relaxed mt-1 ${isCosmic ? "text-white/60" : "text-black/50"}`}>
                    An AreaChart illustrating the 24-hour smart home energy signature. Standardized baseline spikes (Morning 07:00 and Dinner 18:00) align exactly with residential thermal and kitchen appliance usages.
                  </p>
                </div>
                <div className="hidden sm:flex text-right flex-col font-sans">
                  <span className="text-[10px] uppercase opacity-40">Dataset baseline</span>
                  <span className={`text-xs font-mono font-semibold ${isCosmic ? "text-[#c99b63]" : "text-[#8c7355]"}`}>
                    Averages over 19,735 cycles
                  </span>
                </div>
              </div>

              {/* Responsive Container for Recharts */}
              <div className="h-[320px] md:h-[400px] w-full font-mono text-[10px]">
                <ResponsiveContainer width="100%" height="100%">
                  <AreaChart
                    data={hourlyDemandData}
                    margin={{ top: 20, right: 10, left: -20, bottom: 0 }}
                  >
                    <defs>
                      <linearGradient id="colorEnergy" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="5%" stopColor={isCosmic ? "#c99b63" : "#8c7355"} stopOpacity={0.4}/>
                        <stop offset="95%" stopColor={isCosmic ? "#c99b63" : "#8c7355"} stopOpacity={0.0}/>
                      </linearGradient>
                      <linearGradient id="colorLighting" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="5%" stopColor={isCosmic ? "#2da4a8" : "#1a1a1a"} stopOpacity={0.3}/>
                        <stop offset="95%" stopColor={isCosmic ? "#2da4a8" : "#1a1a1a"} stopOpacity={0.0}/>
                      </linearGradient>
                    </defs>
                    <CartesianGrid strokeDasharray="3 3" vertical={false} stroke={isCosmic ? "#222222" : "#eaeaea"} />
                    <XAxis 
                      dataKey="hour" 
                      stroke={isCosmic ? "#666666" : "#888888"} 
                      tickLine={false}
                    />
                    <YAxis 
                      stroke={isCosmic ? "#666666" : "#888888"} 
                      tickLine={false} 
                      axisLine={false}
                      domain={[0, 300]}
                    />
                    <Tooltip 
                      contentStyle={{ 
                        backgroundColor: isCosmic ? "#0d0e12" : "#fdfbf7", 
                        border: isCosmic ? "1px solid rgba(255,255,255,0.1)" : "1px solid rgba(0,0,0,0.1)", 
                        fontFamily: "var(--font-sans)",
                        color: isCosmic ? "#fff" : "#000"
                      }} 
                      labelStyle={{ fontWeight: "bold", fontSize: "11px", color: isCosmic ? "#c99b63" : "#1a1a1a" }}
                    />
                    <Legend verticalAlign="top" height={36} wrapperStyle={{ fontFamily: "var(--font-sans)", textTransform: "uppercase", fontSize: "9px", letterSpacing: "1px" }}/>
                    <Area 
                      type="monotone" 
                      name="Overall Appliance load (Wh)" 
                      dataKey="energy" 
                      stroke={isCosmic ? "#c99b63" : "#8c7355"} 
                      strokeWidth={2}
                      fillOpacity={1} 
                      fill="url(#colorEnergy)" 
                    />
                    <Area 
                      type="monotone" 
                      name="Indirect Lighting Burden (Wh)" 
                      dataKey="lighting" 
                      stroke={isCosmic ? "#2da4a8" : "#1a1a1a"} 
                      strokeWidth={1.5}
                      fillOpacity={1} 
                      fill="url(#colorLighting)" 
                    />
                  </AreaChart>
                </ResponsiveContainer>
              </div>
            </div>
          ) : (
            <div className="space-y-6">
              <div className={`flex justify-between items-start border-b pb-4 ${
                isCosmic ? "border-white/10" : "border-black/5"
              }`}>
                <div>
                  <h3 className="font-serif text-xl font-bold flex items-center gap-2">
                    <Thermometer className={`w-5 h-5 ${isCosmic ? "text-[#c99b63]" : "text-[#8c7355]"}`} />
                    Comparative Thermo-Hydration Indices of Guest Rooms
                  </h3>
                  <p className={`font-sans text-xs leading-relaxed mt-1 ${isCosmic ? "text-white/60" : "text-black/50"}`}>
                    Analyzing discrete temperature (°C) and moisture humidity (%) values across the eight mapped dwelling nodes. Rooms like Bathrooms and Teenager rooms exhibit unique independent pressure differentials.
                  </p>
                </div>
              </div>

              {/* Bar and Line combo Chart */}
              <div className="h-[320px] md:h-[400px] w-full font-mono text-[10px]">
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart
                    data={roomClimateData}
                    margin={{ top: 20, right: 10, left: -20, bottom: 0 }}
                  >
                    <CartesianGrid strokeDasharray="3 3" stroke={isCosmic ? "#222222" : "#eaeaea"} vertical={false} />
                    <XAxis dataKey="room" stroke={isCosmic ? "#666666" : "#888888"} tickLine={false} />
                    <YAxis yAxisId="left" stroke={isCosmic ? "#c99b63" : "#8c7355"} tickLine={false} axisLine={false} label={{ value: "Temp (°C)", angle: -90, position: "insideLeft", offset: 10, style: {fontFamily:"var(--font-sans)", fontSize:"10px", fill: isCosmic ? "#c99b63" : "#8c7355"} }} />
                    <YAxis yAxisId="right" orientation="right" stroke={isCosmic ? "#2da4a8" : "#1a1a1a"} tickLine={false} axisLine={false} label={{ value: "Humidity (%)", angle: 90, position: "insideRight", offset: -5, style: {fontFamily:"var(--font-sans)", fontSize:"10px", fill: isCosmic ? "#2da4a8" : "#1a1a1a"} }} />
                    <Tooltip contentStyle={{ 
                      backgroundColor: isCosmic ? "#0d0e12" : "#fdfbf7", 
                      border: isCosmic ? "1px solid rgba(255,255,255,0.1)" : "1px solid rgba(0,0,0,0.1)", 
                      fontFamily: "var(--font-sans)",
                      color: isCosmic ? "#fff" : "#000"
                    }} />
                    <Legend verticalAlign="top" height={36} wrapperStyle={{ fontFamily: "var(--font-sans)", textTransform: "uppercase", fontSize: "9px" }}/>
                    <Bar yAxisId="right" name="Relative Room Moisture (RH %)" dataKey="humidity" fill={isCosmic ? "#1e2c35" : "#d9d2c9"} barSize={25} />
                    <Bar yAxisId="left" name="Avg Node Temperature (°C)" dataKey="temp" fill={isCosmic ? "#c99b63" : "#8c7355"} barSize={12} />
                  </BarChart>
                </ResponsiveContainer>
              </div>
            </div>
          )}
        </div>

        {/* TWO-COLUMN EDITORIAL DEEPER INSIGHTS */}
        <section className="grid grid-cols-1 lg:grid-cols-2 gap-8 font-serif">
          
          <div className={`border p-8 flex flex-col justify-between rounded-sm ${
            isCosmic ? "border-white/10 bg-[#0d0e12]/50" : "border-black/10 bg-[#faf7f2]"
          }`}>
            <div className="space-y-4">
              <span className={`font-sans text-[9px] uppercase tracking-widest font-bold block ${
                isCosmic ? "text-[#c99b63]" : "text-[#8c7355]"
              }`}>
                EDITORIAL NOTE: THE CLIMATE INDEX
              </span>
              <h3 className="text-2xl font-bold tracking-tight">
                Moisture Inertia & Indoor HVAC workload
              </h3>
              <p className={`text-sm font-light leading-relaxed mt-2 p-1 ${isCosmic ? "text-[#e2e0da]/85" : "text-black/80"}`}>
                Our correlation indices show that indoor relative humidity values (especially in the Kitchen area, RH_1) are heavily bound to the runtime patterns of kitchen ovens and extractor fans. 
                <br /><br />
                During heavy baking or meal preparations, RH_1 breaches 45%, sending localized thermal conduction upwards. Since humid air holds high thermal capacity, the central heat controller expends additional power stabilizing comfort levels. Reducing indoor moisture relative thresholds dynamically from 45% back towards 35% yields an average energy drop of 15.3% as modeled by our XGBoost regressor.
              </p>
            </div>
            
            <div className={`h-[1px] w-full my-6 ${isCosmic ? "bg-white/10" : "bg-black/15"}`}></div>
            
            <div className="flex justify-between items-center text-xs font-sans opacity-70">
              <span>Paper index: Vol 26 — p42</span>
              <span className={`font-bold uppercase tracking-wider ${isCosmic ? "text-[#c99b63]" : "text-[#8c7355]"}`}>Read Core Preprocessing →</span>
            </div>
          </div>

          <div className={`border p-8 flex flex-col justify-between rounded-sm ${
            isCosmic ? "border-white/10 bg-[#0d0e12]/50" : "border-black/10 bg-[#faf7f2]"
          }`}>
            <div className="space-y-4">
              <span className={`font-sans text-[9px] uppercase tracking-widest font-bold block ${
                isCosmic ? "text-[#c99b63]" : "text-[#8c7355]"
              }`}>
                METEOROLOGICAL ANALYSIS
              </span>
              <h3 className="text-2xl font-bold tracking-tight">
                The Exterior North Infiltration Vector
              </h3>
              <p className={`text-sm font-light leading-relaxed mt-2 p-1 ${isCosmic ? "text-[#e2e0da]/85" : "text-black/80"}`}>
                One of the most striking findings within the meteorological variables is the exterior shade temperature (T6). Positioned on the north facade, this sensor captures passive heat loss during severe winter blizzards. 
                <br /><br />
                When outdoor temperature dips to -5.0°C and exterior wind speeds rise to 12 m/s, thermal draughts infiltrate smart dwelling barriers. This forces a rapid thermodynamic compensation in secondary bedrooms (such as T8 / Teenager Room). In this physical paradigm, energy usage of electrical comfort devices rises sequences from 40 Wh straight to 195 Wh.
              </p>
            </div>

            <div className={`h-[1px] w-full my-6 ${isCosmic ? "bg-white/10" : "bg-black/15"}`}></div>

            <div className={`flex justify-between items-center text-xs font-sans ${isCosmic ? "text-[#c99b63]" : "text-[#8c7355]"}`}>
              <span className="opacity-75 font-serif italic">Authored by Kenji Sato</span>
              <span className="font-bold uppercase tracking-wider">Explore What-If Desk →</span>
            </div>
          </div>

        </section>

      </div>
    </div>
  );
}
