/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { motion } from "motion/react";

// Helper for generating cute floating hearts around a specific spot
const LittleSparkles = () => {
  return (
    <div className="absolute inset-0 pointer-events-none overflow-hidden">
      {[...Array(6)].map((_, i) => (
        <motion.div
          key={i}
          className="absolute text-pink-400 text-xs"
          initial={{
            opacity: 0,
            scale: 0.5,
            x: "50%",
            y: "50%",
          }}
          animate={{
            opacity: [0, 1, 1, 0],
            scale: [0.5, 1.2, 1, 0.8],
            x: [`${40 + Math.random() * 20}%`, `${10 + Math.random() * 80}%`],
            y: [`${40 + Math.random() * 20}%`, `${10 + Math.random() * 80}%`],
          }}
          transition={{
            duration: 2 + Math.random() * 2,
            repeat: Infinity,
            delay: i * 0.5,
          }}
        >
          ✨
        </motion.div>
      ))}
    </div>
  );
};

// 1. Puppy with Rose (Welcome Proposal)
export function RosePuppy() {
  return (
    <div className="relative w-48 h-48 mx-auto flex items-center justify-center">
      <LittleSparkles />
      <motion.svg
        viewBox="0 0 200 200"
        className="w-full h-full"
        animate={{ y: [0, -6, 0] }}
        transition={{ duration: 2.5, repeat: Infinity, ease: "easeInOut" }}
      >
        {/* Shadow */}
        <ellipse cx="100" cy="180" rx="45" ry="8" fill="#fbcfe8" opacity="0.6" />

        {/* Ears (Floppy!) */}
        <motion.path
          d="M 40 60 C 20 60, 15 110, 35 120 C 50 125, 55 90, 55 70 Z"
          fill="#d97706"
          animate={{ rotate: [0, -5, 0] }}
          transition={{ duration: 1.8, repeat: Infinity, ease: "easeInOut" }}
        />
        <motion.path
          d="M 160 60 C 180 60, 185 110, 165 120 C 150 125, 145 90, 145 70 Z"
          fill="#d97706"
          animate={{ rotate: [0, 5, 0] }}
          transition={{ duration: 1.8, repeat: Infinity, ease: "easeInOut", delay: 0.2 }}
        />

        {/* Head */}
        <circle cx="100" cy="95" r="55" fill="#fef3c7" />
        <path d="M 65 75 Q 100 65 135 75" fill="none" stroke="#d97706" strokeWidth="4" opacity="0.1" />

        {/* Blushing Cheeks */}
        <circle cx="65" cy="115" r="10" fill="#f43f5e" opacity="0.4" />
        <circle cx="135" cy="115" r="10" fill="#f43f5e" opacity="0.4" />

        {/* Eyes (Cute blink!) */}
        <motion.g
          animate={{ scaleY: [1, 1, 0.1, 1, 1] }}
          transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
          style={{ originX: "100px", originY: "100px" }}
        >
          {/* Left Eye */}
          <circle cx="75" cy="100" r="8" fill="#1e293b" />
          <circle cx="72" cy="97" r="3" fill="#ffffff" />
          <circle cx="78" cy="103" r="1.5" fill="#ffffff" />

          {/* Right Eye */}
          <circle cx="125" cy="100" r="8" fill="#1e293b" />
          <circle cx="122" cy="97" r="3" fill="#ffffff" />
          <circle cx="128" cy="103" r="1.5" fill="#ffffff" />
        </motion.g>

        {/* Snout Area */}
        <ellipse cx="100" cy="120" rx="16" ry="12" fill="#ffffff" />
        <polygon points="94,114 106,114 100,121" fill="#1e293b" />
        {/* Mouth line */}
        <path d="M 98 123 Q 100 126 102 123" fill="none" stroke="#1e293b" strokeWidth="2" />

        {/* The Rose (in mouth!) */}
        <motion.g
          initial={{ rotate: -5 }}
          animate={{ rotate: [5, -5, 5] }}
          transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
          style={{ originX: "100px", originY: "125px" }}
        >
          {/* Stem */}
          <path d="M 100 123 C 115 125, 130 135, 145 130" fill="none" stroke="#16a34a" strokeWidth="4" strokeLinecap="round" />
          {/* Leaf */}
          <path d="M 124 131 Q 130 120 135 130 Q 128 138 124 131" fill="#16a34a" />
          {/* Rose Buds */}
          <circle cx="145" cy="128" r="12" fill="#e11d48" />
          <circle cx="140" cy="125" r="9" fill="#f43f5e" />
          <path d="M 145 122 C 147 116, 155 126, 147 132" fill="none" stroke="#be123c" strokeWidth="2" />
        </motion.g>

        {/* Paws */}
        <circle cx="75" cy="155" r="14" fill="#fde68a" />
        <circle cx="125" cy="155" r="14" fill="#fde68a" />
        <path d="M 70 152 Q 75 146 80 152" fill="none" stroke="#d97706" strokeWidth="2" opacity="0.3" />
        <path d="M 120 152 Q 125 146 130 152" fill="none" stroke="#d97706" strokeWidth="2" opacity="0.3" />
      </motion.svg>
    </div>
  );
}

// 2. Angry Puppy (No page)
export function AngryPuppy() {
  return (
    <div className="relative w-48 h-48 mx-auto flex items-center justify-center">
      {/* Animated steam puffs */}
      <div className="absolute inset-x-0 top-0 pointer-events-none">
        <motion.div
          className="absolute bg-gray-200 text-xs rounded-full p-1 opacity-75 border"
          style={{ left: "20%", top: "10px" }}
          animate={{
            y: [-10, -35],
            x: [-5, -15],
            opacity: [0, 0.8, 0],
            scale: [0.5, 1.2],
          }}
          transition={{ duration: 1.5, repeat: Infinity, ease: "easeOut" }}
        >
          😤
        </motion.div>
        <motion.div
          className="absolute bg-gray-200 text-xs rounded-full p-1 opacity-75 border"
          style={{ right: "20%", top: "10px" }}
          animate={{
            y: [-10, -35],
            x: [5, 15],
            opacity: [0, 0.8, 0],
            scale: [0.5, 1.2],
          }}
          transition={{ duration: 1.5, repeat: Infinity, ease: "easeOut", delay: 0.65 }}
        >
          💨
        </motion.div>
      </div>

      <motion.svg
        viewBox="0 0 200 200"
        className="w-full h-full"
        animate={{
          x: [-2, 2, -2, 2, 0],
          rotate: [-1, 1, -1, 1, 0],
        }}
        transition={{
          duration: 0.15,
          repeat: Infinity,
          repeatType: "reverse",
        }}
      >
        {/* Shadow */}
        <ellipse cx="100" cy="180" rx="45" ry="8" fill="#fbcfe8" opacity="0.7" />

        {/* Ears tense */}
        <path d="M 45 60 C 30 45, 15 90, 30 110 C 40 120, 50 100, 50 80 Z" fill="#d97706" />
        <path d="M 155 60 C 170 45, 185 90, 170 110 C 160 120, 150 100, 150 80 Z" fill="#d97706" />

        {/* Angry face glow background */}
        <circle cx="100" cy="95" r="55" fill="#fef3c7" />
        <circle cx="100" cy="95" r="55" fill="#ef4444" opacity="0.15" />

        {/* Angry cheeks */}
        <circle cx="65" cy="120" r="12" fill="#ef4444" opacity="0.5" />
        <circle cx="135" cy="120" r="12" fill="#ef4444" opacity="0.5" />

        {/* Angry Eyebrows */}
        <path d="M 60 85 L 85 98" stroke="#1e293b" strokeWidth="5" strokeLinecap="round" />
        <path d="M 140 85 L 115 98" stroke="#1e293b" strokeWidth="5" strokeLinecap="round" />

        {/* Eyes (Furious but cute) */}
        <circle cx="75" cy="103" r="7" fill="#1e293b" />
        <circle cx="73" cy="101" r="2.5" fill="#ffffff" />
        <circle cx="125" cy="103" r="7" fill="#1e293b" />
        <circle cx="123" cy="101" r="2.5" fill="#ffffff" />

        {/* Snout Area */}
        <ellipse cx="100" cy="125" rx="14" ry="10" fill="#ffffff" />
        <polygon points="94,120 106,120 100,126" fill="#1e293b" />
        {/* Angry Pouting Mouth */}
        <path d="M 92 135 Q 100 128 108 135" fill="none" stroke="#1e293b" strokeWidth="3" strokeLinecap="round" />

        {/* Angry fists */}
        <circle cx="75" cy="160" r="12" fill="#fde68a" stroke="#d97706" strokeWidth="2" />
        <circle cx="125" cy="160" r="12" fill="#fde68a" stroke="#d97706" strokeWidth="2" />
      </motion.svg>
    </div>
  );
}

// 3. Happy Puppy (Appreciation Page)
export function HappyPuppy() {
  return (
    <div className="relative w-48 h-48 mx-auto flex items-center justify-center">
      <div className="absolute inset-0 pointer-events-none">
        {/* Floating tiny sparkles & flowers */}
        {[...Array(4)].map((_, i) => (
          <motion.div
            key={i}
            className="absolute text-yellow-400 text-lg"
            animate={{
              y: [100, -30],
              opacity: [0, 1, 0],
              scale: [0.6, 1.2, 0.8],
            }}
            transition={{
              duration: 2,
              repeat: Infinity,
              delay: i * 0.5,
              ease: "easeOut",
            }}
            style={{
              left: `${15 + i * 25}%`,
              top: `${10 + Math.random() * 40}%`,
            }}
          >
            🌸
          </motion.div>
        ))}
      </div>
      <motion.svg
        viewBox="0 0 200 200"
        className="w-full h-full"
        animate={{
          y: [0, -18, 0],
          scaleY: [1, 0.9, 1.05, 1],
        }}
        transition={{
          duration: 1.2,
          repeat: Infinity,
          ease: "easeInOut",
        }}
      >
        {/* Shadow shrinking and growing */}
        <ellipse cx="100" cy="180" rx="50" ry="8" fill="#fbcfe8" opacity="0.6" />

        {/* Happy floppy ears waving up and down */}
        <motion.path
          d="M 40 60 C 15 50, 10 90, 30 110 C 42 118, 48 95, 48 70 Z"
          fill="#d97706"
          animate={{ rotate: [0, -15, 0] }}
          transition={{ duration: 1.2, repeat: Infinity, ease: "easeInOut" }}
        />
        <motion.path
          d="M 160 60 C 185 50, 190 90, 170 110 C 158 118, 152 95, 152 70 Z"
          fill="#d97706"
          animate={{ rotate: [0, 15, 0] }}
          transition={{ duration: 1.2, repeat: Infinity, ease: "easeInOut", delay: 0.1 }}
        />

        {/* Head */}
        <circle cx="100" cy="95" r="55" fill="#fef3c7" />

        {/* Yellow flower crown */}
        <g>
          {/* Flower 1 */}
          <circle cx="75" cy="45" r="7" fill="#facc15" />
          <circle cx="75" cy="45" r="3" fill="#ea580c" />
          {/* Flower 2 */}
          <circle cx="100" cy="40" r="7" fill="#facc15" />
          <circle cx="100" cy="40" r="3" fill="#ea580c" />
          {/* Flower 3 */}
          <circle cx="125" cy="45" r="7" fill="#facc15" />
          <circle cx="125" cy="45" r="3" fill="#ea580c" />
        </g>

        {/* Rosy Cheeks */}
        <circle cx="63" cy="115" r="11" fill="#f43f5e" opacity="0.5" />
        <circle cx="137" cy="115" r="11" fill="#f43f5e" opacity="0.5" />

        {/* Happy eyes: curved arches of joy */}
        <path d="M 68 100 Q 75 90 82 100" fill="none" stroke="#1e293b" strokeWidth="5" strokeLinecap="round" />
        <path d="M 118 100 Q 125 90 132 100" fill="none" stroke="#1e293b" strokeWidth="5" strokeLinecap="round" />

        {/* Nose & Big Happy Smile */}
        <ellipse cx="100" cy="115" rx="12" ry="8" fill="#ffffff" />
        <polygon points="95,110 105,110 100,115" fill="#1e293b" />

        {/* Wide Open Mouth with Tongue */}
        <path d="M 90 120 Q 100 142 110 120 Z" fill="#991b1b" />
        <path d="M 94 127 Q 100 132 106 127 Q 100 138 94 127" fill="#f43f5e" />

        {/* Happy Waving Paws */}
        <motion.circle
          cx="60"
          cy="145"
          r="14"
          fill="#fde68a"
          animate={{ y: [0, -8, 0] }}
          transition={{ duration: 0.6, repeat: Infinity, repeatType: "reverse" }}
        />
        <motion.circle
          cx="140"
          cy="145"
          r="14"
          fill="#fde68a"
          animate={{ y: [0, -8, 0] }}
          transition={{ duration: 0.6, repeat: Infinity, repeatType: "reverse", delay: 0.3 }}
        />
      </motion.svg>
    </div>
  );
}

// 4. Birthday Puppy (Birthday Wish)
export function BirthdayPuppy() {
  return (
    <div className="relative w-48 h-48 mx-auto flex items-center justify-center">
      <div className="absolute inset-0 pointer-events-none">
        {/* Tiny colorful balloons and sparks */}
        {[...Array(5)].map((_, i) => (
          <motion.div
            key={i}
            className="absolute text-xs"
            animate={{
              y: [60, -40],
              x: [0, (i % 2 === 0 ? 15 : -15)],
              opacity: [0, 1, 0],
            }}
            transition={{
              duration: 2.5,
              repeat: Infinity,
              delay: i * 0.4,
              ease: "easeOut",
            }}
            style={{
              left: `${20 + i * 15}%`,
              top: `${15 + Math.random() * 30}%`,
            }}
          >
            {["🎈", "💝", "✨", "🎉", "🍬"][i % 5]}
          </motion.div>
        ))}
      </div>

      <motion.svg
        viewBox="0 0 200 200"
        className="w-full h-full"
        animate={{ rotate: [-2, 2, -2] }}
        transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
      >
        {/* Shadow */}
        <ellipse cx="100" cy="183" rx="42" ry="7" fill="#fbcfe8" opacity="0.6" />

        {/* Ears */}
        <path d="M 42 62 C 22 62, 17 112, 37 122 C 52 127, 57 92, 57 72 Z" fill="#d97706" />
        <path d="M 158 62 C 178 62, 183 112, 163 122 C 148 127, 143 92, 143 72 Z" fill="#d97706" />

        {/* Head */}
        <circle cx="100" cy="98" r="52" fill="#fef3c7" />

        {/* Cozy Party Hat */}
        <g>
          {/* Main Cone */}
          <polygon points="100,5 68,52 132,52" fill="#f43f5e" />
          {/* Stripes */}
          <polygon points="100,5 80,52 92,52" fill="#facc15" />
          <polygon points="100,5 110,52 122,52" fill="#60a5fa" />
          {/* Pom pom */}
          <motion.circle
            cx="100"
            cy="4"
            r="8"
            fill="#ffffff"
            animate={{ scale: [1, 1.2, 1] }}
            transition={{ duration: 1, repeat: Infinity }}
          />
        </g>

        {/* Blushing */}
        <circle cx="68" cy="118" r="10" fill="#f43f5e" opacity="0.5" />
        <circle cx="132" cy="118" r="10" fill="#f43f5e" opacity="0.5" />

        {/* Eyes (Adorable twinkling stars or happy circles) */}
        <circle cx="78" cy="102" r="7" fill="#1e293b" />
        <circle cx="75" cy="99" r="3" fill="#ffffff" />
        <circle cx="122" cy="102" r="7" fill="#1e293b" />
        <circle cx="119" cy="99" r="3" fill="#ffffff" />

        {/* Snout */}
        <ellipse cx="100" cy="120" rx="14" ry="10" fill="#ffffff" />
        <polygon points="95,115 105,115 100,121" fill="#1e293b" />

        {/* Birthday blower in mouth */}
        <motion.g
          animate={{ scaleX: [1, 1.4, 1], rotate: [0, -3, 3, 0] }}
          transition={{ duration: 1.8, repeat: Infinity, ease: "easeInOut" }}
          style={{ originX: "100px", originY: "123px" }}
        >
          {/* Rollout tube */}
          <path d="M 100 123 C 110 126, 125 120, 142 124" fill="none" stroke="#60a5fa" strokeWidth="5" strokeLinecap="round" />
          <circle cx="143" cy="122" r="5" fill="#facc15" />
        </motion.g>

        {/* Paw holding a gift bow or cupcake */}
        <ellipse cx="100" cy="158" rx="18" ry="12" fill="#f43f5e" />
        <rect x="96" y="146" width="8" height="24" fill="#fde68a" />
        <circle cx="100" cy="144" r="6" fill="#facc15" />
      </motion.svg>
    </div>
  );
}

// 5. Hug Characters (Final Love Message)
export function HugCharacters() {
  return (
    <div className="relative w-56 h-48 mx-auto flex items-center justify-center">
      {/* Floating hearts emerging from hug */}
      <div className="absolute inset-0 pointer-events-none">
        {[...Array(6)].map((_, i) => (
          <motion.div
            key={i}
            className="absolute text-rose-500 text-lg"
            animate={{
              y: [40, -60],
              x: [(i % 2 === 0 ? 20 : -20), (i % 2 === 0 ? -15 : 15)],
              opacity: [0, 1, 0],
              scale: [0.5, 1.3, 0.7],
            }}
            transition={{
              duration: 3,
              repeat: Infinity,
              delay: i * 0.5,
              ease: "easeOut",
            }}
            style={{
              left: `${35 + (i * 8)}%`,
              top: "40%",
            }}
          >
            ❤️
          </motion.div>
        ))}
      </div>

      <motion.svg
        viewBox="0 0 220 180"
        className="w-full h-full"
        animate={{ y: [2, -2, 2] }}
        transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
      >
        {/* Soft shadow */}
        <ellipse cx="110" cy="165" rx="70" ry="10" fill="#fbcfe8" opacity="0.6" />

        {/* LEFT PUPPY (White/Cream Chibi) */}
        <motion.g
          animate={{
            rotate: [2, -2, 2],
            x: [1, -1, 1],
          }}
          transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
          style={{ originX: "80px", originY: "140px" }}
        >
          {/* Ear */}
          <path d="M 50 65 C 32 65, 30 100, 42 110 Q 55 115 55 90 Z" fill="#e2e8f0" />
          {/* Body/Head */}
          <circle cx="85" cy="105" r="42" fill="#f8fafc" />
          {/* Cheek */}
          <circle cx="60" cy="115" r="7" fill="#f43f5e" opacity="0.4" />
          {/* Eyes happy */}
          <path d="M 64 105 Q 70 98 76 105" fill="none" stroke="#1e293b" strokeWidth="4.5" strokeLinecap="round" />
          {/* Hug arm */}
          <path d="M 95 120 C 110 115, 120 115, 130 125" fill="none" stroke="#f8fafc" strokeWidth="12" strokeLinecap="round" />
        </motion.g>

        {/* RIGHT PUPPY (Pink/Caramel Chibi) */}
        <motion.g
          animate={{
            rotate: [-2, 2, -2],
            x: [-1, 1, -1],
          }}
          transition={{ duration: 2, repeat: Infinity, ease: "easeInOut", delay: 0.1 }}
          style={{ originX: "140px", originY: "140px" }}
        >
          {/* Ear */}
          <path d="M 170 65 C 188 65, 190 100, 178 110 Q 165 115 165 90 Z" fill="#b45309" />
          {/* Body/Head */}
          <circle cx="135" cy="105" r="42" fill="#ffd8a8" />
          {/* Cheek */}
          <circle cx="160" cy="115" r="7" fill="#f43f5e" opacity="0.4" />
          {/* Eyes happy curved */}
          <path d="M 144 105 Q 150 98 156 105" fill="none" stroke="#1e293b" strokeWidth="4.5" strokeLinecap="round" />
          {/* Hug arm */}
          <path d="M 125 120 C 110 115, 100 115, 90 125" fill="none" stroke="#ffd8a8" strokeWidth="12" strokeLinecap="round" />
        </motion.g>

        {/* Heart at the center of the hug */}
        <motion.path
          d="M 110 95 C 110 91, 104 85, 99 85 C 92 85, 90 92, 95 101 C 102 108, 110 115, 110 115 C 110 115, 118 108, 125 101 C 130 92, 128 85, 121 85 C 116 85, 110 91, 110 95"
          fill="#f43f5e"
          animate={{ scale: [0.95, 1.15, 0.95] }}
          transition={{ duration: 1.2, repeat: Infinity }}
          style={{ originX: "110px", originY: "100px" }}
        />
      </motion.svg>
    </div>
  );
}
