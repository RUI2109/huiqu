/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from "react";
import { motion } from "motion/react";

interface VisualSceneRendererProps {
  atmosphere: "rainy_heavy" | "rainy_light" | "indoor_dark" | "indoor_normal" | "night_alley" | "sunshine" | "iron_bar" | string;
}

export const VisualSceneRenderer: React.FC<VisualSceneRendererProps> = ({ atmosphere }) => {
  // Render high-fidelity realistic abstract environment graphics for cinema feel
  const renderAtmosphereGraphics = () => {
    switch (atmosphere) {
      case "rainy_heavy":
      case "rainy_light":
        return (
          <div className="absolute inset-0 bg-slate-950 overflow-hidden">
            {/* Dark rainy street backdrops */}
            <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(10,25,47,0.85)_0%,rgba(2,6,23,0.98)_100%)] z-0" />
            
            {/* Blinking neon light convenience store sign */}
            <div className="absolute top-1/4 right-[15%] flex flex-col items-center">
              <motion.div
                animate={{ opacity: [1, 0.4, 1, 0.9, 0.2, 1] }}
                transition={{ repeat: Infinity, duration: 4, ease: "easeInOut" }}
                className="text-[10px] font-mono tracking-widest text-cyan-400 border border-cyan-500/30 px-2 py-0.5 rounded shadow-[0_0_15px_rgba(34,211,238,0.25)] select-none uppercase"
              >
                24H OPEN
              </motion.div>
              <motion.div
                animate={{ opacity: [0.8, 1, 0.7, 1, 0.3, 0.8] }}
                transition={{ repeat: Infinity, duration: 3.5, ease: "easeInOut" }}
                className="text-xs font-black tracking-tighter text-rose-500 mt-1 select-none shadow-[0_0_12px_rgba(244,63,94,0.3)]"
              >
                便利店
              </motion.div>
            </div>

            {/* Street lamp light beam silhouette */}
            <div className="absolute top-0 left-[20%] w-48 h-full bg-gradient-to-b from-blue-900/10 via-blue-900/5 to-transparent origin-top -skew-x-12 blur-md" />

            {/* Wet road surface glares */}
            <div className="absolute bottom-0 inset-x-0 h-20 bg-gradient-to-t from-slate-900/40 via-blue-950/20 to-transparent flex justify-around">
              <div className="w-24 h-1.5 bg-cyan-500/10 blur px-2 rounded-full transform rotate-12" />
              <div className="w-16 h-1 bg-rose-500/10 blur rounded-full" />
            </div>
          </div>
        );

      case "indoor_dark":
        return (
          <div className="absolute inset-0 bg-slate-950 overflow-hidden">
            {/* School classroom in dark */}
            <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(15,23,42,0.9)_0%,rgba(3,7,18,1)_100%)] z-0" />
            
            {/* Distant window frame projection */}
            <div className="absolute inset-0 flex justify-center items-center opacity-10">
              <div className="w-[400px] h-[300px] border-4 border-slate-700/60 grid grid-cols-2 grid-rows-2">
                <div className="border border-slate-750" />
                <div className="border border-slate-750" />
                <div className="border border-slate-750" />
                <div className="border border-slate-750" />
              </div>
            </div>

            {/* Failing green emergency exit sign glow */}
            <div className="absolute top-4 left-6">
              <motion.div
                animate={{ opacity: [0.8, 0.6, 0.8, 0.2, 0.8] }}
                transition={{ repeat: Infinity, duration: 6 }}
                className="w-2.5 h-1.5 rounded bg-emerald-500/40 shadow-[0_0_10px_rgba(16,185,129,0.3)]"
              />
            </div>
            
            {/* Lonely desk shadow silhouette */}
            <div className="absolute bottom-[10%] left-[25%] w-1/2 h-16 bg-slate-900/20 rounded-xl skew-x-6 filter blur-xs" />
          </div>
        );

      case "indoor_normal":
        return (
          <div className="absolute inset-0 bg-slate-900 overflow-hidden">
            {/* Library / Teacher's office normal indoor light */}
            <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(30,41,59,0.7)_0%,rgba(15,23,42,0.95)_100%)] z-0" />
            
            {/* Warm incandescent lamp light beam projecting down */}
            <div className="absolute top-0 right-1/4 w-72 h-full bg-gradient-to-b from-amber-500/5 via-amber-500/2 to-transparent origin-top blur-lg" />
            
            {/* Bookcase geometric patterns */}
            <div className="absolute top-[15%] left-[8%] w-[250px] opacity-15 space-y-2">
              <div className="h-6 bg-slate-800/40 border-b border-slate-700/60 w-full" />
              <div className="h-6 bg-slate-800/40 border-b border-slate-700/60 w-3/4" />
              <div className="h-6 bg-slate-800/40 border-b border-slate-700/60 w-11/12" />
            </div>

            <div className="absolute bottom-6 right-12 w-48 text-right font-mono text-[9px] text-slate-500 opacity-30 select-none">
              FAC放学后 · 办公室
            </div>
          </div>
        );

      case "night_alley":
        return (
          <div className="absolute inset-0 bg-slate-950 overflow-hidden">
            {/* Late night streets/back alley */}
            <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(13,18,30,0.9)_0%,rgba(2,5,12,1)_100%)] z-0" />
            
            {/* Flickering yellow halogen streetlamp */}
            <div className="absolute top-4 left-1/3">
              <motion.div
                animate={{ scale: [1, 1.05, 0.95, 1], opacity: [0.9, 1, 0.6, 0.9] }}
                transition={{ repeat: Infinity, duration: 1.5 }}
                className="w-3 h-3 rounded-full bg-yellow-500/20 shadow-[0_0_20px_rgba(234,179,8,0.4)]"
              />
              <div className="w-24 h-48 bg-gradient-to-b from-yellow-500/5 to-transparent blur-md transform -translate-x-[42%]" />
            </div>

            {/* Toxic neon mist projection (pink and purple violet hue) */}
            <div className="absolute -bottom-10 -right-10 w-96 h-96 bg-[radial-gradient(circle_at_center,rgba(168,85,247,0.06)_0%,transparent_70%)] blur-2xl" />
            <div className="absolute -bottom-10 -left-10 w-80 h-90 bg-[radial-gradient(circle_at_center,rgba(59,130,246,0.04)_0%,transparent_70%)] blur-2xl" />

            {/* Industrial fence outline vector */}
            <div className="absolute inset-x-0 bottom-0 h-28 grid grid-cols-12 gap-0.5 opacity-10">
              {Array.from({ length: 12 }).map((_, i) => (
                <div key={i} className="h-full border-r border-slate-650" />
              ))}
            </div>
          </div>
        );

      case "sunshine":
        return (
          <div className="absolute inset-0 bg-slate-900 overflow-hidden">
            {/* Train station bus sunrise / Golden hour path */}
            <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(45,30,15,0.7)_0%,rgba(15,23,42,0.98)_100%)] z-0" />
            
            {/* Volumetric golden light pillars */}
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_left,rgba(245,158,11,0.15)_0%,transparent_60%)]" />
            
            {/* Sunshine beams flashing diagonally */}
            <motion.div
              animate={{ opacity: [0.4, 0.6, 0.4] }}
              transition={{ repeat: Infinity, duration: 8, ease: "easeInOut" }}
              className="absolute -top-[50%] -left-[20%] w-full h-[200%] bg-gradient-to-r from-amber-500/5 via-amber-500/10 to-transparent transform rotate-[35deg] blur-xl origin-top-left"
            />
            
            {/* Golden dust specks floating */}
            <div className="absolute inset-0 pointer-events-none z-10 opacity-30">
              <div className="absolute w-1 h-1 bg-amber-400 rounded-full top-[10%] left-[20%] animate-pulse" />
              <div className="absolute w-1.5 h-1.5 bg-amber-300 rounded-full top-[40%] left-[50%] animate-ping" />
              <div className="absolute w-1 h-1 bg-amber-400 rounded-full top-[70%] left-[80%] animate-pulse" />
            </div>
          </div>
        );

      case "iron_bar":
        return (
          <div className="absolute inset-0 bg-slate-950 overflow-hidden">
            {/* Prison cells / police custody / final cage atmosphere */}
            <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(25,10,10,0.8)_0%,rgba(5,5,10,1)_100%)] z-0" />
            
            {/* Occasional cold police emergency red-blue siren flares */}
            <motion.div
              animate={{
                backgroundColor: [
                  "rgba(220,38,38,0.06)",
                  "rgba(30,58,138,0.04)",
                  "rgba(220,38,38,0.06)"
                ]
              }}
              transition={{ repeat: Infinity, duration: 3, ease: "easeInOut" }}
              className="absolute inset-0"
            />
            
            {/* Heavy iron cage silhouette grids */}
            <div className="absolute inset-0 flex justify-around opacity-25">
              <div className="w-1.5 h-full bg-black border-r border-slate-900" />
              <div className="w-1.5 h-full bg-black border-r border-slate-900" />
              <div className="w-1.5 h-full bg-black border-r border-slate-900" />
              <div className="w-1.5 h-full bg-black border-r border-slate-900" />
              <div className="w-1.5 h-full bg-black border-r border-slate-900" />
            </div>

            {/* Tiny high wall prison window spotlight */}
            <div className="absolute top-[10%] left-[8%] w-12 h-10 border border-slate-800/40 bg-slate-900/30 flex justify-center items-center">
              <div className="w-[1px] h-full bg-slate-850" />
              <div className="w-[1px] h-full bg-slate-850 ml-3" />
            </div>
            <div className="absolute top-[12%] left-6 w-32 h-64 bg-gradient-to-b from-slate-100/3 to-transparent origin-top -skew-x-[25deg] blur-sm" />
          </div>
        );

      default:
        return (
          <div className="absolute inset-0 bg-slate-950">
            <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(15,23,42,0.8)_0%,rgba(2,6,23,0.98)_100%)]" />
          </div>
        );
    }
  };

  return (
    <div className="absolute inset-0 z-0 select-none overflow-hidden rounded-xl">
      {renderAtmosphereGraphics()}
      
      {/* Visual grain film filter overhead */}
      <div className="absolute inset-0 pointer-events-none opacity-[0.025] mix-blend-overlay bg-[url('data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHdpZHRoPSI0IiBoZWlnaHQ9IjQiPgo8cmVjdCB3aWR0aD0iNCIgaGVpZHRoPSI0IiBmaWxsPSIjZmZmIiBmaWxsLW9wYWNpdHk9Ii4xNSIvPgo8L3N2Zz4=')] bg-repeat" />
    </div>
  );
};
