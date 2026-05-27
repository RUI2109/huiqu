/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from "react";
import { Trophy, HelpCircle, X, ShieldAlert, Sunrise, Coffee } from "lucide-react";
import { CompletedEnding } from "../types";

interface EndingGalleryProps {
  unlockedEndings: CompletedEnding[];
  isOpen: boolean;
  onClose: () => void;
}

export const EndingGallery: React.FC<EndingGalleryProps> = ({
  unlockedEndings,
  isOpen,
  onClose
}) => {
  if (!isOpen) return null;

  const ALL_ENDINGS = [
    {
      code: "1724",
      title: "宿命：编号1724",
      type: "bad",
      icon: <ShieldAlert className="w-8 h-8 text-rose-500 animate-pulse" />,
      unlockHint: "放学进入便利店，跟随本能冲上去拦住收银员，与同伙一同沉沦底层...",
      description: "绝望的囚房，冰冷的水泥灰墙与铁窗。没人呼唤你的姓名，仅留下那一纸处分通知与终生的沉痛回响。",
      theme: "border-rose-950/80 bg-rose-950/10 shadow-rose-950/30 text-rose-200"
    },
    {
      code: "凌晨六点",
      title: "宿命：凌晨六点",
      type: "good",
      icon: <Sunrise className="w-8 h-8 text-amber-400" />,
      unlockHint: "冷静追问阿凯钱财来源并坚决拒绝，留在办公室接手自力更生的兼职勤学路...",
      description: "乘上驶向黎明的早班公交车，温热的旭日穿透玻璃落于肩头。你收到了母亲发来的平和微信，世界为你敞开了光明坦荡的门路。",
      theme: "border-amber-950/80 bg-amber-950/10 shadow-amber-950/30 text-amber-200"
    },
    {
      code: "没有消息的人",
      title: "宿命：没有消息的人",
      type: "normal",
      icon: <Coffee className="w-8 h-8 text-cyan-400" />,
      unlockHint: "放学跟着阿凯走到便利店，突发危机时选择抛下同伴独自跑走。往后维持沉默...",
      description: "没有犯过罪大恶极的坏事，也没有踏足真正明媚的前程。碌碌无为在深夜的超市里做着收银员，独自品评命运留白中的那些虚空。",
      theme: "border-cyan-950/80 bg-cyan-950/10 shadow-cyan-950/30 text-cyan-200"
    }
  ];

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/90 backdrop-blur-md">
      <div className="w-full max-w-2xl bg-slate-900 border border-slate-800 rounded-xl overflow-hidden shadow-2xl flex flex-col max-h-[85vh]">
        {/* Header */}
        <div className="flex items-center justify-between p-4 border-b border-slate-800 bg-slate-950/40">
          <div className="flex items-center gap-2">
            <Trophy className="w-5 h-5 text-amber-400" />
            <h2 className="text-sm font-bold text-slate-100 tracking-wider">
              折纸命运陈列馆 (UNLOCKABLE DESTINIES)
            </h2>
            <span className="text-xs bg-slate-800 text-slate-400 px-2.5 py-0.5 rounded-full font-mono">
              解锁率: {unlockedEndings.length} / 3
            </span>
          </div>
          <button
            onClick={onClose}
            className="text-slate-400 hover:text-slate-100 p-1.5 rounded-lg hover:bg-slate-800 transition-colors"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Gallery Contents */}
        <div className="p-4 overflow-y-auto space-y-4 flex-1">
          <p className="text-xs text-slate-400 leading-relaxed font-sans">
            你的每一次决定都微弱而深邃地拉扯着你的命运轨迹。一共有三个主要的剧本宿命终局，收集所有的结局卡，体味那些灰色选择背后的错步或者悔悟。
          </p>

          <div className="space-y-3.5">
            {ALL_ENDINGS.map((ending) => {
              const unlockInfo = unlockedEndings.find((u) => u.code === ending.code);
              const isUnlocked = !!unlockInfo;

              return (
                <div
                  key={ending.code}
                  className={`border rounded-xl p-4 flex flex-col md:flex-row gap-4 transition-all duration-300 ${
                    isUnlocked
                      ? `${ending.theme} shadow-lg scale-[1.01]`
                      : "border-slate-800 bg-slate-950/20 text-slate-500 hover:border-slate-700/60"
                  }`}
                >
                  <div className="flex items-start justify-center md:items-center">
                    {isUnlocked ? (
                      <div className="p-3 bg-slate-900/80 rounded-xl border border-slate-800/80">
                        {ending.icon}
                      </div>
                    ) : (
                      <div className="p-3 bg-slate-900/30 rounded-xl border border-slate-800/40 opacity-40">
                        <HelpCircle className="w-8 h-8 text-slate-600" />
                      </div>
                    )}
                  </div>

                  <div className="flex-1 space-y-1">
                    <div className="flex flex-col md:flex-row md:items-center justify-between gap-1">
                      <span
                        className={`text-sm font-bold tracking-wide ${
                          isUnlocked ? "text-slate-100" : "text-slate-600"
                        }`}
                      >
                        {isUnlocked ? ending.title : "【 命运支点 · 未解锁 】"}
                      </span>
                      {isUnlocked && (
                        <span className="text-[10px] font-mono text-slate-400 bg-slate-800/60 px-2 py-0.5 rounded border border-slate-700/30 self-start md:self-auto">
                          达成时间: {new Date(unlockInfo.unlockedAt).toLocaleString()}
                        </span>
                      )}
                    </div>

                    <p className="text-xs leading-relaxed">
                      {isUnlocked ? ending.description : "【该终章剧情当前被厚重的灰雾笼罩，亟待在岁月的河流中开辟新的命运轨迹。】"}
                    </p>

                    {!isUnlocked && (
                      <div className="text-[10px] font-mono text-slate-600/80 italic mt-1.5">
                        [ 抉择的河流静静流淌，等待在故事世界里探寻新的因果 ]
                      </div>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
};
