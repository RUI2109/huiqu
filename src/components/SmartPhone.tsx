/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from "react";
import { MessageSquare, Phone, Send, Info, Wifi, Battery, CheckCheck, ShieldAlert } from "lucide-react";

interface SmartPhoneProps {
  currentNodeId: string;
  activeSpeaker?: string;
  currentText?: string;
  lang?: "zh" | "en";
}

interface Message {
  id: string;
  sender: "阿凯" | "母亲" | "你";
  textZh: string;
  textEn: string;
  time: string;
  isRead: boolean;
  status?: "delivered" | "read";
}

export const SmartPhone: React.FC<SmartPhoneProps> = ({
  currentNodeId,
  activeSpeaker,
  currentText,
  lang = "zh"
}) => {
  const isEn = lang === "en";
  const [activeContact, setActiveContact] = useState<"阿凯" | "母亲">("阿凯");
  
  const [chatHistories, setChatHistories] = useState<Record<"阿凯" | "母亲", Message[]>>({
    "阿凯": [
      {
        id: "k1",
        sender: "阿凯",
        textZh: "晚上放学别急着走，等我一下。",
        textEn: "Don't leave too quickly after school, wait for me.",
        time: "17:12",
        isRead: true,
        status: "read"
      },
      {
        id: "k2",
        sender: "阿凯",
        textZh: "缺钱吗？带你弄点现成花销。",
        textEn: "Short on cash? Let me get you some quick spending money.",
        time: "17:15",
        isRead: true,
        status: "read"
      }
    ],
    "母亲": [
      {
        id: "m1",
        sender: "母亲",
        textZh: "这个月生活费省点花，我最近手头不太宽裕。",
        textEn: "Spend the allowance wisely this month. Cash is tight lately.",
        time: "11:20",
        isRead: true,
        status: "read"
      },
      {
        id: "m2",
        sender: "母亲",
        textZh: "不要老往外面跑，少惹你爸生气。",
        textEn: "Don't keep running outside. Try not to make your dad angry.",
        time: "11:22",
        isRead: true,
        status: "read"
      }
    ]
  });

  const [lastProcessedNodeId, setLastProcessedNodeId] = useState<string>("");

  // Dynamically feed messages from current game progression into the phone history
  useEffect(() => {
    if (currentNodeId === lastProcessedNodeId) return;
    setLastProcessedNodeId(currentNodeId);

    const currentTime = "18:05"; // static clock style

    if (currentNodeId === "start") {
      setChatHistories((prev) => {
        const mothers = prev["母亲"];
        const loadedZh = "晚上自己解决吃饭。";
        if (mothers.some((m) => m.textZh === loadedZh)) return prev;
        return {
          ...prev,
          "母亲": [
            ...mothers,
            {
              id: `m_start_${Date.now()}`,
              sender: "母亲",
              textZh: loadedZh,
              textEn: "Get dinner sorted yourself tonight.",
              time: currentTime,
              isRead: false,
              status: "delivered"
            }
          ]
        };
      });
      setActiveContact("母亲");
    }

    if (currentNodeId === "node_ch3_library" || currentNodeId === "node_ending_6am") {
      setChatHistories((prev) => {
        const kais = prev["阿凯"];
        const loadedZh = "今晚有个活。来不来？比你那个破兼职赚得多。";
        if (kais.some((k) => k.textZh === loadedZh)) return prev;
        return {
          ...prev,
          "阿凯": [
            ...kais,
            {
              id: `k_lib_${Date.now()}`,
              sender: "阿凯",
              textZh: loadedZh,
              textEn: "Got a job tonight. Coming? It pays way more than that trash part-time of yours.",
              time: "18:30",
              isRead: false,
              status: "delivered"
            }
          ]
        };
      });
      setActiveContact("阿凯");
    }

    if (currentNodeId === "node_ending_6am") {
      setChatHistories((prev) => {
        const mothers = prev["母亲"];
        const loadedZh = "到了记得告诉我。";
        if (mothers.some((m) => m.textZh === loadedZh)) return prev;
        return {
          ...prev,
          "母亲": [
            ...mothers,
            {
              id: `m_end_${Date.now()}`,
              sender: "母亲",
              textZh: loadedZh,
              textEn: "Let me know when you arrive.",
              time: "06:02",
              isRead: false,
              status: "delivered"
            },
            {
              id: `me_end_${Date.now()}`,
              sender: "你",
              textZh: "好。",
              textEn: "Okay.",
              time: "06:05",
              isRead: true,
              status: "read"
            }
          ]
        };
      });
      setActiveContact("母亲");
    }

    if (currentNodeId === "node_ch3_blank_time") {
      setChatHistories((prev) => {
        const kais = prev["阿凯"];
        const loadedZh = "你是不是早就想丢下我？";
        if (kais.some((k) => k.textZh === loadedZh)) return prev;
        return {
          ...prev,
          "阿凯": [
            ...kais,
            {
              id: `k_blank_${Date.now()}`,
              sender: "阿凯",
              textZh: loadedZh,
              textEn: "Did you always plan to leave me behind?",
              time: "19:40",
              isRead: false,
              status: "delivered"
            }
          ]
        };
      });
      setActiveContact("阿凯");
    }
  }, [currentNodeId, lastProcessedNodeId]);

  // Read message handler when active tab matches
  useEffect(() => {
    setChatHistories((prev) => {
      const activeMsgs = prev[activeContact];
      if (activeMsgs.every((m) => m.isRead)) return prev;
      return {
        ...prev,
        [activeContact]: activeMsgs.map((m) => ({ ...m, isRead: true, status: "read" }))
      };
    });
  }, [activeContact, chatHistories]);

  const kaiUnread = chatHistories["阿凯"].filter((m) => !m.isRead).length;
  const momUnread = chatHistories["母亲"].filter((m) => !m.isRead).length;

  return (
    <div className="w-full max-w-[320px] h-[550px] bg-slate-950 border-[6px] border-slate-900 rounded-[32px] overflow-hidden shadow-[0_12px_36px_rgba(0,0,0,0.8),0_0_24px_rgba(59,130,246,0.1)] flex flex-col relative font-sans">
      {/* Notch indicator */}
      <div className="absolute top-0 inset-x-0 h-6 flex justify-center items-center z-40 bg-slate-950">
        <div className="w-24 h-4 bg-black rounded-b-xl flex items-center justify-between px-3 text-[9px] font-mono text-slate-500">
          <div className="flex gap-0.5">
            <div className="w-[2px] h-[4px] bg-slate-600 rounded-xs" />
            <div className="w-[2px] h-[6px] bg-slate-600 rounded-xs" />
            <div className="w-[2px] h-[8px] bg-slate-400 rounded-xs" />
          </div>
          <span className="text-[8px] tracking-wider font-semibold">18:05</span>
          <div className="flex items-center gap-1">
            <Wifi className="w-2 h-2 text-slate-400" />
            <Battery className="w-3 h-2 text-slate-400" />
          </div>
        </div>
      </div>

      {/* Top Phone Header */}
      <div className="mt-6 bg-slate-900/90 border-b border-slate-800 p-3 flex justify-between items-center relative z-10 select-none">
        <div className="flex gap-1">
          <button
            onClick={() => setActiveContact("阿凯")}
            className={`px-2.5 py-1 rounded-lg text-xs font-bold transition-all relative ${
              activeContact === "阿凯"
                ? "bg-blue-600/20 border border-blue-500/40 text-blue-300"
                : "bg-slate-950/40 border border-transparent text-slate-500 hover:text-slate-300"
            }`}
          >
            {isEn ? "Akai" : "阿凯"}
            {kaiUnread > 0 && (
              <span className="absolute -top-1 -right-1 w-2 h-2 bg-red-500 rounded-full animate-ping" />
            )}
          </button>
          
          <button
            onClick={() => setActiveContact("母亲")}
            className={`px-2.5 py-1 rounded-lg text-xs font-bold transition-all relative ${
              activeContact === "母亲"
                ? "bg-purple-600/20 border border-purple-500/40 text-purple-300"
                : "bg-slate-950/40 border border-transparent text-slate-500 hover:text-slate-300"
            }`}
          >
            {isEn ? "Mother" : "母亲"}
            {momUnread > 0 && (
              <span className="absolute -top-1 -right-1 w-2 h-2 bg-red-500 rounded-full animate-ping" />
            )}
          </button>
        </div>

        <div className="text-[10px] font-mono text-slate-500">
          {isEn ? "Signal: 4G Strong" : "信号: 4G 极佳"}
        </div>
      </div>

      {/* Message List view */}
      <div className="flex-1 overflow-y-auto p-3.5 space-y-3 bg-gradient-to-b from-slate-950 to-slate-900">
        <div className="text-center">
          <span className="text-[10px] font-mono text-slate-600 bg-slate-950/50 px-2 py-0.5 rounded border border-slate-800/60 shadow">
            {isEn ? "Today " : "今日 "}18:05
          </span>
        </div>

        {chatHistories[activeContact].map((msg) => {
          const isMe = msg.sender === "你";
          const senderName = msg.sender === "你" ? (isEn ? "You" : "你") : (msg.sender === "阿凯" ? (isEn ? "Akai" : "阿凯") : (isEn ? "Mother" : "母亲"));
          return (
            <div
              key={msg.id}
              className={`flex flex-col max-w-[85%] ${isMe ? "ml-auto items-end" : "mr-auto items-start"}`}
            >
              <div className="flex items-center gap-1 mb-0.5">
                <span className="text-[9px] font-bold text-slate-500 capitalize">{senderName}</span>
                <span className="text-[8px] text-slate-600 font-mono">{msg.time}</span>
              </div>

              <div
                className={`p-2.5 rounded-xl text-xs leading-relaxed ${
                  isMe
                    ? "bg-slate-700 text-slate-200 rounded-tr-none"
                    : activeContact === "阿凯"
                    ? "bg-blue-950/90 border border-blue-920/40 text-blue-100 rounded-tl-none font-sans"
                    : "bg-slate-900 border border-slate-800 text-slate-300 rounded-tl-none font-sans shadow"
                }`}
              >
                {isEn ? msg.textEn : msg.textZh}
              </div>

              {isMe && (
                <div className="flex items-center gap-0.5 mt-0.5 text-[8px] text-slate-500 font-mono">
                  <span>{isEn ? "Read" : "已读"}</span>
                  <CheckCheck className="w-2.5 h-2.5 text-blue-500" />
                </div>
              )}
            </div>
          );
        })}

        {/* Story context helper overlay */}
        {activeSpeaker && activeSpeaker === activeContact && (
          <div className="flex flex-col max-w-[85%] mr-auto items-start animate-pulse">
            <div className="flex items-center gap-1 mb-0.5">
              <span className="text-[9px] font-bold text-slate-500">
                {activeContact === "阿凯" ? (isEn ? "Akai" : "阿凯") : (isEn ? "Mother" : "母亲")}
              </span>
              <span className="text-[8px] text-slate-600 font-mono">{isEn ? "Typing..." : "正在输入..."}</span>
            </div>
            <div className="bg-slate-900/60 border border-dashed border-slate-700/60 p-2.5 rounded-xl rounded-tl-none text-xs text-slate-400 italic">
              {isEn ? "Conversation active on dialogue pane." : "对话正在发生于游戏中央，请参看视觉小说面板。"}
            </div>
          </div>
        )}
      </div>

      {/* Fake Chat Input Bar */}
      <div className="bg-slate-950 border-t border-slate-850 p-2.5 flex items-center gap-2 relative z-10 select-none">
        <div className="flex-1 h-8 rounded-lg bg-slate-900 border border-slate-800 px-2.5 text-[11px] text-slate-500 flex items-center justify-between pointer-events-none">
          <span>{isEn ? "Respond through VN options." : "《灰区》通过主剧情选择发送消息"}</span>
          <Info className="w-3.5 h-3.5 text-slate-600" />
        </div>
        <div className="w-8 h-8 rounded-full bg-slate-800 flex items-center justify-center text-slate-500 pointer-events-none">
          <Send className="w-3.5 h-3.5" />
        </div>
      </div>
      
      {/* Decorative bezel home button */}
      <div className="h-4 bg-slate-950 flex justify-center items-center select-none">
        <div className="w-24 h-1 bg-slate-800 rounded-full" />
      </div>
    </div>
  );
};
