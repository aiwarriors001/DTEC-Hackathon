/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from "react";
import { motion } from "motion/react";
import { CULTURE_ASSETS } from "../data";

export function CultureShowcase() {
  const [hoveredCardId, setHoveredCardId] = useState<string | null>(null);

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 py-2">
      {CULTURE_ASSETS.map((asset, index) => {
        const isHovered = hoveredCardId === asset.id;
        return (
          <motion.div
            key={asset.id}
            onHoverStart={() => setHoveredCardId(asset.id)}
            onHoverEnd={() => setHoveredCardId(null)}
            className="group cursor-pointer perspective-1000"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.5, delay: index * 0.08 }}
          >
            {/* Culture Custom styled Card */}
            <div
              className={`relative rounded-3xl p-6 h-full transition-all duration-500 overflow-hidden flex flex-col justify-between border ${
                isHovered
                  ? "bg-white border-[#ECD9BD] shadow-2xl shadow-yellow-100/30 -translate-y-2 scale-[1.01]"
                  : "bg-white/45 border-stone-200/50"
              } glass-panel`}
            >
              {/* Radial Soft Graphic Backgound Glow */}
              <div
                className={`absolute top-0 right-0 w-32 h-32 rounded-full blur-3xl pointer-events-none -mr-8 -mt-8 transition-opacity duration-500 ${
                  isHovered ? "bg-[#F5D67A]/30 opacity-100" : "bg-orange-100/10 opacity-0"
                }`}
              />

              <div>
                {/* Upper row */}
                <div className="flex items-center justify-between mb-4">
                  <span className="text-[10px] uppercase font-bold tracking-widest text-[#1A1A1A]/40 bg-stone-100 border border-stone-200/20 px-2.5 py-0.5 rounded-full font-sans">
                    {asset.badge}
                  </span>
                  
                  {/* Glowing Icon holder */}
                  <div
                    className={`w-12 h-12 rounded-2xl flex items-center justify-center transition-all duration-500 shadow-inner ${
                      isHovered
                        ? "bg-[#F8F1E4] text-[#9A7B3E] rotate-6"
                        : "bg-stone-50 text-stone-500"
                    }`}
                  >
                    <span className="material-icons-round text-2xl">
                      {asset.iconName}
                    </span>
                  </div>
                </div>

                <h4 className="text-xl font-bold text-brand-dark group-hover:text-[#9A7B3E] transition-colors leading-tight">
                  {asset.title}
                </h4>
                <span className="text-[10px] font-bold text-[#1A1A1A]/50 uppercase tracking-widest block mt-1 font-sans">
                  {asset.subtitle}
                </span>

                <p className="text-stone-500 text-xs leading-relaxed mt-4">
                  {asset.description}
                </p>
              </div>

              {/* Detail accent bar */}
              <div className="pt-6 mt-6 border-t border-stone-100 flex items-center justify-between">
                <span className="text-[10px] text-stone-400 font-sans tracking-wide">
                  தமிழொலி பண்பாட்டுப் பகிர்வு
                </span>
                
                <motion.div
                  className="w-8 h-8 rounded-full bg-[#FFFDF8] border border-[#ECD9BD] flex items-center justify-center text-[#9A7B3E]"
                  animate={{ scale: isHovered ? 1.1 : 1 }}
                  whileTap={{ scale: 0.95 }}
                >
                  <span className="material-icons-round text-sm">explore</span>
                </motion.div>
              </div>
            </div>
          </motion.div>
        );
      })}
    </div>
  );
}
