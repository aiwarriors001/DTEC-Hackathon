/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from "react";
import { motion } from "motion/react";
import { ROADMAP_STEPS } from "../data";
import { ChevronRight, Target, Gamepad, Award } from "lucide-react";

export function LearningRoadmap() {
  const [activeStepId, setActiveStepId] = useState<number>(1);

  return (
    <div className="py-2">
      {/* Horizontal Roadmap Flow (Responsive: converts to sleek vertical list on mobiles, horizontal scroll / stepper on tablets & desktop) */}
      <div className="relative mb-12">
        {/* Connection highway backdrop line */}
        <div className="absolute top-1/2 left-8 right-8 h-1 bg-stone-200 -translate-y-7 hidden lg:block rounded-full overflow-hidden">
          {/* Animated active progress tracker line */}
          <div 
            className="h-full bg-gradient-to-r from-amber-400 to-amber-600 transition-all duration-700"
            style={{ width: `${((activeStepId - 1) / (ROADMAP_STEPS.length - 1)) * 100}%` }}
          />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-6 gap-6 relative z-10">
          {ROADMAP_STEPS.map((step) => {
            const isActive = step.id === activeStepId;
            const isCompleted = step.id < activeStepId;

            return (
              <div key={step.id} className="relative">
                <div
                  onClick={() => setActiveStepId(step.id)}
                  className={`cursor-pointer rounded-2xl p-5 border transition-all duration-500 h-full flex flex-col justify-between ${
                    isActive
                      ? "bg-white border-amber-300 shadow-xl shadow-amber-100/30 scale-[1.03]"
                      : isCompleted
                      ? "bg-stone-50/80 border-stone-200/50"
                      : "bg-white/40 border-stone-100"
                  } hover:bg-white hover:border-amber-200/50 hover:shadow-lg`}
                >
                  <div>
                    {/* Floating Step Tag */}
                    <div className="flex items-center justify-between mb-3">
                      <span className="text-[9px] font-extrabold uppercase tracking-widest font-sans px-2.5 py-0.5 rounded-full bg-stone-100 text-stone-500">
                        {step.phase}
                      </span>
                      {isCompleted && (
                        <span className="material-icons-round text-xs text-emerald-500 bg-emerald-50 rounded-full p-0.5">
                          done
                        </span>
                      )}
                    </div>

                    {/* Node Visual Center Circle */}
                    <div className="flex items-center gap-3">
                      <div
                        className={`w-10 h-10 rounded-full flex items-center justify-center font-bold text-xs shadow transition-all duration-300 ${
                          isActive
                            ? "bg-amber-400 text-white animate-pulse"
                            : isCompleted
                            ? "bg-emerald-500 text-white"
                            : "bg-stone-100 text-[#1A1A1A]/40"
                        }`}
                      >
                        {step.id}
                      </div>
                      <span className="material-icons-round text-stone-400 text-lg">
                        {step.iconName}
                      </span>
                    </div>

                    <h4 className="text-base font-bold text-brand-dark mt-4">
                      {step.title}
                    </h4>
                    <span className="text-[10px] font-bold text-stone-400 tracking-wider uppercase block font-sans">
                      {step.subtitle}
                    </span>
                  </div>

                  <p className="text-stone-500 text-xs leading-relaxed mt-3 line-clamp-3">
                    {step.description}
                  </p>
                </div>

                {/* Flow caret pointers between cards on wide grids */}
                {step.id < ROADMAP_STEPS.length && (
                  <div className="hidden lg:flex absolute top-1/2 right-12 translate-x-12 -translate-y-7 z-20 items-center justify-center text-stone-300 pointer-events-none">
                    <ChevronRight className="w-5 h-5 animate-pulse" />
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>

      {/* Focus Module / Active Step Sandbox Unlocked Details Panel */}
      {ROADMAP_STEPS.map((step) => {
        if (step.id !== activeStepId) return null;
        return (
          <motion.div
            key={`detail-${step.id}`}
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            className="p-6 md:p-8 rounded-3xl bg-[#F8F1E4] border border-[#ECD9BD] grid grid-cols-1 md:grid-cols-12 gap-6 relative overflow-hidden"
          >
            {/* Visual backdrop banner representing our classic language scroll */}
            <div className="absolute top-0 right-0 w-80 h-full opacity-5 pointer-events-none text-9xl font-extrabold flex items-center justify-center select-none text-stone-900">
              {step.title.charAt(0)}
            </div>

            <div className="md:col-span-7 space-y-4 relative z-10">
              <div className="inline-flex items-center gap-1.5 py-1 px-3 rounded-full bg-white text-amber-900 text-xs font-bold border border-[#ECD9BD]" style={{ boxShadow: "inset 0 1px 2px rgba(0,0,0,0.03)" }}>
                <span className="relative flex h-2 w-2">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-amber-400 opacity-75"></span>
                  <span className="relative inline-flex rounded-full h-2 w-2 bg-amber-500"></span>
                </span>
                <span>நிகழ்நிலை வகுப்பு விவரம் (Unlock Milestone)</span>
              </div>

              <h3 className="text-3xl font-bold text-brand-dark leading-tight">
                {step.title} உச்சரிப்புப் பாடங்கள்
              </h3>

              <p className="text-sm text-stone-600 leading-relaxed font-sans font-medium">
                எங்கள் செம்மொழி AI உங்களது உச்சரிப்பைப் பகுப்பாய்வு செய்து, {step.title} எவ்வாறு காற்று வெளியாகும் வழிகளை உணர்ந்து பிறக்கிறது என்று படிப்படியாக விளக்குகிறது. நாக்கின் மடிப்பு, அதிர்வு, இதழின் வளைவு போன்றவற்றை துல்லிய படங்களுடன் கற்கலாம்.
              </p>

              {/* Grid with statistics for this specific level */}
              <div className="grid grid-cols-3 gap-3 pt-2">
                <div className="bg-white p-3.5 rounded-xl border border-stone-200/50 text-center shadow-sm">
                  <span className="text-[9px] uppercase font-bold tracking-widest text-stone-400 font-sans block">பாடங்கள்</span>
                  <span className="text-base font-extrabold text-brand-dark mt-1 block">{(step.id * 3) + 4}+ அலகுகள்</span>
                </div>
                <div className="bg-white p-3.5 rounded-xl border border-stone-200/50 text-center shadow-sm">
                  <span className="text-[9px] uppercase font-bold tracking-widest text-stone-400 font-sans block">ஆடியோ சவால்கள்</span>
                  <span className="text-base font-extrabold text-[#9A7B3E] mt-1 block">{(step.id * 10) + 20}+ ஒலிகள்</span>
                </div>
                <div className="bg-white p-3.5 rounded-xl border border-stone-200/50 text-center shadow-sm">
                  <span className="text-[9px] uppercase font-bold tracking-widest text-stone-400 font-sans block">வெற்றி மகுடங்கள்</span>
                  <span className="text-base font-extrabold text-emerald-600 mt-1 block">{(step.id * 2) + 2} பதக்கங்கள்</span>
                </div>
              </div>
            </div>

            <div className="md:col-span-5 flex flex-col justify-between p-5 bg-white rounded-2xl border border-[#ECD9BD] shadow-inner relative z-10">
              <span className="text-xs font-bold text-[#1A1A1A] block">அடங்கியுள்ள முக்கியத் திறன்கள்:</span>
              
              <ul className="space-y-2.5 my-4">
                <li className="flex items-center gap-2 text-xs text-stone-600 font-sans font-medium">
                  <Target className="w-4 h-4 text-amber-500 shrink-0" />
                  <span>உச்சரிப்பில் குறில் மற்றும் நெடில் வேறுபாடுகளின் துல்லிய அளவு</span>
                </li>
                <li className="flex items-center gap-2 text-xs text-stone-600 font-sans font-medium">
                  <Gamepad className="w-4 h-4 text-emerald-500 shrink-0" />
                  <span>உச்சரிப்புக் விளையாட்டு சவால்கள் கொண்டு பிறவூக்கம்</span>
                </li>
                <li className="flex items-center gap-2 text-xs text-stone-600 font-sans font-medium">
                  <Award className="w-4 h-4 text-yellow-600 shrink-0" />
                  <span>மொழித் திறன் கூர்மை, தமிழ் ஒலி நயம் ஆக்கப் பயிற்சி</span>
                </li>
              </ul>

              <button className="w-full py-3 rounded-xl bg-brand-dark hover:bg-stone-800 text-white text-xs font-bold transition-all shadow-md mt-2">
                இப்போதே பாடங்களைத் தொடங்கு (Activate Now)
              </button>
            </div>
          </motion.div>
        );
      })}
    </div>
  );
}
