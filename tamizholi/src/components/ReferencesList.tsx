/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from "react";
import { motion } from "motion/react";
import { REFERENCE_RESOURCES } from "../data";

export function ReferencesList() {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 py-2">
      {REFERENCE_RESOURCES.map((res, index) => {
        return (
          <motion.div
            key={res.id}
            className="group relative"
            initial={{ opacity: 0, scale: 0.96 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true, margin: "-55px" }}
            transition={{ duration: 0.4, delay: index * 0.05 }}
          >
            <div className="bg-white rounded-2xl p-6 h-full border border-stone-200/50 hover:border-amber-300 hover:shadow-xl hover:shadow-amber-100/20 transition-all duration-300 flex flex-col justify-between shadow-sm relative overflow-hidden">
              <div>
                {/* Header row */}
                <div className="flex items-center justify-between mb-4">
                  <div className="w-9 h-9 rounded-xl bg-amber-50 text-amber-900 flex items-center justify-center border border-amber-100 group-hover:bg-amber-100 transition-colors">
                    <span className="material-icons-round text-lg">
                      {res.iconName}
                    </span>
                  </div>
                  <span className="text-[9px] uppercase font-bold tracking-widest text-stone-400 font-sans px-2 py-0.5 bg-stone-50 rounded">
                    {res.category}
                  </span>
                </div>

                <h4 className="text-base font-bold text-brand-dark group-hover:text-amber-800 transition-colors">
                  {res.title}
                </h4>

                <p className="text-stone-500 text-xs leading-relaxed mt-2 line-clamp-3">
                  {res.description}
                </p>
              </div>

              {/* Action Button */}
              <div className="mt-5 pt-4 border-t border-stone-100 flex items-center justify-between text-xs font-bold text-amber-900 group-hover:text-amber-700 transition-colors">
                <span>{res.linkName}</span>
                <span className="material-icons-round text-sm group-hover:translate-x-1 transition-transform">
                  open_in_new
                </span>
              </div>
            </div>
          </motion.div>
        );
      })}
    </div>
  );
}
