/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { SANGAM_LITERATURE } from "../data";
import { LiteratureCard } from "../types";

export function SangamLiterature() {
  const [activeCard, setActiveCard] = useState<LiteratureCard | null>(null);
  const [hoveredCardId, setHoveredCardId] = useState<string | null>(null);

  const CARD_RICH_THEMES = [
    { // 1. Blue
      bg: "bg-gradient-to-br from-blue-950 via-blue-900 to-indigo-950",
      border: "border-blue-700/40",
      hoverBorder: "hover:border-blue-300",
      glow: "hover:shadow-blue-900/40 hover:shadow-xl",
      textCategory: "text-blue-300 font-bold text-[10px] tracking-widest block uppercase font-sans leading-none text-center",
      textTitle: "text-white text-2xl font-black mt-1.5 group-hover:text-blue-200 transition-colors text-center",
      textDesc: "text-blue-100/90 text-xs leading-relaxed mt-4 line-clamp-3 text-center",
      textMeta: "text-blue-300/60 uppercase tracking-widest text-[9px] font-bold leading-none",
      textVal: "text-white font-bold text-[11px] leading-none mt-1 font-sans",
      textPeriod: "text-blue-200 font-bold text-[10px] leading-none mt-1 font-sans",
      borderDivider: "border-white/10"
    },
    { // 2. Green
      bg: "bg-gradient-to-br from-emerald-950 via-emerald-900 to-teal-950",
      border: "border-emerald-700/40",
      hoverBorder: "hover:border-emerald-300",
      glow: "hover:shadow-emerald-900/40 hover:shadow-xl",
      textCategory: "text-emerald-300 font-bold text-[10px] tracking-widest block uppercase font-sans leading-none text-center",
      textTitle: "text-white text-2xl font-black mt-1.5 group-hover:text-emerald-200 transition-colors text-center",
      textDesc: "text-emerald-100/90 text-xs leading-relaxed mt-4 line-clamp-3 text-center",
      textMeta: "text-emerald-300/60 uppercase tracking-widest text-[9px] font-bold leading-none",
      textVal: "text-white font-bold text-[11px] leading-none mt-1 font-sans",
      textPeriod: "text-emerald-200 font-bold text-[10px] leading-none mt-1 font-sans",
      borderDivider: "border-white/10"
    },
    { // 3. Orange
      bg: "bg-gradient-to-br from-amber-950 via-orange-900 to-orange-950",
      border: "border-orange-800/40",
      hoverBorder: "hover:border-orange-300",
      glow: "hover:shadow-orange-900/40 hover:shadow-xl",
      textCategory: "text-orange-300 font-bold text-[10px] tracking-widest block uppercase font-sans leading-none text-center",
      textTitle: "text-white text-2xl font-black mt-1.5 group-hover:text-orange-200 transition-colors text-center",
      textDesc: "text-orange-100/90 text-xs leading-relaxed mt-4 line-clamp-3 text-center",
      textMeta: "text-orange-300/60 uppercase tracking-widest text-[9px] font-bold leading-none",
      textVal: "text-white font-bold text-[11px] leading-none mt-1 font-sans",
      textPeriod: "text-orange-200 font-bold text-[10px] leading-none mt-1 font-sans",
      borderDivider: "border-white/10"
    },
    { // 4. Violet / Purple
      bg: "bg-gradient-to-br from-indigo-950 via-violet-900 to-purple-950",
      border: "border-violet-700/40",
      hoverBorder: "hover:border-violet-300",
      glow: "hover:shadow-violet-900/40 hover:shadow-xl",
      textCategory: "text-violet-300 font-bold text-[10px] tracking-widest block uppercase font-sans leading-none text-center",
      textTitle: "text-white text-2xl font-black mt-1.5 group-hover:text-violet-200 transition-colors text-center",
      textDesc: "text-violet-100/90 text-xs leading-relaxed mt-4 line-clamp-3 text-center",
      textMeta: "text-violet-300/60 uppercase tracking-widest text-[9px] font-bold leading-none",
      textVal: "text-white font-bold text-[11px] leading-none mt-1 font-sans",
      textPeriod: "text-violet-200 font-bold text-[10px] leading-none mt-1 font-sans",
      borderDivider: "border-white/10"
    },
    { // 5. Pink / Rose
      bg: "bg-gradient-to-br from-rose-950 via-fuchsia-900 to-pink-950",
      border: "border-pink-850/40",
      hoverBorder: "hover:border-pink-300",
      glow: "hover:shadow-pink-900/40 hover:shadow-xl",
      textCategory: "text-pink-300 font-bold text-[10px] tracking-widest block uppercase font-sans leading-none text-center",
      textTitle: "text-white text-2xl font-black mt-1.5 group-hover:text-pink-200 transition-colors text-center",
      textDesc: "text-pink-100/90 text-xs leading-relaxed mt-4 line-clamp-3 text-center",
      textMeta: "text-pink-300/60 uppercase tracking-widest text-[9px] font-bold leading-none",
      textVal: "text-white font-bold text-[11px] leading-none mt-1 font-sans",
      textPeriod: "text-pink-200 font-bold text-[10px] leading-none mt-1 font-sans",
      borderDivider: "border-white/10"
    },
    { // 6. Red (The last card, with beautifully adjusted crimson/red dark tones)
      bg: "bg-gradient-to-br from-[#450a0a] via-[#7f1d1d] to-[#991b1b]",
      border: "border-red-600/40",
      hoverBorder: "hover:border-red-300",
      glow: "hover:shadow-red-900/40 hover:shadow-xl",
      textCategory: "text-red-300 font-bold text-[10px] tracking-widest block uppercase font-sans leading-none text-center",
      textTitle: "text-white text-2xl font-black mt-1.5 group-hover:text-red-200 transition-colors text-center",
      textDesc: "text-red-100/90 text-xs leading-relaxed mt-4 line-clamp-3 text-center",
      textMeta: "text-red-300/60 uppercase tracking-widest text-[9px] font-bold leading-none",
      textVal: "text-white font-bold text-[11px] leading-none mt-1 font-sans",
      textPeriod: "text-red-200 font-bold text-[10px] leading-none mt-1 font-sans",
      borderDivider: "border-white/10"
    }
  ];

  return (
    <div className="space-y-16">
      {/* 6 Grid Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {SANGAM_LITERATURE.map((card, idx) => {
          const isHovered = hoveredCardId === card.id;
          const theme = CARD_RICH_THEMES[idx % CARD_RICH_THEMES.length];

          return (
            <motion.div
              key={card.id}
              onClick={() => setActiveCard(card)}
              onHoverStart={() => setHoveredCardId(card.id)}
              onHoverEnd={() => setHoveredCardId(null)}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.55, delay: idx * 0.08, ease: "easeOut" }}
              whileHover={{ y: -8, scale: 1.025, transition: { duration: 0.2 } }}
              className="group cursor-pointer perspective-1000"
            >
              {/* Card wrapper with 3D-like tilt simulation and unique rich theme colors */}
              <div
                className={`relative rounded-3xl p-8 h-full transition-all duration-300 flex flex-col justify-between border ${theme.bg} ${theme.border} ${theme.hoverBorder} ${theme.glow} overflow-hidden`}
                style={{
                  transform: isHovered 
                    ? "rotateY(5deg) rotateX(2deg) translateZ(10px)" 
                    : "rotateY(0deg) rotateX(0deg) translateZ(0px)",
                  boxShadow: isHovered 
                    ? "0 22px 40px -10px rgba(0, 0, 0, 0.4)" 
                    : "0 8px 30px 0 rgba(0,0,0,0.15)"
                }}
              >
                <div className="flex flex-col items-center justify-center text-center">
                  <span className={theme.textCategory}>
                    {card.category}
                  </span>
                  <h3 className={theme.textTitle}>
                    {card.title}
                  </h3>

                  <p className={theme.textDesc}>
                    {card.description}
                  </p>
                </div>

                {/* Card footer details with proper bright custom themes */}
                <div className={`mt-8 pt-4 border-t ${theme.borderDivider} flex items-center justify-between font-medium w-full`}>
                  <div className="flex flex-col text-left">
                    <span className={theme.textMeta}>ஆசிரியர்</span>
                    <span className={theme.textVal}>{card.author}</span>
                  </div>
                  <div className="flex flex-col text-right">
                    <span className={theme.textMeta}>காலம்</span>
                    <span className={theme.textPeriod}>{card.period}</span>
                  </div>
                </div>
              </div>
            </motion.div>
          );
        })}
      </div>

      {/* Ancient Literary Quote / Sample Side Drawer Modal */}
      <AnimatePresence>
        {activeCard && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-stone-900/40 backdrop-blur-md">
            {/* Background click dismiss */}
            <div className="absolute inset-0" onClick={() => setActiveCard(null)} />

            <motion.div
              initial={{ scale: 0.92, opacity: 0, y: 10 }}
              animate={{ scale: 1, opacity: 1, y: 0 }}
              exit={{ scale: 0.92, opacity: 0, y: 15 }}
              transition={{ type: "spring", stiffness: 220, damping: 25 }}
              className="bg-[#FFFDF8] w-full max-w-xl rounded-3xl overflow-hidden border border-stone-200 shadow-2xl relative z-10 p-6 md:p-8"
            >
              {/* Top banner */}
              <div className="flex items-center justify-between border-b border-stone-100 pb-4">
                <div className="flex items-center gap-2">
                  <span className="material-icons-round text-amber-700 text-2xl">menu_book</span>
                  <div>
                    <h4 className="text-lg font-bold text-brand-dark leading-none">{activeCard.title}</h4>
                    <span className="text-[10px] font-bold text-stone-400 tracking-wider font-sans uppercase mt-1 block">
                      {activeCard.category} • {activeCard.period}
                    </span>
                  </div>
                </div>

                <button
                  onClick={() => setActiveCard(null)}
                  className="w-8 h-8 rounded-full bg-stone-100 hover:bg-stone-200 flex items-center justify-center text-stone-500 focus:outline-none transition-colors"
                >
                  <span className="material-icons-round text-lg">close</span>
                </button>
              </div>

              {/* Literary scripture representation */}
              <div className="my-6 p-6 rounded-2xl bg-[#F8F1E4] border border-[#ECD9BD] relative overflow-hidden text-center shadow-inner">
                {/* Ancient document stamp symbol background */}
                <div className="absolute inset-0 flex items-center justify-center opacity-[0.02] text-9xl font-bold select-none text-brand-dark pointer-events-none">
                  ழ
                </div>

                <span className="text-[9px] font-bold text-amber-800 uppercase tracking-widest block mb-4 font-sans leading-none">
                  உதாரணச் சான்றுப் பாடல்
                </span>

                <blockquote className="text-lg md:text-xl font-bold text-stone-800 whitespace-pre-line leading-relaxed tracking-wide italic">
                  "{activeCard.samplePoem}"
                </blockquote>

                <span className="text-xs font-bold text-amber-900 block mt-4 font-sans">
                  — {activeCard.author}
                </span>
              </div>

              {/* Translation/Meaning block */}
              <div className="space-y-2">
                <span className="text-[10px] font-bold text-[#1A1A1A]/40 uppercase tracking-widest block font-sans leading-none">
                  பாடலின் எளிய விளக்கம்
                </span>
                <p className="text-stone-700 text-sm leading-relaxed p-4 bg-white rounded-xl border border-stone-100 shadow-sm">
                  {activeCard.sampleMeaning}
                </p>
              </div>

              {/* Modal footer CTAs */}
              <div className="mt-8 pt-4 border-t border-stone-100 flex items-center justify-between">
                <div className="text-stone-400 text-xs">
                  மூலம்: <span className="font-bold text-stone-500 font-sans">தமிழொலி ஆய்வகம்</span>
                </div>
                <button
                  onClick={() => setActiveCard(null)}
                  className="px-5 py-2.5 rounded-xl bg-brand-dark hover:bg-stone-800 text-white text-xs font-bold transition-all shadow-md active:scale-95"
                >
                  இணைப்பை மூடுக
                </button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
}
