/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, useEffect, useRef, useMemo } from "react";
import {
  BookOpen,
  Volume2,
  VolumeX,
  RefreshCw,
  Trophy,
  Play,
  ArrowRight,
  Sparkles,
  RotateCcw,
  AlertCircle,
  Smartphone,
  Check
} from "lucide-react";
import { NARRATIVE_TREE, GameStats, CompletedEnding, NarrativeNode } from "./types";
import { NARRATIVE_TREE_EN } from "./narrativeEn";
import { sound } from "./components/SoundEngine";
import { RainEffect } from "./components/RainEffect";
import { StatsPanel } from "./components/StatsPanel";
import { EndingGallery } from "./components/EndingGallery";
import { SmartPhone } from "./components/SmartPhone";
import { VisualSceneRenderer } from "./components/VisualSceneRenderer";
import { motion, AnimatePresence } from "motion/react";

const INITIAL_STATS: GameStats = {
  moral: 50,
  relationships: 30,
  risk: 10,
  stress: 50,
  violence: 0
};

export default function App() {
  // Game system state
  const [isPlaying, setIsPlaying] = useState<boolean>(false);
  const [currentNodeId, setCurrentNodeId] = useState<string>("start");
  const [stats, setStats] = useState<GameStats>(INITIAL_STATS);
  const [isMuted, setIsMuted] = useState<boolean>(false);
  const [isGalleryOpen, setIsGalleryOpen] = useState<boolean>(false);
  const [isPhoneOpenOnMobile, setIsPhoneOpenOnMobile] = useState<boolean>(false);
  const [systemTime, setSystemTime] = useState<string>("18:05");

  // Persistent Language selection State: "zh" or "en"
  const [lang, setLang] = useState<"zh" | "en">(() => {
    const saved = localStorage.getItem("grayzone_lang");
    return (saved === "en" || saved === "zh") ? saved : "zh";
  });

  const isEn = lang === "en";

  const handleSetLang = (newLang: "zh" | "en") => {
    setLang(newLang);
    localStorage.setItem("grayzone_lang", newLang);
  };

  const activeTree = useMemo(() => {
    return lang === "en" ? NARRATIVE_TREE_EN : NARRATIVE_TREE;
  }, [lang]);

  useEffect(() => {
    // Keep digital clock fresh
    const interval = setInterval(() => {
      const now = new Date();
      const min = String(now.getMinutes()).padStart(2, "0");
      const hrs = String(now.getHours()).padStart(2, "0");
      setSystemTime(`${hrs}:${min}`);
    }, 60000);
    return () => clearInterval(interval);
  }, []);

  // Unlocked endings loaded from localStorage
  const [unlockedEndings, setUnlockedEndings] = useState<CompletedEnding[]>(() => {
    const saved = localStorage.getItem("grayzone_unlocked_endings");
    return saved ? JSON.parse(saved) : [];
  });

  // Dialogue line-by-line streaming control
  const [currentLineIndex, setCurrentLineIndex] = useState<number>(0);
  const [displayedText, setDisplayedText] = useState<string>("");
  const [isLineFinished, setIsLineFinished] = useState<boolean>(false);
  
  const currentNode: NarrativeNode = useMemo(() => {
    return activeTree[currentNodeId] || activeTree["start"];
  }, [activeTree, currentNodeId]);

  const currentLine = useMemo(() => {
    return currentNode.lines[currentLineIndex];
  }, [currentNode, currentLineIndex]);

  // Audio system synchronization
  useEffect(() => {
    if (isPlaying) {
      sound.setRain(currentNode.rainIntensity || "none");
      const totalLoad = stats.stress + stats.risk + stats.violence;
      sound.setBpm(60 + totalLoad * 0.5);
    } else {
      sound.setRain("none");
    }
  }, [isPlaying, currentNode.rainIntensity, stats.stress, stats.risk, stats.violence]);

  // Typewriter text generator effect
  const typingTimerRef = useRef<number | null>(null);

  useEffect(() => {
    if (!currentLine) return;
    
    setDisplayedText("");
    setIsLineFinished(false);
    
    if (typingTimerRef.current) {
      window.clearInterval(typingTimerRef.current);
    }

    const fullText = currentLine.text;
    let index = 0;

    typingTimerRef.current = window.setInterval(() => {
      index++;
      setDisplayedText(fullText.substring(0, index));
      sound.playClick();

      if (index >= fullText.length) {
        if (typingTimerRef.current) {
          window.clearInterval(typingTimerRef.current);
        }
        setIsLineFinished(true);
      }
    }, 38); // characters per ms

    return () => {
      if (typingTimerRef.current) {
        window.clearInterval(typingTimerRef.current);
      }
    };
  }, [currentLine, currentLineIndex]);

  // Skip typing and complete current line instantly
  const skipTyping = () => {
    if (!currentLine || isLineFinished) return;
    if (typingTimerRef.current) {
      window.clearInterval(typingTimerRef.current);
    }
    setDisplayedText(currentLine.text);
    setIsLineFinished(true);
  };

  // Move to next line inside dialogue
  const handleNextLine = () => {
    if (!isLineFinished) {
      skipTyping();
      return;
    }
    if (currentLineIndex < currentNode.lines.length - 1) {
      setCurrentLineIndex((prev) => prev + 1);
    }
  };

  const isLastLine = currentLineIndex >= currentNode.lines.length - 1;

  // Listen for Enter/Space to advance lines
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (!isPlaying) return;
      if (isGalleryOpen || isPhoneOpenOnMobile) return;

      if (e.key === "Enter" || e.key === " ") {
        e.preventDefault();
        if (!isLineFinished) {
          skipTyping();
        } else if (!isLastLine) {
          handleNextLine();
        }
      }
    };
    
    window.addEventListener("keydown", handleKeyDown);
    return () => {
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [isPlaying, isLineFinished, isLastLine, isGalleryOpen, isPhoneOpenOnMobile, currentLineIndex, currentNode]);

  // Handler for choices selection
  const handleSelectChoice = (nextNodeId: string, statChanges?: Partial<GameStats>, violenceAlert?: boolean) => {
    sound.playTransition();

    // Calculate new stats
    setStats((prev) => {
      const nextStats = { ...prev };
      if (statChanges) {
        Object.entries(statChanges).forEach(([key, value]) => {
          const k = key as keyof GameStats;
          nextStats[k] = Math.max(0, Math.min(100, prev[k] + value));
        });
      }
      if (violenceAlert) {
        nextStats.violence = Math.max(0, Math.min(100, prev.violence + 35));
      }
      return nextStats;
    });

    // Check if the target node results in an ending
    const targetNode = activeTree[nextNodeId];
    if (targetNode && targetNode.endingCode) {
      registerEnding(targetNode.endingCode, targetNode.title);
    }

    // Advance narrative node
    setCurrentNodeId(nextNodeId);
    setCurrentLineIndex(0);
    setDisplayedText("");
    setIsLineFinished(false);
  };

  // Register unlocked endings in localStorage
  const registerEnding = (code: string, title: string) => {
    setUnlockedEndings((prev) => {
      if (prev.some((e) => e.code === code)) return prev;

      const newEnding: CompletedEnding = {
        code,
        title,
        description: "", // Fetched dynamically in Gallery view
        unlockedAt: new Date().toISOString()
      };

      const updated = [...prev, newEnding];
      localStorage.setItem("grayzone_unlocked_endings", JSON.stringify(updated));
      return updated;
    });
  };

  // Reset current game playthrough & return to main menu
  const resetGame = () => {
    sound.playTransition();
    setIsPlaying(false);
    setCurrentNodeId("start");
    setCurrentLineIndex(0);
    setDisplayedText("");
    setIsLineFinished(false);
    setStats(INITIAL_STATS);
  };

  const handleStartGame = () => {
    sound.init();
    setIsPlaying(true);
    setCurrentNodeId("start");
    setCurrentLineIndex(0);
    setStats(INITIAL_STATS);
  };

  const toggleMute = () => {
    const nextMuted = !isMuted;
    setIsMuted(nextMuted);
    sound.setMuted(nextMuted);
  };

  // Theme styling calculations based on scene mood
  const currentTheme = useMemo(() => {
    const atmos = currentNode?.bgAtmosphere;
    if (atmos === "sunshine") {
      return {
        bg: "bg-slate-950",
        cardBg: "bg-slate-900/90 border-amber-500/15",
        text: "text-slate-200",
        glow: "shadow-amber-500/5",
        badge: "bg-amber-950/60 border-amber-800/40 text-amber-300"
      };
    }
    if (atmos === "iron_bar") {
      return {
        bg: "bg-slate-950",
        cardBg: "bg-slate-950/95 border-red-500/25",
        text: "text-slate-300",
        glow: "shadow-red-500/10",
        badge: "bg-red-950/60 border-red-800/50 text-red-300"
      };
    }
    if (atmos === "night_alley") {
      return {
        bg: "bg-slate-950",
        cardBg: "bg-slate-900/90 border-sky-500/15",
        text: "text-slate-300",
        glow: "shadow-sky-500/5",
        badge: "bg-sky-950/60 border-sky-800/40 text-sky-300"
      };
    }
    // Default slate dark
    return {
      bg: "bg-slate-950",
      cardBg: "bg-slate-900/80 border-slate-800",
      text: "text-slate-300",
      glow: "shadow-slate-500/5",
      badge: "bg-slate-850 border-slate-700 text-slate-300"
    };
  }, [currentNode]);

  // Helper speaker localization mapper for UI tag display
  const translateSpeaker = (speaker?: string) => {
    if (!speaker) return "";
    if (lang === "zh") return speaker;
    const mapping: Record<string, string> = {
      "你": "You",
      "阿凯": "Akai",
      "班主任": "Teacher",
      "英语老师": "English Teacher",
      "老师": "Teacher",
      "收银员": "Cashier",
      "黄毛": "Thug",
      "黄毛混混": "Thug",
      "黄毛大哥": "Yellow-hair Boss",
      "被害人": "Victim",
      "警官A": "Officer A",
      "警官B": "Officer B",
      "警官": "Officer",
      "母亲": "Mother",
      "图书管理员": "Librarian",
      "系统提示": "System Alert",
      "System": "System"
    };
    return mapping[speaker] || speaker;
  };

  return (
    <div className={`min-h-screen ${currentTheme.bg} text-slate-100 flex flex-col font-sans transition-colors duration-1000 select-none relative overflow-x-hidden`}>
      {/* Background Rain Particle overlay during active VN */}
      {isPlaying && <RainEffect intensity={currentNode.rainIntensity || "none"} />}

      {/* Splash Screen / Setup Dashboard */}
      {!isPlaying ? (
        <div className="flex-1 flex flex-col justify-center items-center py-12 px-4 relative z-20">
          <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(30,41,59,0.3),rgba(15,23,42,1))] pointer-events-none" />
          
          <div className="w-full max-w-xl text-center space-y-8 relative z-10">
            <motion.div
              initial={{ opacity: 0, y: -20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
              className="space-y-3"
            >
              <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full border border-slate-800 bg-slate-900/60 text-xs font-mono tracking-wider text-slate-400">
                <Sparkles className="w-3.5 h-3.5 text-amber-500 animate-pulse" />
                <span>INTERACTIVE NOVEL DECALOGUE</span>
              </div>
              <h1 className="text-5xl md:text-6xl font-black tracking-widest text-slate-100 uppercase py-2 bg-gradient-to-r from-slate-200 via-slate-400 to-slate-200 bg-clip-text text-transparent leading-none">
                {isEn ? "Gray Zone" : "灰区"}
              </h1>
              <p className="text-xs font-mono tracking-widest text-slate-500 uppercase">
                Gray Zone: A Narrative Path of Moral Cracks
              </p>
            </motion.div>

            {/* Language Selector component in Main Dashboard */}
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.2 }}
              className="flex justify-center items-center gap-2 bg-slate-900/40 p-1.5 rounded-lg border border-slate-800/60 backdrop-blur-md w-fit mx-auto"
            >
              <button
                onClick={() => handleSetLang("zh")}
                className={`flex items-center gap-1.5 px-4 py-1.5 rounded-md text-xs font-semibold tracking-wider font-sans transition-all cursor-pointer ${
                  lang === "zh"
                    ? "bg-slate-100 text-slate-950 font-bold shadow-md"
                    : "text-slate-400 hover:text-slate-100"
                }`}
              >
                {lang === "zh" && <Check className="w-3 h-3 stroke-[2.5]" />}
                简体中文
              </button>
              <button
                onClick={() => handleSetLang("en")}
                className={`flex items-center gap-1.5 px-4 py-1.5 rounded-md text-xs font-semibold tracking-wider font-sans transition-all cursor-pointer ${
                  lang === "en"
                    ? "bg-slate-100 text-slate-950 font-bold shadow-md"
                    : "text-slate-400 hover:text-slate-100"
                }`}
              >
                {lang === "en" && <Check className="w-3 h-3 stroke-[2.5]" />}
                English
              </button>
            </motion.div>

            {/* Dashboard details */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.3 }}
              className="bg-slate-900/80 border border-slate-800 p-6 rounded-xl text-left space-y-4 shadow-2xl backdrop-blur-md"
            >
              <div className="space-y-1">
                <h3 className="text-xs font-bold font-mono tracking-wider text-slate-400 uppercase">
                  {isEn ? "CHARACTER DOSSIER (SIMULATOR DOSSIER)" : "角色背景及预设条件 (SIMULATOR DOSSIER)"}
                </h3>
                <div className="h-px bg-slate-800 w-full" />
              </div>

              <div className="space-y-3 text-xs leading-relaxed text-slate-400">
                <p>
                  {isEn ? (
                    <>You simulate the life of a <span className="text-slate-200 font-bold">16-year-old high schooler</span>.</>
                  ) : (
                    <>你将扮演一名 <span className="text-slate-200 font-bold">16 岁的高中生</span>。</>
                  )}
                </p>
                <div className="grid grid-cols-2 gap-2 text-[11px] font-mono mt-1">
                  <div className="bg-slate-950/60 border border-slate-850 p-2.5 rounded text-slate-300">
                    <span className="text-slate-500 block mb-0.5">{isEn ? "Family Burden:" : "家庭重担:"}</span>
                    {isEn ? "Severe father alcoholism, chronic mother absence" : "父亲长期重度酗酒，母亲常年缺位"}
                  </div>
                  <div className="bg-slate-950/60 border border-slate-850 p-2.5 rounded text-slate-300">
                    <span className="text-slate-500 block mb-0.5">{isEn ? "Straitened Circumstances:" : "处境窘迫:"}</span>
                    {isEn ? "Marginalized at school, absolutely penniless" : "学校内被边缘化，口袋分文无存"}
                  </div>
                </div>
                <p>
                  {isEn ? (
                    <>Roaming the dark alleys on thunderous rainy days. Every choice will dynamically forge your of: <span className="text-slate-200 font-bold">【 Morality, Bond, Risk, and Stress 】</span>, shaping your eventual destination.</>
                  ) : (
                    <>你游荡在放学后的雷雨黑巷。每一次抉择都将动态改变你的<span className="text-slate-200 font-bold">【 道德感、友情纽带、法律暴露风险、心理压力 】</span>四大终生印记。</>
                  )}
                </p>
              </div>
            </motion.div>

            {/* Dashboard Actions */}
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4 }}
              className="flex flex-col sm:flex-row gap-3.5 justify-center items-center"
            >
              <button
                onClick={handleStartGame}
                id="btn-enter"
                className="w-full sm:w-auto flex items-center justify-center gap-2 px-8 py-3.5 rounded-lg font-bold text-sm bg-slate-100 hover:bg-white text-slate-950 transition-all shadow-xl hover:-translate-y-0.5 cursor-pointer"
              >
                <Play className="w-4 h-4 fill-current" />
                {isEn ? "Enter Gray Zone" : "进入《灰区》"}
              </button>

              <button
                onClick={() => setIsGalleryOpen(true)}
                id="btn-gallery-start"
                className="w-full sm:w-auto flex items-center justify-center gap-2 px-6 py-3.5 rounded-lg font-bold text-sm bg-slate-900 hover:bg-slate-850 text-slate-300 border border-slate-800 transition-all hover:-translate-y-0.5 cursor-pointer"
              >
                <Trophy className="w-4 h-4 text-amber-400" />
                {isEn ? `Destiny Gallery (${unlockedEndings.length}/3)` : `宿命陈列室 (${unlockedEndings.length}/3)`}
              </button>
            </motion.div>
          </div>
        </div>
      ) : (
        /* Active Game Screen */
        <div className="flex-1 flex flex-col relative z-20 max-w-7xl mx-auto w-full px-4 py-3 md:py-6 gap-4">
          
          {/* Top cinematic navigation stats header */}
          <div className="flex flex-col md:flex-row md:items-center justify-between border-b border-slate-800/80 pb-3 bg-slate-950/40 backdrop-blur-md px-3 rounded-lg py-2 gap-2">
            <div className="flex items-center gap-3">
              <span className="text-[10px] font-mono font-bold tracking-widest text-[#22d3ee] bg-cyan-950/40 border border-cyan-800/40 px-2 py-0.5 rounded uppercase leading-none">
                {currentNode.chapter ? currentNode.chapter.toUpperCase() : "CHAPTER 01"}
              </span>
              <h2 className="text-sm font-black tracking-widest text-slate-100 font-sans uppercase">
                {isEn ? `Gray Zone · ${currentNode.title}` : `《灰区》 · ${currentNode.title}`}
              </h2>
            </div>

            {/* Quick action control cluster */}
            <div className="flex items-center justify-between md:justify-end gap-3.5 w-full md:w-auto">
              {/* Responsive Phone Toggle Trigger for Mobile Devices */}
              <button
                onClick={() => setIsPhoneOpenOnMobile(!isPhoneOpenOnMobile)}
                id="btn-phone-toggle"
                className="lg:hidden flex items-center gap-1.5 px-3 py-1.5 rounded bg-slate-900 border border-slate-800 text-xs font-mono font-bold hover:bg-slate-850 active:scale-95 text-slate-300 transition-all duration-200 cursor-pointer"
              >
                <Smartphone className="w-3.5 h-3.5 text-blue-400" />
                <span>{isEn ? "SMS Log" : "电子短信系统"}</span>
                <span className="w-1.5 h-1.5 bg-rose-500 rounded-full animate-pulse" />
              </button>

              <div className="flex items-center gap-2">
                {/* Instant Language switcher button inside gameplay */}
                <button
                  onClick={() => handleSetLang(lang === "zh" ? "en" : "zh")}
                  id="btn-lang-toggle"
                  title={isEn ? "切换为中文" : "Switch to English"}
                  className="px-2.5 py-1.5 rounded border border-slate-800 bg-slate-900/60 text-xs font-mono font-bold text-slate-300 hover:text-slate-100 transition-all cursor-pointer"
                >
                  {lang === "zh" ? "EN" : "ZH"}
                </button>

                <button
                  onClick={toggleMute}
                  title={isMuted ? (isEn ? "Unmute Ambient" : "解禁环境声效") : (isEn ? "Mute Ambient" : "静音环境声效")}
                  id="btn-mute"
                  className="p-1.5 rounded border border-slate-800 bg-slate-900/60 text-slate-400 hover:text-slate-100 hover:bg-slate-800 transition-all cursor-pointer"
                >
                  {isMuted ? <VolumeX className="w-4 h-4" /> : <Volume2 className="w-4 h-4" />}
                </button>

                <button
                  onClick={() => setIsGalleryOpen(true)}
                  title={isEn ? "Memory Gallery" : "故事收藏夹"}
                  id="btn-gallery-game"
                  className="flex items-center gap-1 px-3 py-1.5 rounded border border-slate-800 bg-slate-900/60 text-xs font-bold text-slate-400 hover:text-slate-100 hover:bg-slate-800 transition-all cursor-pointer"
                >
                  <Trophy className="w-3.5 h-3.5 text-amber-500" />
                  <span className="hidden sm:inline">{isEn ? "Destiny Room" : "故事收藏夹"}</span>
                </button>

                <button
                  onClick={resetGame}
                  title={isEn ? "Return to main screen" : "返回主界面"}
                  id="btn-reset"
                  className="p-1.5 rounded border border-slate-800 bg-slate-900/60 text-slate-400 hover:text-slate-100 hover:bg-slate-800 transition-all cursor-pointer"
                >
                  <RefreshCw className="w-4 h-4" />
                </button>
              </div>
            </div>
          </div>

          {/* Core Layout Grid: Left-hand Cinematic Screen / Right-hand Mobile Phone Screen */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-start">
            
            {/* Visual Novel Theater Viewer Pane */}
            <div className="lg:col-span-8 flex flex-col gap-4">
              
              {/* Mental load stats panel */}
              <StatsPanel stats={stats} lang={lang} />

              {/* The high-production-value widescreen cinemascope monitor */}
              <div className="relative overflow-hidden aspect-video w-full rounded-2xl border border-slate-900 bg-black shadow-[0_24px_50px_rgba(0,0,0,0.9),0_0_20px_rgba(10,25,47,0.05)] flex flex-col select-none min-h-[350px]">
                
                {/* Dynamically simulated scenery atmosphere backgrounds */}
                <VisualSceneRenderer atmosphere={currentNode.bgAtmosphere || "indoor_dark"} />

                {/* Subdued top overlay guidelines */}
                <div className="absolute top-4 inset-x-6 flex justify-between items-center z-10 pointer-events-none select-none">
                  <div className="bg-black/40 backdrop-blur-md border border-slate-800/40 px-2.5 py-1 rounded text-[9px] font-mono text-slate-400 uppercase tracking-widest">
                    SCENE ATMOSPHERE: {currentNode.bgAtmosphere || "INDOOR"}
                  </div>
                  <div className="text-[10px] font-mono text-slate-500 opacity-60">
                    FP-SIM // {currentNodeId.toUpperCase()}
                  </div>
                </div>

                {/* Main Text & Dialogue overlays (Bottom Visual Novel translucent structure) */}
                <div className="absolute bottom-0 inset-x-0 bg-gradient-to-t from-black via-slate-950/95 to-transparent pt-20 pb-6 px-6 z-20 flex flex-col justify-end min-h-[160px] border-t border-slate-900/60">
                  <AnimatePresence mode="wait">
                    <motion.div
                      key={`${currentNodeId}_${currentLineIndex}`}
                      initial={{ opacity: 0, y: 8 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0 }}
                      transition={{ duration: 0.3 }}
                      onClick={skipTyping}
                      className="cursor-pointer space-y-3 select-text"
                    >
                      {/* Name tag with minimalist cold neon color code */}
                      {currentLine?.speaker && (
                        <div className="flex items-center gap-2">
                          <span className={`text-[11px] font-bold tracking-widest font-sans px-2.5 py-0.5 rounded uppercase ${
                            currentLine.speaker === "阿凯" ? "bg-blue-950/80 text-blue-400 border border-blue-900/40" :
                            currentLine.speaker === "班主任" || currentLine.speaker === "英语老师" || currentLine.speaker === "老师" || currentLine.speaker === "图书管理员" ? "bg-amber-950/80 text-amber-400 border border-amber-900/40" :
                            currentLine.speaker === "母亲" ? "bg-purple-950/80 text-purple-400 border border-purple-900/40" :
                            currentLine.speaker === "你" ? "bg-slate-800/80 text-slate-100 border border-slate-700/40" :
                            "bg-slate-900/80 text-slate-300 border border-slate-800"
                          }`}>
                            {translateSpeaker(currentLine.speaker)}
                          </span>
                          <span className="w-1 h-1 bg-slate-500 rounded-full" />
                        </div>
                      )}

                      {/* Line message text style with custom typewriter */}
                      <p className="text-sm md:text-[15px] leading-relaxed tracking-widest font-sans text-slate-100 pt-0.5 select-text selection:bg-blue-900/50">
                        {displayedText}
                        {!isLineFinished && (
                          <motion.span
                            animate={{ opacity: [1, 0, 1] }}
                            transition={{ repeat: Infinity, duration: 0.8 }}
                            className="inline-block w-1.5 h-4 ml-1 bg-cyan-400 align-middle"
                          />
                        )}
                      </p>

                      <div className="flex justify-between items-center text-[9px] font-mono text-slate-500 pt-4 opacity-70">
                        <span>{isLastLine ? (isEn ? "Decisive crossroad reached" : "已铺陈至抉择口") : (isEn ? "Click or press Space/Enter to advance" : "点击屏幕或按回车键推进故事")}</span>
                        <span>{currentLineIndex + 1} / {currentNode.lines.length}</span>
                      </div>
                    </motion.div>
                  </AnimatePresence>
                </div>
              </div>

              {/* Next line / dialogue continuation trigger row */}
              <div className="flex justify-between items-center bg-slate-950/40 border border-slate-900 rounded-xl p-3 px-4 shadow">
                <div className="text-[11px] text-slate-400 tracking-wider flex items-center gap-1.5">
                  <BookOpen className="w-3.5 h-3.5 text-slate-500" />
                  <span>{isEn ? "Story Branch:" : "故事分支:"} Stage {currentNode.chapter} · {currentNode.title}</span>
                </div>

                {!isLastLine ? (
                  <button
                    onClick={handleNextLine}
                    id="btn-dialogue-continue"
                    className="px-4 py-2 rounded bg-slate-900 hover:bg-slate-800 text-xs font-bold text-slate-200 hover:text-white transition-all border border-slate-800/80 flex items-center gap-1.5 cursor-pointer active:scale-98 text-slate-300"
                  >
                    <span>{isEn ? "Next Scene" : "下一幕剧情"}</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                ) : (
                  <div className="text-[10px] text-slate-500 font-mono tracking-wider italic uppercase">
                    [ CHOICE PROTOCOL ENGAGED ]
                  </div>
                )}
              </div>

              {/* Dynamic Selection/Choice options arranged underneath the cinemascope viewer */}
              {isLastLine && isLineFinished && (
                <motion.div
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.4 }}
                  className="space-y-3 mt-1.5"
                >
                  <div className="text-[11px] font-mono tracking-widest text-slate-500 px-1 uppercase flex items-center gap-1.5 select-none">
                    <AlertCircle className="w-3.5 h-3.5 text-slate-600" />
                    <span>{isEn ? "CHOOSE YOUR INSTINCT AND WILL" : "下达你的本能意志抉择 (OPTIONS WILL DETERMINATION)"}</span>
                  </div>

                  {currentNode.choices && currentNode.choices.length > 0 ? (
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                      {currentNode.choices.map((choice, idx) => (
                        <button
                          key={idx}
                          id={`choice-${idx + 1}`}
                          onClick={() => handleSelectChoice(choice.nextNodeId, choice.statChanges, choice.violenceAlert)}
                          className="text-left p-4 rounded-xl bg-slate-900 border border-slate-800/80 hover:border-slate-550/60 hover:bg-slate-850 transition-all duration-300 shadow-[0_4px_16px_rgba(0,0,0,0.4)] hover:shadow-[0_0_20px_rgba(59,130,246,0.08)] cursor-pointer group flex flex-col gap-2 relative overflow-hidden"
                        >
                          <div className="absolute top-0 left-0 w-1 h-full bg-slate-700 group-hover:bg-[#22d3ee] transition-all duration-300" />

                          <div className="text-xs font-semibold text-slate-300 group-hover:text-white pl-1.5 leading-relaxed">
                            {choice.text}
                          </div>

                          {/* Attribute impacts visualizer */}
                          <div className="flex flex-wrap items-center gap-1.5 mt-1 pl-1.5">
                            {choice.statChanges && Object.entries(choice.statChanges).map(([key, value]) => {
                              if (value === 0) return null;
                              const label = key === "moral" ? (isEn ? "Moral" : "道德") : 
                                            key === "relationships" ? (isEn ? "Bond" : "羁绊") : 
                                            key === "risk" ? (isEn ? "Risk" : "风险") : 
                                            key === "stress" ? (isEn ? "Stress" : "压力") : (isEn ? "Stress" : "心理");
                              const isPositive = value > 0;
                              return (
                                <span
                                  key={key}
                                  className={`text-[9px] font-mono px-1.5 py-0.5 rounded border leading-none ${
                                    isPositive
                                      ? "bg-emerald-950/60 text-emerald-400 border-emerald-900/30"
                                      : "bg-rose-950/60 text-rose-400 border-rose-900/30"
                                  }`}
                                >
                                  {label} {isPositive ? `+${value}%` : `${value}%`}
                                </span>
                              );
                            })}
                            {choice.violenceAlert && (
                              <span className="text-[9px] font-mono px-1.5 py-0.5 rounded border bg-red-950/80 text-red-400 border-red-900/40">
                                {isEn ? "Numbness⚠️" : "倾向失衡⚠️"}
                              </span>
                            )}
                            {!choice.statChanges && (
                              <span className="text-[9px] font-mono px-1.5 py-0.5 rounded border bg-slate-950 text-slate-500 border-slate-850">
                                {isEn ? "Impacts Fate" : "深远分支变化"}
                              </span>
                            )}
                          </div>
                        </button>
                      ))}
                    </div>
                  ) : currentNode.nextBotNodeId ? (
                    <button
                      onClick={() => handleSelectChoice(currentNode.nextBotNodeId!, undefined)}
                      id="btn-auto-advance"
                      className="w-full text-center p-4 rounded-xl bg-slate-900 border border-slate-800 hover:border-slate-750 text-slate-300 hover:text-white text-xs font-bold uppercase tracking-widest transition-all shadow-xl cursor-pointer flex items-center justify-center gap-2 group relative overflow-hidden"
                    >
                      <div className="absolute top-0 left-0 w-1.5 h-full bg-slate-700 group-hover:bg-[#22d3ee] transition-all" />
                      <span>{currentNode.nextBtnText || (isEn ? "Gaze into the rainy night, facing ripple effects" : "凝视雨夜，承受本轮余波")}</span>
                      <ArrowRight className="w-3.5 h-3.5 text-slate-400 group-hover:translate-x-0.5 transition-all" />
                    </button>
                  ) : (
                    /* The end story state template layout */
                    <div id="ending-reveal-card" className="flex flex-col border border-slate-900 bg-slate-900/40 p-6 rounded-2xl text-center space-y-4 shadow-xl">
                      <div className="space-y-1.5">
                        <div className="text-[10px] bg-cyan-950/60 text-cyan-400 border border-cyan-900/40 px-3 py-1 rounded inline-block font-mono tracking-widest uppercase">
                          {isEn ? `DESTINY LOCKED (${currentNode.endingCode})` : `本局尘埃落定 · 命运锁死 (${currentNode.endingCode})`}
                        </div>
                        <h3 className="text-xl font-bold font-sans text-slate-100 mt-2">
                          {isEn ? `Fate Card Unlocked —— 【${currentNode.endingCode}】` : `恭喜达成命运终章 —— 【${currentNode.endingCode}】`}
                        </h3>
                      </div>

                      <p className="text-xs text-slate-400 leading-relaxed max-w-xl mx-auto font-sans">
                        {isEn ? (
                          "Every instinct-driven choice you made led you here. Your struggles, rainy alleys, convenience store runs, and teenage residues are now locked in the Fate Gallery."
                        ) : (
                          "你作出的每一个本能判定最终引导你走到这里。你经历的所有压抑挣扎、雷雨街道、便利店兼职与少年残像已锁入故事陈列册。"
                        )}
                      </p>

                      <div className="flex flex-col sm:flex-row gap-3 justify-center mt-2 pt-1">
                        <button
                          onClick={() => setIsGalleryOpen(true)}
                          id="btn-ending-gallery"
                          className="border border-slate-800 hover:bg-slate-850 bg-slate-900 text-slate-200 text-xs font-bold px-6 py-2.5 rounded-lg transition-all flex items-center justify-center gap-1.5 cursor-pointer"
                        >
                          <Trophy className="w-3.5 h-3.5 text-amber-500" />
                          <span>{isEn ? "Destiny Room" : "故事集册：命运陈列馆"}</span>
                        </button>

                        <button
                          onClick={() => {
                            sound.playTransition();
                            setCurrentNodeId("start");
                            setCurrentLineIndex(0);
                            setDisplayedText("");
                            setIsLineFinished(false);
                            setStats(INITIAL_STATS);
                          }}
                          id="btn-restart-adventure"
                          className="bg-slate-100 hover:bg-white text-slate-950 text-xs font-bold px-6 py-2.5 rounded-lg transition-all flex items-center justify-center gap-1.5 cursor-pointer"
                        >
                          <RotateCcw className="w-3.5 h-3.5" />
                          <span>{isEn ? "Reshape Life Branch" : "重塑生命分支"}</span>
                        </button>
                      </div>
                    </div>
                  )}
                </motion.div>
              )}
            </div>

            {/* Right hand layout panel of high fidelity Smartphone (Visible on wide screens) */}
            <div className="hidden lg:col-span-4 lg:flex lg:justify-center">
              <div className="sticky top-6">
                <div className="text-[10px] font-mono tracking-widest text-slate-500 mb-2 uppercase text-center select-none">
                  {isEn ? "[ 16yo High Schooler's SIM Phone ]" : "[ 16岁的高二移动通信终端 (SIM) ]"}
                </div>
                <SmartPhone
                  currentNodeId={currentNodeId}
                  activeSpeaker={currentLine?.speaker}
                  currentText={currentLine?.text}
                  lang={lang}
                />
              </div>
            </div>

          </div>

          {/* Floating slide up Mobile Phone Screen drawer for responsiveness on portable devices */}
          <AnimatePresence>
            {isPhoneOpenOnMobile && (
              <>
                {/* Backdrop mask shadow to darken the underlying VN viewport */}
                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 0.6 }}
                  exit={{ opacity: 0 }}
                  onClick={() => setIsPhoneOpenOnMobile(false)}
                  className="fixed inset-0 bg-black z-40 lg:hidden"
                />

                {/* Smartphone drawer slide transition */}
                <motion.div
                  initial={{ y: "100%" }}
                  animate={{ y: 0 }}
                  exit={{ y: "100%" }}
                  transition={{ type: "spring", damping: 25, stiffness: 220 }}
                  className="fixed bottom-0 inset-x-0 bg-slate-950 rounded-t-[32px] border-t-2 border-slate-800 p-4 z-50 flex flex-col items-center justify-center lg:hidden"
                >
                  <div className="w-12 h-1 bg-slate-800 rounded-full mb-3 cursor-pointer" onClick={() => setIsPhoneOpenOnMobile(false)} />
                  <div className="text-xs font-mono text-slate-400 mb-3 uppercase tracking-widest select-none flex items-center gap-1.5">
                    <Smartphone className="w-3.5 h-3.5 text-blue-400" />
                    <span>{isEn ? "High schooler's 16yo Mobile Phone (SIM)" : "高中生 16 岁短信纪录卡 (SIM)"}</span>
                  </div>
                  
                  <SmartPhone
                    currentNodeId={currentNodeId}
                    activeSpeaker={currentLine?.speaker}
                    currentText={currentLine?.text}
                    lang={lang}
                  />

                  <button
                    onClick={() => setIsPhoneOpenOnMobile(false)}
                    className="mt-4 w-full max-w-[320px] py-2 bg-slate-900 border border-slate-800 text-slate-300 font-bold rounded-xl text-xs hover:bg-slate-850 active:scale-98 transition-all px-4 cursor-pointer"
                  >
                    {isEn ? "Back to Narrative VN Pane" : "返回剧情叙事面"}
                  </button>
                </motion.div>
              </>
            )}
          </AnimatePresence>

          {/* Minimal visual design tag signature */}
          <div className="text-center text-[10px] text-slate-600 font-mono tracking-wider pt-3 pb-2 select-none">
            [ 灰区 INTERACTIVE CINEMATIC ENGINE v1.2 // PERSISTENT NARRATIVE SYSTEM APPROVED ]
          </div>
        </div>
      )}

      {/* Unlock Endings Gallery Overlay */}
      <EndingGallery
        unlockedEndings={unlockedEndings}
        isOpen={isGalleryOpen}
        onClose={() => setIsGalleryOpen(false)}
        lang={lang}
      />
    </div>
  );
}
