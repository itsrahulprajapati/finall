/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "motion/react";
import {
  Heart,
  ChevronRight,
  RotateCcw,
  Sparkles,
  Download,
  Mail,
  HeartCrack,
  Smile,
  Instagram,
  Gift
} from "lucide-react";
import { PageId } from "./types";
import { BackgroundMusic } from "./components/BackgroundMusic";
import { FloatingHearts } from "./components/FloatingHearts";
import {
  RosePuppy,
  AngryPuppy,
  HappyPuppy,
  BirthdayPuppy,
  HugCharacters
} from "./components/DogIllustrations";
import { PolaroidGallery } from "./components/PolaroidGallery";
import { ConfettiShower, BalloonShower } from "./components/AisParticles";

export default function App() {
  const [isLoading, setIsLoading] = useState(true);
  const [currentPage, setCurrentPage] = useState<PageId>(1);
  const [prevPage, setPrevPage] = useState<PageId>(1);
  
  // Interactive animation states
  const [confettiActive, setConfettiActive] = useState(false);
  const [balloonsActive, setBalloonsActive] = useState(false);
  
  // Envelope page interactive states
  const [isEnvelopeOpened, setIsEnvelopeOpened] = useState(false);
  
  // Gift page interactive states
  const [isGiftOpened, setIsGiftOpened] = useState(false);

  // Romantic typewriter lettering logic for Page 6
  const [typedTextLine1, setTypedTextLine1] = useState("");
  const [typedTextLine2, setTypedTextLine2] = useState("");
  const [typedTextLine3, setTypedTextLine3] = useState("");
  const [typedTextLine4, setTypedTextLine4] = useState("");
  const [typewriterComplete, setTypewriterComplete] = useState(false);

  // Playful No button drift/shrink parameters on Page 1
  const [noBtnScale, setNoBtnScale] = useState(1);
  const [noClicksCount, setNoClicksCount] = useState(0);
  const [noAlertMessage, setNoAlertMessage] = useState<string | null>(null);

  // Fake Loading Simulator
  useEffect(() => {
    const timer = setTimeout(() => {
      setIsLoading(false);
    }, 2800);
    return () => clearTimeout(timer);
  }, []);

  // Monitor Page movements to reset/start typewriter and active elements
  useEffect(() => {
    if (currentPage === 6) {
      // Begin romantic letter typewriter
      setTypedTextLine1("");
      setTypedTextLine2("");
      setTypedTextLine3("");
      setTypedTextLine4("");
      setTypewriterComplete(false);

      const line1 = "You are the reason for my smile. ✨";
      const line2 = "Thank you for being in my life. 🥰";
      const line3 = "I promise to stay beside you, support you, and love you forever.";
      const line4 = "Happy Birthday, my love ❤️";

      let currentText = "";
      let charIdx = 0;
      
      const interval = setInterval(() => {
        if (charIdx < line1.length) {
          currentText += line1[charIdx];
          setTypedTextLine1(currentText);
          charIdx++;
        } else if (charIdx < line1.length + line2.length) {
          if (charIdx === line1.length) currentText = "";
          currentText += line2[charIdx - line1.length];
          setTypedTextLine2(currentText);
          charIdx++;
        } else if (charIdx < line1.length + line2.length + line3.length) {
          if (charIdx === line1.length + line2.length) currentText = "";
          currentText += line3[charIdx - (line1.length + line2.length)];
          setTypedTextLine3(currentText);
          charIdx++;
        } else if (charIdx < line1.length + line2.length + line3.length + line4.length) {
          if (charIdx === line1.length + line2.length + line3.length) currentText = "";
          currentText += line4[charIdx - (line1.length + line2.length + line3.length)];
          setTypedTextLine4(currentText);
          charIdx++;
        } else {
          clearInterval(interval);
          setTypewriterComplete(true);
        }
      }, 45);

      return () => clearInterval(interval);
    }

    // Trigger persistent balloon/confetti controls when on page 4
    if (currentPage === 4) {
      setBalloonsActive(true);
      setConfettiActive(true);
      // Turn off after a while to save resources
      const timer = setTimeout(() => {
        setBalloonsActive(false);
        setConfettiActive(false);
      }, 9000);
      return () => clearTimeout(timer);
    } else {
      setBalloonsActive(false);
    }
  }, [currentPage]);

  // Handle Page Routing
  const navigateTo = (page: PageId) => {
    setPrevPage(currentPage);
    setCurrentPage(page);
  };

  // Replay complete flow
  const handleReplay = () => {
    setIsEnvelopeOpened(false);
    setIsGiftOpened(false);
    setNoClicksCount(0);
    setNoBtnScale(1);
    setNoAlertMessage(null);
    setTypedTextLine1("");
    setTypedTextLine2("");
    setTypedTextLine3("");
    setTypedTextLine4("");
    navigateTo(1);
    setConfettiActive(true);
    setTimeout(() => setConfettiActive(false), 2000);
  };

  // Download memories text file
  const handleDownloadMemories = () => {
    const savedPhotosStr = localStorage.getItem("birthday_surprises_photos");
    let customPicsReport = "";
    if (savedPhotosStr) {
      try {
        const loadedPics = JSON.parse(savedPhotosStr);
        customPicsReport = loadedPics
          .map((p: any, idx: number) => `Polaroid #${idx + 1}:\n- Caption: ${p.caption}\n- Date: ${p.date || 'Romantic Day'}`)
          .join("\n\n");
      } catch (e) {
        customPicsReport = "No custom pictures uploaded.";
      }
    } else {
      customPicsReport = "Default aesthetic picture album selected.";
    }

    const textContent = `💖 MY GIRLFRIEND'S SWEET BIRTHDAY DIARY 💖
      
Generated on: ${new Date().toLocaleDateString()}
Theme: Romantic Interactive Birthday Surprise

---------------- RECORDED LOVE LETTERS -----------------
"You are the reason for my smile.
Thank you for being in my life.
I promise to stay beside you,
support you, and love you forever."
Happy Birthday, my love ❤️

------------------- POLAROID CAPTIONS -------------------
${customPicsReport || "Default cute pictures logged."}

------------------- VIRTUAL CHIBI COUPONS ----------------
🥰 1. One Unlimited Snuggly Bear Hug (Expires: Never)
🌻 2. Cozy Coffee Date & Handholding Walk
🎁 3. Special Handmade Romantic Dinner of Choice

Thank you for being my favourite notification and the love of my life! Happy Birthday!
`;

    const blob = new Blob([textContent], { type: "text/plain" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = "My_Sweetheart_Birthday_Book.txt";
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
  };

  // Playful hover/click response for the "No" button on page 1
  const handleNoClick = () => {
    if (noClicksCount < 3) {
      const idx = noClicksCount;
      const msg = ["Are you absolutely sure? 🥺", "Think twice, baby! 😔", "My heart is breaking... 🥺💔"][idx] || "No is not an option!";
      setNoClicksCount((c) => c + 1);
      setNoBtnScale((s) => s * 0.7); // Shrink the "No" button mischievously!
      setNoAlertMessage(msg);
      // Auto-clear message after 3.5s
      setTimeout(() => {
        setNoAlertMessage((current) => current === msg ? null : current);
      }, 3500);
    } else {
      // Still goes to page 2 funny response as requested!
      navigateTo(2);
    }
  };

  // Envelope opening transition trigger (Page 5)
  const handleOpenEnvelope = () => {
    setIsEnvelopeOpened(true);
    setConfettiActive(true);
    setTimeout(() => {
      setConfettiActive(false);
      navigateTo(6);
    }, 1800); // Wait for letter fly-out animation
  };

  // Gift opening trigger (Page 8)
  const handleOpenGift = () => {
    setIsGiftOpened(true);
    setConfettiActive(true);
    setTimeout(() => {
      setConfettiActive(false);
      navigateTo(9);
    }, 2000); // 2-second epic heart-burst scene, then transition to hugging chibi ending!
  };

  return (
    <div className="relative min-h-screen flex flex-col justify-between overflow-x-hidden font-sans">
      {/* Background decoration elements */}
      <FloatingHearts />
      
      {/* Interactive Floating particles components */}
      <ConfettiShower active={confettiActive} durationMs={4500} />
      <BalloonShower active={balloonsActive} />

      {/* Music and sound systems */}
      {!isLoading && <BackgroundMusic />}

      {/* Main App Container */}
      <AnimatePresence mode="wait">
        {isLoading ? (
          /* Loading Screen */
          <motion.div
            key="loading-screen"
            id="loading_screen"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0, scale: 0.95 }}
            transition={{ duration: 0.6 }}
            className="flex-1 flex flex-col items-center justify-center p-6 bg-radial from-pink-50 to-rose-200/40 text-center min-h-screen"
          >
            <motion.div
              animate={{
                scale: [1, 1.15, 1],
                rotate: [0, 5, -5, 0],
              }}
              transition={{
                duration: 1.5,
                repeat: Infinity,
                ease: "easeInOut",
              }}
              className="text-6xl mb-6 cursor-pointer"
            >
              💖
            </motion.div>
            
            <h1 className="font-serif text-3xl md:text-4xl text-rose-600 font-bold tracking-tight mb-3">
              A special surprise is loading for you ❤️
            </h1>
            <p className="text-sm text-pink-500 font-medium tracking-wide animate-pulse">
              Plucking fresh roses & tuning sweet bells...
            </p>

            {/* Pulsing Loading line indicators */}
            <div className="w-56 h-1.5 bg-pink-100 rounded-full overflow-hidden mt-6 border border-pink-200">
              <motion.div
                initial={{ left: "-100%" }}
                animate={{ left: "100%" }}
                transition={{ duration: 2.2, repeat: Infinity, ease: "easeInOut" }}
                className="relative h-full w-1/2 bg-gradient-to-r from-pink-400 to-rose-500 rounded-full"
              />
            </div>
          </motion.div>
        ) : (
          /* Interactive Pages Switcher */
          <main key="main-app" className="flex-1 w-full max-w-2xl mx-auto flex flex-col justify-center px-4 py-16 z-20">
            <AnimatePresence mode="wait">
              <motion.div
                key={currentPage}
                initial={{
                  opacity: 0,
                  x: currentPage > prevPage ? 60 : -60,
                  scale: 0.98,
                }}
                animate={{
                  opacity: 1,
                  x: 0,
                  scale: 1,
                }}
                exit={{
                  opacity: 0,
                  x: currentPage > prevPage ? -60 : 60,
                  scale: 0.98,
                }}
                transition={{ duration: 0.45, ease: "easeOut" }}
                className="w-full bg-cream-50/98 bg-white/95 backdrop-blur-md rounded-3xl p-6 md:p-8 shadow-xl border-4 border-pink-200 text-center relative overflow-hidden"
              >
                {/* Decorative border frame inside card */}
                <div className="absolute inset-1.5 rounded-[20px] border border-dashed border-pink-300 pointer-events-none opacity-60" />

                {/* Sparkling icon decoration on active top edges */}
                <div className="absolute top-4 left-4 text-pink-400/40 select-none">✨</div>
                <div className="absolute top-4 right-4 text-pink-400/40 select-none">✨</div>

                {/* PAGE OVERLAYS & VIEWS */}
                {currentPage === 1 && (
                  /* Page 1 – Welcome Proposal */
                  <div id="page_1_welcome" className="flex flex-col items-center">
                    <div className="mb-4">
                      <RosePuppy />
                    </div>
                    <span className="text-[11px] font-bold tracking-widest text-pink-500 mb-1 uppercase bg-pink-100/50 px-2.5 py-0.5 rounded-full">
                      Hey Sweetheart!
                    </span>
                    <h2 className="font-sans text-3xl font-extrabold text-pink-900 tracking-tight leading-snug">
                      HEY!! <br />
                      I made something for you.
                    </h2>
                    <p className="text-base text-pink-700/90 font-medium mt-2 mb-6">
                      Do you want to see? 👉👈
                    </p>

                    <div className="flex flex-wrap items-center justify-center gap-4 w-full max-w-sm mt-3">
                      <motion.button
                        id="btn_welcome_yes"
                        onClick={() => {
                          setConfettiActive(true);
                          setTimeout(() => setConfettiActive(false), 2000);
                          navigateTo(3);
                        }}
                        whileHover={{ scale: 1.1 }}
                        whileTap={{ scale: 0.95 }}
                        className="flex-1 min-w-[130px] py-3.5 px-6 rounded-full bg-gradient-to-r from-rose-500 to-pink-500 text-white font-bold text-lg shadow-md hover:shadow-lg hover:shadow-rose-100 transition-all cursor-pointer flex items-center justify-center gap-1.5"
                      >
                        Yes ❤️
                      </motion.button>
                      <motion.button
                        id="btn_welcome_no"
                        onClick={handleNoClick}
                        style={{ scale: noBtnScale }}
                        whileHover={{ scale: noClicksCount < 3 ? 0.95 : 1 }}
                        className="flex-1 min-w-[130px] py-3.5 px-6 rounded-full bg-pink-100 hover:bg-pink-200 text-pink-700 font-bold text-base border border-pink-200 transition-all cursor-pointer flex items-center justify-center gap-1.5"
                      >
                        No 😢
                      </motion.button>
                    </div>

                    {/* Interactive Playful Bubble Prompts */}
                    <AnimatePresence>
                      {noAlertMessage && (
                        <motion.div
                          id="no_alert_balloon"
                          initial={{ opacity: 0, y: 15, scale: 0.9 }}
                          animate={{ opacity: 1, y: 0, scale: 1 }}
                          exit={{ opacity: 0, scale: 0.9, y: 5 }}
                          className="mt-6 px-4 py-2 bg-pink-100 border border-pink-200 text-pink-700 rounded-2xl text-xs font-semibold shadow-sm flex items-center gap-1.5 animate-bounce select-none"
                        >
                          <span>💬</span> {noAlertMessage}
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>
                )}

                {currentPage === 2 && (
                  /* Page 2 – Funny Response */
                  <div id="page_2_angry" className="flex flex-col items-center">
                    <div className="mb-4">
                      <AngryPuppy />
                    </div>
                    <span className="text-xs font-bold tracking-widest text-rose-500 mb-1 uppercase bg-rose-100/50 px-2.5 py-0.5 rounded-full">
                      Pouting Mode Active
                    </span>
                    <h2 className="font-sans text-4xl font-black text-rose-600 tracking-tight leading-tight my-2">
                      HOW DARE YOU 😤
                    </h2>
                    <p className="text-sm text-pink-700 font-medium mb-6 max-w-xs leading-relaxed">
                      You clicked No? Oh, now you've done it! The puppy is extremely upset with your choices!
                    </p>

                    <motion.button
                      id="btn_angry_back"
                      onClick={() => navigateTo(1)}
                      whileHover={{ scale: 1.05 }}
                      whileTap={{ scale: 0.95 }}
                      className="py-3 px-8 rounded-full bg-pink-600 hover:bg-pink-700 text-white font-bold text-sm shadow-md transition-all cursor-pointer flex items-center gap-2"
                    >
                      <RotateCcw className="w-4 h-4" /> Go Back
                    </motion.button>
                  </div>
                )}

                {currentPage === 3 && (
                  /* Page 3 – Appreciation Page */
                  <div id="page_3_appreciation" className="flex flex-col items-center">
                    <div className="mb-4">
                      <HappyPuppy />
                    </div>
                    <span className="text-xs font-bold tracking-widest text-green-600 mb-1 bg-green-100/60 px-3 py-1 rounded-full uppercase">
                      Yay! Correct answer
                    </span>
                    <h2 className="font-sans text-3xl font-extrabold text-pink-900 tracking-tight leading-tight mt-1 mb-2">
                      That's a good girl!! 🌻
                    </h2>
                    <p className="text-sm text-pink-700 font-medium max-w-xs mb-6">
                      For being so wonderful, here is a burst of magic! Tap below to reveal your first surprise card!
                    </p>

                    <motion.button
                      id="btn_appreciation_click"
                      onClick={() => {
                        setConfettiActive(true);
                        setTimeout(() => {
                          setConfettiActive(false);
                          navigateTo(4);
                        }, 1200);
                      }}
                      whileHover={{ scale: 1.1, rotate: [0, -1, 1, 0] }}
                      whileTap={{ scale: 0.95 }}
                      className="py-3.5 px-10 rounded-full bg-gradient-to-r from-pink-500 to-rose-500 text-white font-bold text-lg shadow-lg hover:shadow-xl hover:shadow-pink-100 transition-all cursor-pointer flex items-center gap-2 group"
                    >
                      Click <Sparkles className="w-5 h-5 group-hover:animate-ping" />
                    </motion.button>
                  </div>
                )}

                {currentPage === 4 && (
                  /* Page 4 – Birthday Wish */
                  <div id="page_4_birthday" className="flex flex-col items-center">
                    <div className="mb-3">
                      <BirthdayPuppy />
                    </div>
                    <span className="text-xs font-bold tracking-widest text-rose-500 mb-1 bg-rose-100/70 px-3 py-1 rounded-full uppercase">
                      My Special One
                    </span>
                    <h2 className="font-sans text-3xl md:text-4xl font-extrabold text-pink-950 tracking-tight leading-tight mt-1">
                      HAPPY BIRTHDAY BABY ❤️
                    </h2>
                    <div className="my-4 max-w-md bg-pink-50/50 p-4 rounded-2xl border border-pink-100">
                      <p className="text-base text-pink-900 font-serif leading-relaxed italic">
                        "You are my favorite notification."
                      </p>
                      <p className="text-base text-pink-900 font-serif leading-relaxed italic mt-1.5">
                        Stay cute, stay happy, stay mine.
                      </p>
                    </div>

                    <motion.button
                      id="btn_birthday_next"
                      onClick={() => navigateTo(5)}
                      whileHover={{ scale: 1.05, x: 3 }}
                      whileTap={{ scale: 0.95 }}
                      className="py-3 px-10 rounded-full bg-gradient-to-r from-rose-500 to-pink-500 text-white font-bold text-base shadow-md transition-all cursor-pointer flex items-center gap-1.5"
                    >
                      Next <ChevronRight className="w-5 h-5" />
                    </motion.button>
                  </div>
                )}

                {currentPage === 5 && (
                  /* Page 5 – Love Letter Envelope */
                  <div id="page_5_envelope" className="flex flex-col items-center py-4">
                    <span className="text-xs font-bold tracking-widest text-pink-500 bg-pink-100/50 px-3 py-1 rounded-full uppercase mb-4">
                      A Handwritten Note for You
                    </span>

                    {/* Interactive 3D Envelope */}
                    <div className="relative w-72 h-44 my-6 flex items-center justify-center">
                      <motion.div
                        id="interactive_envelope_box"
                        onClick={handleOpenEnvelope}
                        className="cursor-pointer group flex flex-col items-center"
                        whileHover={{ scale: 1.05 }}
                        whileTap={{ scale: 0.95 }}
                      >
                        {/* Flap & Envelope box */}
                        <div className="relative w-64 h-36 bg-rose-200 rounded-b-xl shadow-xl border border-rose-300 flex items-center justify-center overflow-visible">
                          {/* Top Flap triangles */}
                          <motion.div
                            className="absolute inset-x-0 top-0 border-t-[72px] border-t-rose-300 border-l-[128px] border-l-transparent border-r-[128px] border-r-transparent origin-top z-30"
                            animate={isEnvelopeOpened ? { rotateX: 180, y: -72 } : { rotateX: 0 }}
                            transition={{ duration: 0.8 }}
                          />

                          {/* Left folded paper detail */}
                          <div className="absolute left-0 bottom-0 top-0 w-1/2 border-l-[128px] border-r-[128px] border-l-rose-200 border-r-transparent border-t-[144px] border-t-transparent origin-bottom-left z-20 opacity-90" />

                          {/* Right folded paper detail */}
                          <div className="absolute right-0 bottom-0 top-0 w-1/2 border-r-[128px] border-l-[128px] border-r-rose-200 border-l-transparent border-t-[144px] border-t-transparent origin-bottom-right z-20 opacity-90" />

                          {/* Rising Letter (Inside peak) */}
                          <motion.div
                            className="absolute bottom-2 bg-yellow-50 rounded shadow-md p-3 w-[220px] h-[110px] border border-orange-100 z-10 flex flex-col justify-between"
                            animate={isEnvelopeOpened ? { y: -80, scale: 1.05 } : { y: 0 }}
                            transition={{ duration: 0.9, delay: 0.2 }}
                          >
                            <div className="h-1 bg-pink-200 w-1/2 rounded" />
                            <div className="h-1 bg-pink-200 w-full rounded" />
                            <div className="h-1 bg-pink-100 w-3/4 rounded" />
                            <span className="text-[10px] text-pink-600 block text-right font-serif font-bold italic mt-2">
                              Read me ❤️
                            </span>
                          </motion.div>

                          {/* Sealed Red Heart Sticker */}
                          <motion.div
                            className="absolute -top-3 z-40 bg-pink-500 p-2.5 rounded-full shadow-lg border-2 border-white group-hover:scale-110 transition-transform"
                            animate={isEnvelopeOpened ? { scale: 0, opacity: 0 } : { scale: 1 }}
                          >
                            <Mail className="w-5 h-5 text-white" />
                          </motion.div>
                        </div>
                      </motion.div>
                    </div>

                    <h3 className="font-serif text-2xl font-bold text-pink-900 mt-2 mb-1">
                      Tap here to open 💌
                    </h3>
                    <p className="text-xs text-pink-500 font-medium tracking-wide">
                      A cute wax seal holds a message written just for you...
                    </p>
                  </div>
                )}

                {currentPage === 6 && (
                  /* Page 6 – Romantic Letter */
                  <div id="page_6_letter" className="flex flex-col items-center">
                    <span className="text-xs font-bold tracking-widest text-pink-500 bg-pink-100/50 px-3 py-1 rounded-full uppercase mb-4">
                      My Letter for You
                    </span>

                    {/* Paper note visual with typewriter text */}
                    <div className="relative w-full max-w-md bg-yellow-50/70 p-6 rounded-2xl shadow-inner border border-yellow-100/80 min-h-[220px] flex flex-col justify-between text-left relative overflow-hidden">
                      {/* Vertical line rule of standard love pad */}
                      <div className="absolute left-6 inset-y-0 w-0.5 bg-pink-200/50" />
                      
                      {/* Floating hearts inside typewriter cards */}
                      <div className="absolute right-3 top-3 text-2xl text-rose-300 opacity-60 animate-bounce">
                        💕
                      </div>

                      <div className="pl-6 space-y-3 font-serif text-base text-pink-950 font-semibold tracking-wide leading-relaxed italic">
                        <p className="border-b border-pink-100/60 pb-1.5 min-h-[28px]">
                          {typedTextLine1}
                        </p>
                        <p className="border-b border-pink-100/60 pb-1.5 min-h-[28px]">
                          {typedTextLine2}
                        </p>
                        <p className="border-b border-pink-100/60 pb-1.5 min-h-[44px]">
                          {typedTextLine3}
                        </p>
                        <p className="pb-1.5 min-h-[28px] text-rose-600 font-bold text-lg">
                          {typedTextLine4}
                        </p>
                      </div>

                      <div className="text-right text-[11px] font-sans text-pink-400 font-bold uppercase tracking-widest mt-4">
                        🔐 Forever yours
                      </div>
                    </div>

                    {/* Animated continue button once complete */}
                    <motion.div 
                      className="mt-6 w-full flex justify-center"
                      initial={{ opacity: 0, y: 10 }}
                      animate={typewriterComplete ? { opacity: 1, y: 0 } : { opacity: 0 }}
                    >
                      <motion.button
                        id="btn_letter_next"
                        disabled={!typewriterComplete}
                        onClick={() => navigateTo(7)}
                        whileHover={{ scale: 1.05 }}
                        whileTap={{ scale: 0.95 }}
                        className="py-3 px-10 rounded-full bg-gradient-to-r from-rose-500 to-pink-500 text-white font-bold text-base shadow-md hover:shadow-lg transition-all cursor-pointer flex items-center gap-1.5"
                      >
                        Memory Box <ChevronRight className="w-5 h-5" />
                      </motion.button>
                    </motion.div>
                  </div>
                )}

                {currentPage === 7 && (
                  /* Page 7 – Memory Gallery */
                  <div id="page_7_gallery" className="flex flex-col items-center">
                    <span className="text-xs font-bold tracking-widest text-pink-500 bg-pink-100/50 px-2.5 py-0.5 rounded-full uppercase">
                      Memory Snaps
                    </span>
                    <h2 className="font-sans text-3xl font-extrabold text-pink-950 mt-1 mb-0.5">
                      Dear Subhadra, My Cutie Pie
                    </h2>
                    <p className="text-sm font-serif text-pink-700/90 italic mb-1">
                      "You don't know how much you mean to me."
                    </p>

                    {/* Cute responsive Upload & swinging Polaroid snapshots */}
                    <PolaroidGallery />

                    <div className="mt-6 w-full flex flex-col items-center gap-2">
                      <p className="text-[10px] text-pink-400 leading-normal max-w-sm">
                        💡 Hover or tap on any polaroid photo above to 🔎 Expand, 📸 Upload your custom couple photos, or 🗑️ Reset to defaults. Custom snaps save locally!
                      </p>
                      <motion.button
                        id="btn_gallery_next"
                        onClick={() => navigateTo(8)}
                        whileHover={{ scale: 1.05 }}
                        whileTap={{ scale: 0.95 }}
                        className="py-3 px-10 rounded-full bg-gradient-to-r from-rose-500 to-pink-500 text-white font-bold text-base shadow-md transition-all cursor-pointer flex items-center gap-1.5 mt-2"
                      >
                        Open Surprise Gift <ChevronRight className="w-5 h-5" />
                      </motion.button>
                    </div>
                  </div>
                )}

                {currentPage === 8 && (
                  /* Page 8 – Surprise Gift */
                  <div id="page_8_gift" className="flex flex-col items-center py-2">
                    <span className="text-xs font-bold tracking-widest text-rose-500 bg-rose-100/60 px-3 py-1 rounded-full uppercase mb-2">
                      Secret Package
                    </span>
                    <h2 className="font-sans text-3xl font-extrabold text-pink-950 tracking-tight mb-2">
                      Here's a surprise for you!!! 🎁
                    </h2>
                    <p className="text-sm text-pink-700 font-medium max-w-xs mb-6 text-center">
                      I wrapped something virtual and cozy for you. Go ahead and untie the knot to look inside!
                    </p>

                    {/* Highly Animated 3D Gift Box Vector */}
                    <div className="relative w-64 h-64 flex items-center justify-center my-1 select-none">
                      <motion.div
                        className="relative"
                        animate={isGiftOpened ? { scale: [1, 1.05, 0.9, 1.1, 0.9], rotate: [0, 5, -5, 10, -10, 0] } : {}}
                      >
                        {/* Flying box Lid */}
                        <motion.g
                          className="absolute bottom-28 left-0 right-0 z-30"
                          animate={isGiftOpened ? { y: -180, rotate: 45, opacity: 0, scale: 0.7 } : { y: 0 }}
                          transition={{ duration: 1.2, ease: "easeOut" }}
                        >
                          <svg viewBox="0 0 160 60" className="w-48 h-12 drop-shadow-md">
                            {/* Lid cover */}
                            <path d="M 5 15 L 155 15 L 155 45 L 148 45 L 148 50 C 148 50, 140 45, 130 45 C 120 45, 115 50, 105 50 L 5 50 Z" fill="#eb4899" />
                            {/* Lid ribbon tape */}
                            <rect x="70" y="15" width="20" height="35" fill="#facc15" />
                            {/* Ribbon crown loop bow */}
                            <path d="M 60 15 C 45 -10, 80 -10, 80 15 C 80 -10, 115 -10, 100 15" fill="none" stroke="#eab308" strokeWidth="6" strokeLinecap="round" />
                          </svg>
                        </motion.g>

                        {/* Box body */}
                        <svg viewBox="0 0 160 160" className="w-48 h-32 relative z-10 drop-shadow-lg">
                          <rect x="15" y="40" width="130" height="110" rx="4" fill="#fbcfe8" stroke="#f472b6" strokeWidth="1.5" />
                          <rect x="70" y="40" width="20" height="110" fill="#facc15" />
                          
                          {/* Inner glowing core details */}
                          {!isGiftOpened && (
                            <circle cx="80" cy="12" r="10" fill="#ffffff" opacity="0.3" className="animate-ping" />
                          )}
                        </svg>

                        {/* Floating hearts emerging once opened */}
                        {isGiftOpened && (
                          <div className="absolute inset-x-0 -top-8 flex justify-center pointer-events-none">
                            <motion.span
                              initial={{ scale: 0, y: 10 }}
                              animate={{ scale: [1, 2.5, 0], y: [-60, -180] }}
                              transition={{ duration: 1.5 }}
                              className="text-5xl text-rose-500 absolute"
                            >
                              💘
                            </motion.span>
                            <motion.span
                              initial={{ scale: 0, y: 10 }}
                              animate={{ scale: [1, 2.2, 0], y: [-45, -160] }}
                              transition={{ duration: 1.4, delay: 0.15 }}
                              className="text-4xl text-pink-500 absolute -left-8"
                            >
                              💖
                            </motion.span>
                            <motion.span
                              initial={{ scale: 0, y: 10 }}
                              animate={{ scale: [1, 2.2, 0], y: [-45, -160] }}
                              transition={{ duration: 1.4, delay: 0.25 }}
                              className="text-4xl text-rose-400 absolute -right-8"
                            >
                              💗
                            </motion.span>
                          </div>
                        )}
                      </motion.div>
                    </div>

                    <motion.button
                      id="btn_gift_open"
                      disabled={isGiftOpened}
                      onClick={handleOpenGift}
                      whileHover={{ scale: 1.1 }}
                      whileTap={{ scale: 0.95 }}
                      className={`py-4 px-10 rounded-full font-bold text-lg shadow-lg cursor-pointer transition-all flex items-center justify-center gap-2 ${
                        isGiftOpened
                          ? "bg-gray-200 text-gray-500 border border-gray-300 shadow-none"
                          : "bg-gradient-to-r from-yellow-400 via-rose-500 to-pink-500 text-white hover:shadow-rose-100"
                      }`}
                    >
                      {isGiftOpened ? "Opened! 🎉" : "Tap Here 🎁"}
                    </motion.button>
                  </div>
                )}

                {currentPage === 9 && (
                  /* Page 9 – Final Love Message */
                  <div id="page_9_final" className="flex flex-col items-center">
                    <div className="mb-2">
                      <HugCharacters />
                    </div>
                    <span className="text-xs font-bold tracking-widest text-pink-500 mb-1 bg-pink-100/50 px-3 py-1 rounded-full uppercase">
                      Sent with love
                    </span>
                    <h2 className="font-sans text-3xl font-extrabold text-pink-900 tracking-tight leading-snug">
                      Here is virtual hug for you 🤗
                    </h2>
                    <h3 className="font-serif text-2xl font-bold text-rose-600 my-1">
                      Happy Birthday My Love ❤️
                    </h3>
                    <p className="text-sm text-pink-700 font-medium max-w-sm mb-6 leading-relaxed">
                      Thank you for being part of my life. You make every ordinary day feel like a sweet fairy tale!
                    </p>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 w-full max-w-sm">
                      <motion.button
                        id="btn_final_replay"
                        onClick={handleReplay}
                        whileHover={{ scale: 1.05 }}
                        whileTap={{ scale: 0.95 }}
                        className="py-3 px-5 rounded-full bg-pink-100 hover:bg-pink-200 text-pink-700 font-bold text-sm cursor-pointer flex items-center justify-center gap-2 border border-pink-200 transition-colors"
                      >
                        <RotateCcw className="w-4.5 h-4.5" /> Replay Website
                      </motion.button>
                      <motion.button
                        id="btn_final_download"
                        onClick={handleDownloadMemories}
                        whileHover={{ scale: 1.05 }}
                        whileTap={{ scale: 0.95 }}
                        className="py-3 px-5 rounded-full bg-gradient-to-r from-rose-500 to-pink-500 text-white font-bold text-sm cursor-pointer flex items-center justify-center gap-2 shadow-md hover:shadow-lg transition-all"
                      >
                        <Download className="w-4.5 h-4.5" /> Download Memories
                      </motion.button>
                    </div>

                    {/* Cute tiny footer with watermark */}
                    <div className="mt-8 text-[10px] text-pink-400/80 tracking-widest uppercase font-medium select-none flex items-center gap-1">
                      <span>Made with</span>
                      <Heart className="w-3 h-3 text-rose-500 fill-rose-500 animate-pulse" />
                      <span>specifically for you</span>
                    </div>
                  </div>
                )}
              </motion.div>
            </AnimatePresence>

            {/* Steps Progress Indicator (1/9, 2/9, etc.) displayed as sweet hearts */}
            <div className="mt-6 flex flex-col items-center gap-2 select-none">
              <div className="flex justify-center items-center gap-1">
                {Array.from({ length: 9 }).map((_, index) => {
                  const stepNum = index + 1;
                  const isActive = stepNum === currentPage;
                  const isPassed = stepNum < currentPage;
                  return (
                    <motion.button
                      key={stepNum}
                      id={`btn_progress_dot_${stepNum}`}
                      onClick={() => navigateTo(stepNum as PageId)}
                      className={`inline-flex items-center justify-center rounded-full transition-all leading-none ${
                        isActive
                          ? "w-8 h-8 bg-rose-500 text-white font-bold text-xs shadow-md shadow-rose-100"
                          : isPassed
                            ? "w-6 h-6 bg-pink-200 text-rose-600 text-[10px]"
                            : "w-6 h-6 bg-pink-100/60 text-pink-400 text-[10px]"
                      }`}
                      whileHover={{ scale: 1.15 }}
                      title={`Go to page ${stepNum}`}
                    >
                      {isActive ? <Heart className="w-3.5 h-3.5 fill-white" /> : stepNum}
                    </motion.button>
                  );
                })}
              </div>
              <span className="text-[10px] uppercase font-bold tracking-widest text-pink-400">
                Card Room {currentPage} / 9
              </span>
            </div>
          </main>
        )}
      </AnimatePresence>
    </div>
  );
}
