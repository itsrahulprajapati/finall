/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useEffect, useRef, useState } from "react";
import { Music, Volume2, VolumeX, HeartHandshake } from "lucide-react";
import { motion } from "motion/react";

// Cute custom lullaby melody for a true digital music box (Notes & Durations)
// Canon in D simplified bell sequence
const MELODY = [
  { note: "F#5", freq: 698.46, delay: 0 },
  { note: "D5", freq: 587.33, delay: 0.5 },
  { note: "A5", freq: 880.00, delay: 1.0 },
  { note: "F#5", freq: 698.46, delay: 1.5 },
  { note: "G5", freq: 783.99, delay: 2.0 },
  { note: "D5", freq: 587.33, delay: 2.5 },
  { note: "B5", freq: 987.77, delay: 3.0 },
  { note: "G5", freq: 783.99, delay: 3.5 },
  
  { note: "A5", freq: 880.00, delay: 4.0 },
  { note: "E5", freq: 659.25, delay: 4.5 },
  { note: "C#6", freq: 1109.73, delay: 5.0 },
  { note: "A5", freq: 880.00, delay: 5.5 },
  { note: "B5", freq: 987.77, delay: 6.0 },
  { note: "F#5", freq: 698.46, delay: 6.5 },
  { note: "D6", freq: 1174.66, delay: 7.0 },
  { note: "B5", freq: 987.77, delay: 7.5 },

  { note: "G5", freq: 783.99, delay: 8.0 },
  { note: "D5", freq: 587.33, delay: 8.5 },
  { note: "B5", freq: 987.77, delay: 9.0 },
  { note: "G5", freq: 783.99, delay: 9.5 },
  { note: "A5", freq: 880.00, delay: 10.0 },
  { note: "E5", freq: 659.25, delay: 10.5 },
  { note: "C#6", freq: 1109.73, delay: 11.0 },
  { note: "A5", freq: 880.00, delay: 11.5 },
];

export function BackgroundMusic() {
  const [isPlaying, setIsPlaying] = useState(false);
  const [volume, setVolume] = useState(0.4); // Sweet default volume
  const [showVolumeSlider, setShowVolumeSlider] = useState(false);
  
  const audioCtxRef = useRef<AudioContext | null>(null);
  const mainGainRef = useRef<GainNode | null>(null);
  const delayNodeRef = useRef<DelayNode | null>(null);
  const schedulerTimerRef = useRef<number | null>(null);
  
  const nextNoteTimeRef = useRef<number>(0);
  const melodyIndexRef = useRef<number>(0);

  // Initialize Web Audio API elements (Client-side, lazy)
  const initAudio = () => {
    if (audioCtxRef.current) return;
    
    const AudioContextClass = window.AudioContext || (window as any).webkitAudioContext;
    if (!AudioContextClass) return;

    const ctx = new AudioContextClass();
    const mainGain = ctx.createGain();
    mainGain.gain.value = volume;

    // Sweet ambient delay for spatial music box vibes
    const delay = ctx.createDelay(1.0);
    delay.delayTime.value = 0.38; // Dot-eighth style echo
    const delayGain = ctx.createGain();
    delayGain.gain.value = 0.35; // Gentle echo volume

    // Connect feedback loop for delay
    delay.connect(delayGain);
    delayGain.connect(delay);

    // Map outputs
    mainGain.connect(ctx.destination);
    delayNodeRef.current = delay;
    
    // Connect original with delay
    delayGain.connect(mainGain);

    audioCtxRef.current = ctx;
    mainGainRef.current = mainGain;
  };

  // Trigger a magical sine/triangle chiming bell tone
  const playBellTone = (freq: number, time: number) => {
    const ctx = audioCtxRef.current;
    const outGain = mainGainRef.current;
    if (!ctx || !outGain) return;

    // Create twin oscillators for bell-like thickness and high-order harmonics
    const osc1 = ctx.createOscillator();
    const osc2 = ctx.createOscillator();

    const synthGain = ctx.createGain();

    // Pure metallic crystal bell uses triangle and sine
    osc1.type = "sine";
    osc2.type = "triangle";

    osc1.frequency.setValueAtTime(freq, time);
    // Subtle detune or sweet harmony (perfect fifth or octave)
    osc2.frequency.setValueAtTime(freq * 2, time);

    // Dynamic amplitude envelope: fast strike, long decay and ring out
    synthGain.gain.setValueAtTime(0, time);
    // Exponential attack (5ms)
    synthGain.gain.linearRampToValueAtTime(0.22, time + 0.005);
    // Ring out decay (exponentially fades over 1.8 seconds)
    synthGain.gain.exponentialRampToValueAtTime(0.0001, time + 2.0);

    // Connect both nodes to synth master gain
    osc1.connect(synthGain);
    osc2.connect(synthGain);
    
    // Split synth output: clean to main, and also to spatial delay
    synthGain.connect(outGain);
    if (delayNodeRef.current) {
      synthGain.connect(delayNodeRef.current);
    }

    osc1.start(time);
    osc2.start(time);

    osc1.stop(time + 2.2);
    osc2.stop(time + 2.2);
  };

  // Scheduler tracks future notes to handle timer variance
  const scheduleMelody = () => {
    const ctx = audioCtxRef.current;
    if (!ctx) return;

    // Keep ahead of execution by 200ms
    while (nextNoteTimeRef.current < ctx.currentTime + 0.2) {
      const { freq } = MELODY[melodyIndexRef.current];
      playBellTone(freq, nextNoteTimeRef.current);

      // Advance note step
      nextNoteTimeRef.current += 0.45; // Tempo rhythm (450ms per beat)
      melodyIndexRef.current = (melodyIndexRef.current + 1) % MELODY.length;
    }

    schedulerTimerRef.current = window.setTimeout(scheduleMelody, 50);
  };

  // Handle Play/Pause
  const togglePlay = () => {
    initAudio();
    const ctx = audioCtxRef.current;
    if (!ctx) return;

    if (isPlaying) {
      // Pause
      if (schedulerTimerRef.current) {
        clearTimeout(schedulerTimerRef.current);
        schedulerTimerRef.current = null;
      }
      setIsPlaying(false);
    } else {
      // Play
      if (ctx.state === "suspended") {
        ctx.resume();
      }
      nextNoteTimeRef.current = ctx.currentTime + 0.05;
      setIsPlaying(true);
    }
  };

  // Track playback scheduling
  useEffect(() => {
    if (isPlaying) {
      scheduleMelody();
    } else {
      if (schedulerTimerRef.current) {
        clearTimeout(schedulerTimerRef.current);
        schedulerTimerRef.current = null;
      }
    }
    return () => {
      if (schedulerTimerRef.current) {
        clearTimeout(schedulerTimerRef.current);
      }
    };
  }, [isPlaying]);

  // Handle volume updates
  useEffect(() => {
    if (mainGainRef.current) {
      mainGainRef.current.gain.setValueAtTime(volume, audioCtxRef.current?.currentTime || 0);
    }
  }, [volume]);

  // Auto clean up
  useEffect(() => {
    return () => {
      if (audioCtxRef.current) {
        audioCtxRef.current.close();
      }
    };
  }, []);

  return (
    <div id="music_box_bar" className="fixed top-4 right-4 z-50 flex items-center gap-2 bg-pink-100/90 backdrop-blur-md px-3 py-1.5 rounded-full shadow-md border border-pink-200">
      {/* Playing equalizer tracks */}
      {isPlaying && (
        <div className="flex gap-1 items-end h-3 px-1 mr-1">
          {[...Array(4)].map((_, i) => (
            <motion.div
              key={i}
              className="w-0.75 bg-rose-500 rounded-t"
              animate={{ height: ["10%", "100%", "20%", "85%", "10%"] }}
              transition={{
                duration: 0.8 + i * 0.15,
                repeat: Infinity,
                ease: "easeInOut",
              }}
            />
          ))}
        </div>
      )}

      {/* Love Greeting indicator */}
      <div className="hidden sm:flex items-center gap-1.5 text-rose-500 text-xs font-medium mr-1 select-none">
        <HeartHandshake className="w-3.5 h-3.5 animate-pulse" />
        <span>Love Box Synth</span>
      </div>

      {/* volume adjuster */}
      <div 
        className="relative"
        onMouseEnter={() => setShowVolumeSlider(true)}
        onMouseLeave={() => setShowVolumeSlider(false)}
      >
        <button
          id="btn_toggle_volume"
          onClick={() => setVolume(volume > 0 ? 0 : 0.4)}
          className="p-1 hover:bg-pink-200/50 rounded-full text-pink-600 transition-colors"
          title="Adjust Sound"
        >
          {volume === 0 ? <VolumeX className="w-4 h-4" /> : <Volume2 className="w-4 h-4" />}
        </button>

        {showVolumeSlider && (
          <motion.div 
            initial={{ opacity: 0, scale: 0.85, y: -5 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            className="absolute top-8 right-0 bg-white border border-pink-100 p-2 rounded-lg shadow-lg z-50 w-24 flex flex-col gap-1 text-[10px]"
          >
            <span className="text-pink-600 font-medium text-center">Volume: {Math.round(volume * 100)}%</span>
            <input
              type="range"
              min="0"
              max="1"
              step="0.05"
              value={volume}
              onChange={(e) => setVolume(parseFloat(e.target.value))}
              className="w-full accent-pink-500 cursor-pointer h-1 rounded"
            />
          </motion.div>
        )}
      </div>

      {/* Main Play/Mute bell toggle */}
      <motion.button
        id="btn_toggle_music"
        onClick={togglePlay}
        className={`flex items-center justify-center p-2 rounded-full text-white cursor-pointer transition-all leading-none ${
          isPlaying ? "bg-rose-500 shadow-rose-200 animate-spin-slow" : "bg-pink-400"
        }`}
        whileTap={{ scale: 0.9 }}
        title={isPlaying ? "Mute Background Music" : "Play Birthday Lullaby Music Box"}
      >
        <Music className="w-4 h-4" />
      </motion.button>
    </div>
  );
}
