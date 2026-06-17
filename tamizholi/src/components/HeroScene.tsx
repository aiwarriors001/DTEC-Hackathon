/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect, useRef } from "react";
import { motion } from "motion/react";

export function HeroScene() {
  const containerRef = useRef<HTMLDivElement>(null);
  
  // Track cursor coordinates for interactive parallax / depth drift on the temple image
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 });

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      if (!containerRef.current) return;
      const rect = containerRef.current.getBoundingClientRect();
      const mouseX = (e.clientX - rect.left) / rect.width - 0.5;
      const mouseY = (e.clientY - rect.top) / rect.height - 0.5;
      setMousePos({ x: mouseX, y: mouseY });
    };

    window.addEventListener("mousemove", handleMouseMove);
    return () => window.removeEventListener("mousemove", handleMouseMove);
  }, []);

  return (
    <div
      ref={containerRef}
      className="absolute inset-0 overflow-hidden select-none pointer-events-auto perspective-1000 w-full h-full"
    >
      {/* Cinematic Animated & Interactive Temple Background Art */}
      <div className="absolute inset-0 w-full h-full pointer-events-none overflow-hidden select-none z-0 bg-[#FFFDF8]">
        <motion.img
          src="https://cdnb.artstation.com/p/assets/images/images/012/423/657/large/balaji-thiruvaiyaru-02.jpg?1534745415"
          alt="Ancient Tamil Temple Background"
          referrerPolicy="no-referrer"
          className="w-full h-full object-cover select-none filter brightness-115 contrast-[1.03]"
          style={{
            x: mousePos.x * -35,
            y: mousePos.y * -35 + 5,
            objectPosition: "center 12%",
          }}
          animate={{
            scale: [1.25, 1.29, 1.25],
          }}
          transition={{
            duration: 24,
            repeat: Infinity,
            ease: "easeInOut"
          }}
        />
        {/* Soft elegant vignette and left mask to keep the typography extremely readable dynamic without washing out the image detail */}
        <div className="absolute inset-0 bg-gradient-to-r from-[#FFFDF8]/50 via-[#FFFDF8]/15 to-transparent w-full h-full" />
        {/* Grounding fade to page bottom context */}
        <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-[#FFFDF8] to-transparent" />
      </div>
    </div>
  );
}
