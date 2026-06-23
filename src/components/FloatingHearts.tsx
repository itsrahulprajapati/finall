/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "motion/react";

interface Heart {
  id: number;
  x: number; // horizontal start %
  size: number; // diameter in pixels
  delay: number; // animation delay
  duration: number; // rising duration
  color: string; // pinkish / red gradient tones
  swayAmplitude: number; // horizontal sway distance
}

export function FloatingHearts() {
  const [hearts, setHearts] = useState<Heart[]>([]);

  useEffect(() => {
    // Generate static seed pool of gorgeous floating hearts
    const initialPool: Heart[] = Array.from({ length: 18 }).map((_, i) => {
      const colors = [
        "text-rose-400",
        "text-pink-400",
        "text-rose-500",
        "text-pink-500",
        "text-rose-300",
        "text-pink-300",
        "text-red-400",
      ];
      return {
        id: i,
        x: Math.random() * 90 + 5, // 5% to 95%
        size: Math.random() * 18 + 10, // 10px to 28px
        delay: Math.random() * 6,
        duration: Math.random() * 6 + 6, // 6s to 12s
        color: colors[Math.floor(Math.random() * colors.length)],
        swayAmplitude: Math.random() * 40 + 20, // 20px to 60px
      };
    });
    setHearts(initialPool);

    // Swap hearts periodically to reset coordinates and create infinite variety
    const interval = setInterval(() => {
      setHearts((prevHearts) =>
        prevHearts.map((h) => {
          if (Math.random() > 0.4) return h; // 40% chance of random redesigning
          return {
            ...h,
            x: Math.random() * 90 + 5,
            delay: 0,
            duration: Math.random() * 6 + 6,
          };
        })
      );
    }, 10000);

    return () => clearInterval(interval);
  }, []);

  return (
    <div className="fixed inset-0 pointer-events-none overflow-hidden z-10">
      <AnimatePresence>
        {hearts.map((heart) => (
          <motion.div
            key={heart.id}
            initial={{ y: "110vh", x: `${heart.x}vw`, opacity: 0, scale: 0.6 }}
            animate={{
              y: "-15vh",
              opacity: [0, 0.85, 0.85, 0.4, 0],
              scale: [0.6, 1.1, 1, 0.9, 0.7],
              // Sway horizontal trajectory
              x: [
                `${heart.x}vw`,
                `${heart.x + (heart.swayAmplitude / window.innerWidth) * 100}vw`,
                `${heart.x - (heart.swayAmplitude / window.innerWidth) * 100}vw`,
                `${heart.x}vw`,
              ],
            }}
            transition={{
              duration: heart.duration,
              delay: heart.delay,
              repeat: Infinity,
              ease: "linear",
            }}
            className="absolute select-none"
            style={{ width: heart.size, height: heart.size }}
          >
            <svg
              className={heart.color}
              viewBox="0 0 24 24"
              fill="currentColor"
              style={{ width: "100%", height: "100%" }}
            >
              <path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z" />
            </svg>
          </motion.div>
        ))}
      </AnimatePresence>
    </div>
  );
}
