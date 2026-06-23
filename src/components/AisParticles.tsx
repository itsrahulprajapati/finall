/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "motion/react";

interface Particle {
  id: number;
  x: number; // Left start %
  y: number; // Top start %
  color: string;
  size: number;
  rotationSpeed: number;
  speed: number;
  symbol: string;
}

interface Balloon {
  id: number;
  x: number; // Left position
  color: string;
  size: number;
  delay: number;
  duration: number;
  emoji: string;
}

export function ConfettiShower({ active, durationMs = 5000 }: { active: boolean; durationMs?: number }) {
  const [particles, setParticles] = useState<Particle[]>([]);
  const [internalActive, setInternalActive] = useState(false);

  useEffect(() => {
    if (active) {
      setInternalActive(true);
      const items: Particle[] = Array.from({ length: 45 }).map((_, i) => {
        const colors = [
          "bg-pink-400",
          "bg-rose-400",
          "bg-indigo-300",
          "bg-yellow-300",
          "bg-rose-500",
          "bg-red-400",
          "bg-purple-300",
          "bg-emerald-300",
        ];
        const symbols = ["❤️", "✨", "🌸", "⭐", "🎉"];
        return {
          id: i + Math.random(),
          x: Math.random() * 100,
          y: -10 - Math.random() * 30,
          color: colors[Math.floor(Math.random() * colors.length)],
          size: Math.random() * 14 + 6,
          rotationSpeed: Math.random() * 360 * (Math.random() > 0.5 ? 1 : -1),
          speed: Math.random() * 3 + 2,
          symbol: symbols[Math.floor(Math.random() * symbols.length)],
        };
      });
      setParticles(items);

      const timer = setTimeout(() => {
        setInternalActive(false);
      }, durationMs);

      return () => clearTimeout(timer);
    }
  }, [active, durationMs]);

  if (!internalActive) return null;

  return (
    <div className="fixed inset-0 pointer-events-none overflow-hidden z-40">
      {particles.map((p) => {
        const isEmoji = p.id % 2 === 0;
        return (
          <motion.div
            key={p.id}
            initial={{ y: `${p.y}vh`, x: `${p.x}vw`, opacity: 1, rotate: 0 }}
            animate={{
              y: "110vh",
              x: `${p.x + (Math.sin(p.id) * 8)}vw`,
              rotate: p.rotationSpeed,
              opacity: [1, 1, 0.8, 0],
            }}
            transition={{
              duration: p.speed,
              ease: "easeOut",
            }}
            className={`absolute flex items-center justify-center`}
            style={{
              width: p.size,
              height: p.size,
            }}
          >
            {isEmoji ? (
              <span className="text-sm select-none">{p.symbol}</span>
            ) : (
              <div
                className={`w-full h-full rounded-full opacity-80 ${p.color}`}
                style={{ transform: Math.random() > 0.5 ? "skewX(15deg)" : "skewY(10deg)" }}
              />
            )}
          </motion.div>
        );
      })}
    </div>
  );
}

export function BalloonShower({ active }: { active: boolean }) {
  const [balloons, setBalloons] = useState<Balloon[]>([]);

  useEffect(() => {
    if (active) {
      const colors = [
        "🎈", // Red Balloon
        "💗", // Pink Heart
        "🧁", // Cupcake
        "🎁", // Gift box
        "🎈", // Yellow balloon (represented by 🎈 for standard but styled in CSS)
        "💝", // Gift box heart
      ];
      const items: Balloon[] = Array.from({ length: 15 }).map((_, i) => ({
        id: i + Math.random(),
        x: Math.random() * 85 + 5, // 5% to 90%
        color: colors[i % colors.length],
        size: Math.random() * 20 + 30, // 30px to 50px
        delay: Math.random() * 1.5,
        duration: Math.random() * 5 + 5, // 5s to 10s
        emoji: colors[i % colors.length],
      }));
      setBalloons(items);
    } else {
      setBalloons([]);
    }
  }, [active]);

  return (
    <div className="fixed inset-0 pointer-events-none overflow-hidden z-30">
      <AnimatePresence>
        {balloons.map((b) => (
          <motion.div
            key={b.id}
            initial={{ y: "110vh", x: `${b.x}vw`, opacity: 0, scale: 0.7 }}
            animate={{
              y: "-15vh",
              x: `${b.x + (Math.cos(b.id) * 15)}vw`,
              opacity: [0, 0.95, 0.95, 0.5, 0],
              scale: [0.7, 1.15, 1, 1],
            }}
            exit={{ opacity: 0 }}
            transition={{
              duration: b.duration,
              delay: b.delay,
              ease: "easeOut",
            }}
            className="absolute flex flex-col items-center select-none"
            style={{ fontSize: b.size }}
          >
            <div>{b.emoji}</div>
            {/* Balloon String */}
            <div className="w-0.5 h-12 bg-pink-300/40 opacity-70 -mt-2" />
          </motion.div>
        ))}
      </AnimatePresence>
    </div>
  );
}
