/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from "react";
import { motion } from "motion/react";

export function SangamTimeline() {
  const TIMELINE_EVENTS = [
    {
      period: "கி.மு. 5-ஆம் நூற்றாண்டு",
      title: "தொடக்கக் காலச் சங்க மரபு",
      desc: "மதுரை தமிழ்ச் சங்கக் கூட்டங்கள், முதற்சங்க மற்றும் இடைச்சங்க இலக்கியக் கூடுகை, முதல் தமிழ் வரிவடிவக் கல்வெட்டுகள்."
    },
    {
      period: "கி.மு. 3-ஆம் நூற்றாண்டு",
      title: "தொல்காப்பியக் காலக்கோளம்",
      desc: "எழத்து, சொல், பொருள் ஆகியவற்றிற்கு மிகத் தெளிவான, செம்மையான விதிகளுடன் தோற்றம் பெற்ற பேரிலக்கணம்."
    },
    {
      period: "கி.மு. 200 - கி.பி. 200",
      title: "செவ்வியல் சங்கத் தொகை நூல்கள்",
      desc: "எட்டுத்தொகை மற்றும் பத்துப்பாட்டு நூறுக்கணக்கான புலவர்களால் பாடப்பட்ட இயற்கை மற்றும் அகத்திணைப் பாடல்கள்."
    },
    {
      period: "கி.மு. 1-ஆம் நூற்றாண்டு",
      title: "திருக் குறள் - அறநெறி எழுச்சி",
      desc: "திருவள்ளுவர் வகுத்த ஈரடி அறக்குறள்கள், உலகளாவிய மனித ஒழுக்கம் மற்றும் வாழ்வியல் மேன்மைப் போதனைகள்."
    },
    {
      period: "கி.பி. 2-ஆம் நூற்றாண்டு",
      title: "பெரும் காப்பியங்கள் தோற்றம்",
      desc: "சிலப்பதிகாரம், மணிமேகலை உள்ளிட்ட இரட்டைக் காப்பியங்களின் வாயிலாக முத்தமிழ்ச் சமூக வாழ்வு விவரிக்கப்படல்."
    },
    {
      period: "கி.பி. 600 - 1200",
      title: "பக்தி இலக்கிய மறுமலர்ச்சி",
      desc: "தேவாரம், திவ்யபிரபந்தம் வாயிலாகத் தேன்தமிழில் இசைப்பாடல்கள் நதிபோலப் பாவிப் பரந்து தமிழ் வளர்த்த காலம்."
    },
    {
      period: "கி.பி. 1900 - தற்காலம்",
      title: "டிஜிட்டல் தமிழ்ச் சகாப்தம்",
      desc: "பாரதியார் முதல் தற்காலப் புதுக்கவிதை, உலக யூனிகோட் தரமுறைப்படுத்தல், மின்-நூலகக் காப்பகங்கள் மற்றும் செம்மொழி AI."
    }
  ];

  const CARD_THEMES = [
    { // 1. Sky/Slate Blue Light Theme
      bg: "bg-[#F0F9FF]/95 hover:bg-[#E0F2FE]/95",
      border: "border-blue-200/85 hover:border-blue-400/80",
      accent: "bg-blue-600",
      bulletBorder: "border-blue-400",
      badge: "bg-blue-100/80 text-blue-900 border-blue-200/50",
      glow: "hover:shadow-blue-200/50 hover:shadow-xl"
    },
    { // 2. Emerald Green Light Theme
      bg: "bg-[#ECFDF5]/95 hover:bg-[#D1FAE5]/95",
      border: "border-emerald-200/85 hover:border-emerald-400/80",
      accent: "bg-emerald-600",
      bulletBorder: "border-emerald-400",
      badge: "bg-emerald-100/80 text-emerald-900 border-emerald-200/50",
      glow: "hover:shadow-emerald-200/50 hover:shadow-xl"
    },
    { // 3. Warm Peach/Orange Light Theme
      bg: "bg-[#FFF7ED]/95 hover:bg-[#FFEDD5]/95",
      border: "border-orange-200/85 hover:border-orange-400/80",
      accent: "bg-orange-600",
      bulletBorder: "border-orange-400",
      badge: "bg-orange-100/80 text-orange-950 border-orange-200/50",
      glow: "hover:shadow-orange-200/50 hover:shadow-xl"
    },
    { // 4. Violet Light Theme
      bg: "bg-[#F5F3FF]/95 hover:bg-[#EDE9FE]/95",
      border: "border-violet-200/85 hover:border-violet-400/80",
      accent: "bg-violet-600",
      bulletBorder: "border-violet-400",
      badge: "bg-violet-100/80 text-violet-905 border-violet-200/50",
      glow: "hover:shadow-violet-200/50 hover:shadow-xl"
    },
    { // 5. Rose Pink Light Theme
      bg: "bg-[#FFF1F2]/95 hover:bg-[#FFE4E6]/95",
      border: "border-rose-200/85 hover:border-rose-400/80",
      accent: "bg-rose-600",
      bulletBorder: "border-rose-400",
      badge: "bg-rose-100/80 text-rose-950 border-rose-200/50",
      glow: "hover:shadow-rose-200/50 hover:shadow-xl"
    },
    { // 6. Yellow/Amber Light Theme
      bg: "bg-[#FEFCE8]/95 hover:bg-[#FEF9C3]/95",
      border: "border-yellow-200/85 hover:border-yellow-400/80",
      accent: "bg-amber-600",
      bulletBorder: "border-amber-400",
      badge: "bg-yellow-100/80 text-yellow-950 border-yellow-200/50",
      glow: "hover:shadow-yellow-200/50 hover:shadow-xl"
    },
    { // 7. Cyan Light Theme
      bg: "bg-[#ECFEFF]/95 hover:bg-[#CFFAFE]/95",
      border: "border-cyan-200/85 hover:border-cyan-400/80",
      accent: "bg-cyan-600",
      bulletBorder: "border-cyan-400",
      badge: "bg-cyan-100/80 text-cyan-950 border-cyan-200/50",
      glow: "hover:shadow-cyan-200/50 hover:shadow-xl"
    }
  ];

  return (
    <div className="p-8 md:p-12 bg-white/45 rounded-3xl border border-stone-200/50 glass-panel md:space-y-10 relative overflow-hidden shadow-2xl shadow-stone-100/30">
      <div className="text-center max-w-lg mx-auto mb-10">
        <h3 className="text-2xl font-bold text-brand-dark">தமிழ் இலக்கிய வரலாற்றுக் காலக்கோடு</h3>
        <p className="text-xs text-stone-500 leading-relaxed mt-1.5">
          இரண்டாயிரத்து ஐந்நூறு ஆண்டு காலத்திற்கும் மேலான தமிழின் வரலாற்றுப் படிநிலைக் கோளம்
        </p>
      </div>

      {/* Timeline Animated Vertical Zigzag Roadmap */}
      <div className="relative py-8">
        {/* Vertical roadmap multi-color gradient tracer line */}
        <div className="absolute left-[20px] md:left-1/2 top-4 bottom-4 w-[4.5px] bg-gradient-to-b from-blue-500 via-emerald-500 via-orange-500 via-violet-500 via-rose-500 via-amber-500 to-cyan-500 -translate-x-1/2 rounded-full opacity-80" />

        <div className="space-y-12 relative">
          {TIMELINE_EVENTS.map((evt, index) => {
            const isEven = index % 2 === 0;
            const theme = CARD_THEMES[index % CARD_THEMES.length];

            return (
              <div key={index} className="relative flex flex-col md:flex-row items-stretch">
                {/* Left side column (contains content for even, empty for odd on desktop) */}
                <div className={`w-full md:w-1/2 flex flex-col justify-center ${isEven ? "md:pr-12 md:text-right" : "md:pl-12 order-last md:order-none"}`}>
                  {isEven ? (
                    <motion.div
                      initial={{ opacity: 0, x: -50, y: 20 }}
                      whileInView={{ opacity: 1, x: 0, y: 0 }}
                      viewport={{ once: true, margin: "-80px" }}
                      transition={{ duration: 0.65, ease: "easeOut" }}
                      whileHover={{ y: -6, scale: 1.025, transition: { duration: 0.2 } }}
                      className={`rounded-2xl p-6 border ${theme.bg} ${theme.border} ${theme.glow} shadow-md transition-all text-left md:text-right flex flex-col gap-2 pl-12 md:pl-6 ml-4 md:ml-0 cursor-pointer`}
                    >
                      <span className={`self-start md:self-end inline-block text-[10px] font-bold px-2.5 py-0.5 rounded-md font-sans border ${theme.badge}`}>
                        {evt.period}
                      </span>
                      <h4 className="text-base font-bold text-brand-dark leading-tight mt-1">
                        {evt.title}
                      </h4>
                      <p className="text-xs text-stone-600 leading-relaxed md:text-right text-left">
                        {evt.desc}
                      </p>
                    </motion.div>
                  ) : (
                    <div className="hidden md:block" />
                  )}
                </div>

                {/* Central Timeline Point Node */}
                <motion.div 
                  initial={{ scale: 0, opacity: 0 }}
                  whileInView={{ scale: 1, opacity: 1 }}
                  viewport={{ once: true, margin: "-80px" }}
                  transition={{ type: "spring", stiffness: 200, damping: 15, delay: 0.15 }}
                  whileHover={{ scale: 1.3, rotate: 10 }}
                  className={`absolute left-[20px] md:left-1/2 -translate-x-1/2 top-6 md:top-1/2 md:-translate-y-1/2 w-8 h-8 rounded-full bg-white border-4 ${theme.bulletBorder} flex items-center justify-center shadow-lg z-20 cursor-pointer`}
                >
                  <div className={`w-2.5 h-2.5 rounded-full ${theme.accent} animate-ping absolute opacity-60`} />
                  <div className={`w-2.5 h-2.5 rounded-full ${theme.accent} relative z-10`} />
                </motion.div>

                {/* Right side column (contains content for odd, empty for even on desktop) */}
                <div className={`w-full md:w-1/2 flex flex-col justify-center ${isEven ? "md:pr-12" : "md:pl-12 ml-4 md:ml-0"}`}>
                  {!isEven ? (
                    <motion.div
                      initial={{ opacity: 0, x: 50, y: 20 }}
                      whileInView={{ opacity: 1, x: 0, y: 0 }}
                      viewport={{ once: true, margin: "-80px" }}
                      transition={{ duration: 0.65, ease: "easeOut" }}
                      whileHover={{ y: -6, scale: 1.025, transition: { duration: 0.2 } }}
                      className={`rounded-2xl p-6 border ${theme.bg} ${theme.border} ${theme.glow} shadow-md transition-all text-left flex flex-col gap-2 pl-12 md:pl-6 cursor-pointer`}
                    >
                      <span className={`self-start inline-block text-[10px] font-bold px-2.5 py-0.5 rounded-md font-sans border ${theme.badge}`}>
                        {evt.period}
                      </span>
                      <h4 className="text-base font-bold text-brand-dark leading-tight mt-1">
                        {evt.title}
                      </h4>
                      <p className="text-xs text-stone-600 leading-relaxed">
                        {evt.desc}
                      </p>
                    </motion.div>
                  ) : (
                    <div className="hidden md:block" />
                  )}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
