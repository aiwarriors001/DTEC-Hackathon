/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useEffect, useState, useRef } from "react";
import { motion } from "motion/react";

function CountingNumber({ value, suffix, label }: { value: number; suffix: string; label: string }) {
  const [current, setCurrent] = useState(0);
  const elementRef = useRef<HTMLDivElement>(null);
  const [hasStarted, setHasStarted] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setHasStarted(true);
        }
      },
      { threshold: 0.1 }
    );

    if (elementRef.current) {
      observer.observe(elementRef.current);
    }

    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!hasStarted) return;

    let start = 0;
    const end = value;
    const duration = 2000; // 2 seconds animation
    const stepTime = Math.max(Math.floor(duration / end), 12);
    
    // Increments smoothly
    const timer = setInterval(() => {
      start += Math.ceil(end / 100);
      if (start >= end) {
        clearInterval(timer);
        setCurrent(end);
      } else {
        setCurrent(start);
      }
    }, stepTime);

    return () => clearInterval(timer);
  }, [hasStarted, value]);

  return (
    <div ref={elementRef} className="flex flex-col items-center justify-center p-6 bg-white/70 rounded-3xl border border-stone-200/40 glass-panel shadow-sm text-center">
      <div className="flex items-baseline justify-center">
        <span className="text-4xl md:text-5xl font-extrabold text-brand-dark tracking-tight">
          {current}
        </span>
        <span className="text-2xl md:text-3xl font-extrabold text-[#9A7B3E]">
          {suffix}
        </span>
      </div>
      <div className="text-xs font-bold text-stone-500 uppercase tracking-widest mt-2 block font-sans">
        {label}
      </div>
    </div>
  );
}

export function StatsCounter() {
  return (
    <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 bg-[#F8F1E4] p-6 rounded-3xl border border-[#ECD9BD] shadow-inner">
      <CountingNumber value={1000} suffix="+" label="கற்றல் பயனர்கள்" />
      <CountingNumber value={500} suffix="+" label="பயிற்சி சொற்கள்" />
      <CountingNumber value={100} suffix="+" label="சவால்கள்" />
      <CountingNumber value={50} suffix="+" label="பாடங்கள்" />
    </div>
  );
}
