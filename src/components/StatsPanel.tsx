/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from "react";
import { Compass, Users, AlertTriangle, ShieldCheck, HeartCrack } from "lucide-react";
import { GameStats } from "../types";
import { motion } from "motion/react";

interface StatsPanelProps {
  stats: GameStats;
  lang?: "zh" | "en";
}

export const StatsPanel: React.FC<StatsPanelProps> = ({ stats, lang = "zh" }) => {
  const isEn = lang === "en";

  const items = [
    {
      id: "moral",
      name: isEn ? "Morality" : "道德感",
      value: stats.moral,
      color: "from-emerald-600 to-teal-500",
      bg: "bg-emerald-950/40",
      border: "border-emerald-500/20",
      icon: <ShieldCheck className="w-4 h-4 text-emerald-400" />,
      desc: isEn
        ? "Determines the protagonist's conscience and whether they cross a fatal boundary."
        : "决定主角的良知底线，会否越过致命界限"
    },
    {
      id: "relationships",
      name: isEn ? "Bond with Akai" : "与朋友关系",
      value: stats.relationships,
      color: "from-blue-600 to-indigo-500",
      bg: "bg-indigo-950/40",
      border: "border-indigo-500/20",
      icon: <Users className="w-4 h-4 text-blue-400" />,
      desc: isEn
        ? "Trust level with Akai, affecting critical division of risks and support."
        : "与阿凯的信任度，影响危险分工和协助"
    },
    {
      id: "risk",
      name: isEn ? "Risk Level" : "风险值",
      value: stats.risk,
      color: "from-amber-600 to-orange-500",
      bg: "bg-amber-950/40",
      border: "border-amber-500/20",
      icon: <Compass className="w-4 h-4 text-amber-400" />,
      desc: isEn
        ? "Current legal risk and security exposure. High values trigger severe investigation."
        : "当前的安保及法律暴露等级，过高随时引来传唤"
    },
    {
      id: "stress",
      name: isEn ? "Mental Stress" : "心理压力",
      value: stats.stress,
      color: "from-rose-600 to-red-500",
      bg: "bg-rose-950/40",
      border: "border-rose-500/20",
      icon: <AlertTriangle className="w-4 h-4 text-rose-400" />,
      desc: isEn
        ? "Mental trauma load from dysfunctional family and committed crimes."
        : "来自破碎家庭和犯恶产生的精神创伤负荷"
    }
  ];

  return (
    <div className="w-full flex flex-col gap-3 relative z-20">
      <div className="text-xs font-mono tracking-wider text-slate-500 uppercase px-1 flex justify-between items-center">
        <span>{isEn ? "PERSONAL ATTRIBUTES" : "个人状态指标 (SYSTEM ATTRIBUTES)"}</span>
        <span className="text-slate-400 font-semibold">16yo High Schooler</span>
      </div>

      <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
        {items.map((it) => {
          const percentage = Math.max(0, Math.min(100, it.value));
          return (
            <div
              key={it.id}
              id={`stat-${it.id}`}
              className={`p-3 rounded-lg border bg-slate-900/90 backdrop-blur-md transition-all ${it.border} shadow-lg`}
            >
              <div className="flex items-center justify-between mb-1">
                <div className="flex items-center gap-1.5 text-xs font-semibold text-slate-300">
                  {it.icon}
                  <span>{it.name}</span>
                </div>
                <span className="text-xs font-mono text-slate-400 font-bold">{percentage}%</span>
              </div>

              {/* Progress bar */}
              <div className="w-full h-1.5 bg-slate-800 rounded-full overflow-hidden mt-2 relative">
                <motion.div
                  className={`h-full bg-gradient-to-r ${it.color}`}
                  initial={{ width: 0 }}
                  animate={{ width: `${percentage}%` }}
                  transition={{ duration: 0.6, ease: "easeOut" }}
                />
              </div>

              <div className="hidden md:block text-[10px] text-slate-500 mt-1.5 leading-snug">
                {it.desc}
              </div>
            </div>
          );
        })}
      </div>

      {stats.violence > 0 && (
        <motion.div
          id="stat-violence-alert"
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          className="flex items-center gap-3 bg-red-950/50 border border-red-500/30 p-2.5 rounded-lg text-red-200 shadow-xl"
        >
          <div className="bg-red-900/80 p-1.5 rounded text-white animate-pulse">
            <HeartCrack className="w-5 h-5 text-red-400" />
          </div>
          <div className="flex-1 min-w-0">
            <div className="text-xs font-bold font-mono text-red-400 flex items-center gap-1">
              {isEn ? "WARNING: VIOLENCE OVERLOAD" : "警告：暴力倾向上升 (VIOLENCE OVERLOAD)"}
            </div>
            <p className="text-[11px] text-red-300 mt-0.5">
              {isEn ? (
                <>
                  Inner numbness rising: reached <span className="font-bold underline">{stats.violence}%</span>. Your assault actions broke through your psychological baseline.
                </>
              ) : (
                <>
                  内心麻木感递增：已到达 <span className="font-bold underline">{stats.violence}%</span>。殴打行为已破坏最后心理防线。
                </>
              )}
            </p>
          </div>
          <div className="text-xs font-mono bg-red-900/40 px-2 py-0.5 rounded border border-red-500/20 text-red-300">
            DANGEROUS
          </div>
        </motion.div>
      )}
    </div>
  );
};
