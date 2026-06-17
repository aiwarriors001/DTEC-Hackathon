/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Volume2, Sparkles, X, Info, VolumeX, BookOpen, Heart, HelpCircle, GraduationCap, ChevronRight } from "lucide-react";

interface VoiceItem {
  id: string;
  letter: string;
  family: string;
  familyNameTa: string;
  ipa: string;
  description: string;
  instructions: string;
  exampleWord: string;
  exampleMeaning: string;
  // Visual Theme mapping
  bg: string;
  border: string;
  accent: string;
  glow: string;
  textMuted: string;
  textBright: string;
  waveColor: string;
}

const VOICE_CARDS: VoiceItem[] = [
  // லகரம் (L-sounds) - Blues, Teals, and Fuchsia
  {
    id: "la-kundu",
    letter: "ல",
    family: "லகரம் (ஒற்றல் லகரம்)",
    familyNameTa: "லகர ஒலிக்குடும்பம்",
    ipa: "l (Alveolar Lateral)",
    description: "குண்டு 'ல'. நாக்கு பல்லின் அடிப்பகுதியைத் தொட வேண்டும்.",
    instructions: "நாக்கின் ஓரங்கள் தடித்து, மேல் பற்களின் ஈற்று அடிப்பகுதியைத் தட்டுவதால் பிறக்கிறது. இதனைச் சாதாரண 'ஒற்றல் ல' என்பர்.",
    exampleWord: "பலகை",
    exampleMeaning: "Plank / Wooden Board",
    bg: "from-[#0b1742] via-[#102683] to-[#080d26]",
    border: "border-blue-500/40 hover:border-blue-300",
    accent: "bg-blue-600",
    glow: "hover:shadow-[0_20px_40px_-5px_rgba(10,38,131,0.5)]",
    textMuted: "text-blue-300/70",
    textBright: "text-blue-200",
    waveColor: "bg-blue-400"
  },
  {
    id: "la-podhu",
    letter: "ள",
    family: "ளகரம் (வருடல் ளகரம்)",
    familyNameTa: "லகர ஒலிக்குடும்பம்",
    ipa: "ɭ (Retroflex Lateral)",
    description: "பொது 'ள'. நாக்கின் நுனி அன்னத்தை வருட வேண்டும்.",
    instructions: "நாக்கின் ஓரங்கள் தடித்து, மேல்வாயின் நடுப்பகுதியை நோக்கி மடக்கி வருடிக் கொடுப்பதால் பிறக்கிறது.",
    exampleWord: "பள்ளி",
    exampleMeaning: "Temple of Education / School",
    bg: "from-[#0a2e47] via-[#0f4c75] to-[#04131e]",
    border: "border-cyan-500/40 hover:border-cyan-300",
    accent: "bg-cyan-600",
    glow: "hover:shadow-[0_20px_40px_-5px_rgba(15,76,117,0.5)]",
    textMuted: "text-cyan-300/70",
    textBright: "text-cyan-200",
    waveColor: "bg-cyan-400"
  },
  {
    id: "la-special",
    letter: "ழ",
    family: "ழகரம் (சிறப்பு ழகரம்)",
    familyNameTa: "லகர ஒலிக்குடும்பம்",
    ipa: "ɻ (Retroflex Approximant)",
    description: "சிறப்பு 'ழ'. தமிழுக்கே உரிய நாக்கு மடக்கல் உன்னத ஒலி.",
    instructions: "நாக்கின் நுனி மேல்வாய் அண்ணத்தை நோக்கி வளைந்து, அதனோடு உராயாமல் அடியைச் சுழற்றிப் பிறக்கிறது. இதுவே தமிழின் மகுட ஒலி.",
    exampleWord: "தமிழ்",
    exampleMeaning: "Sweet and Classical Tamil Language",
    bg: "from-[#310b32] via-[#4a154b] to-[#1a041c]",
    border: "border-fuchsia-500/40 hover:border-fuchsia-300",
    accent: "bg-fuchsia-600",
    glow: "hover:shadow-[0_20px_40px_-5px_rgba(74,21,75,0.5)]",
    textMuted: "text-fuchsia-300/70",
    textBright: "text-fuchsia-200",
    waveColor: "bg-fuchsia-400"
  },
  // நகரம் (N-sounds) - Emeralds, Teals, and Cerulean
  {
    id: "na-dhandha",
    letter: "ந",
    family: "நகரம் (தந்நகரம்)",
    familyNameTa: "நகர ஒலிக்குடும்பம்",
    ipa: "n̪ (Dental Nasal)",
    description: "மெல்லிய 'ந'. மேல் பல்லின் அடியில் நாக்கு தொட வேண்டும்.",
    instructions: "நாக்கின் நுனி மேல்வாய் பல்லின் அடிப்பகுதியைத் தொட்டுப் பொருந்துவதனால் பிறக்கிறது. பெரும்பாலும் சொல்லின் முதலில் தோன்றும்.",
    exampleWord: "நண்டு",
    exampleMeaning: "Crab (Ten-legged Aquatic)",
    bg: "from-[#05301e] via-[#0c5e3d] to-[#02140c]",
    border: "border-emerald-500/40 hover:border-emerald-300",
    accent: "bg-emerald-600",
    glow: "hover:shadow-[0_20px_40px_-5px_rgba(12,94,61,0.5)]",
    textMuted: "text-emerald-300/70",
    textBright: "text-emerald-200",
    waveColor: "bg-emerald-400"
  },
  {
    id: "na-danna",
    letter: "ண",
    family: "ணகரம் (டண்ணகரம்)",
    familyNameTa: "நகர ஒலிக்குடும்பம்",
    ipa: "ɳ (Retroflex Nasal)",
    description: "மூன்றுசுழி 'ண'. நாக்கை மடித்து நடு அண்ணத்தை ஒட்ட வேண்டும்.",
    instructions: "நாக்கின் நுனி மேல்வாய் அண்ணத்தின் நடுப்பகுதியை நன்றாகப் பொருந்தி அழுத்த ஒலிப்பதாகும். இதனை டண்ணகரம் என்பர்.",
    exampleWord: "பணம்",
    exampleMeaning: "Money / Standard Currency Value",
    bg: "from-[#0a4d40] via-[#128f77] to-[#03231d]",
    border: "border-teal-500/40 hover:border-teal-300",
    accent: "bg-teal-600",
    glow: "hover:shadow-[0_20px_40px_-5px_rgba(18,143,119,0.5)]",
    textMuted: "text-teal-300/70",
    textBright: "text-teal-200",
    waveColor: "bg-teal-400"
  },
  {
    id: "na-ranna",
    letter: "ன",
    family: "னகரம் (றன்னகரம்)",
    familyNameTa: "நகர ஒலிக்குடும்பம்",
    ipa: "n (Alveolar Nasal)",
    description: "இரண்டுசுழி 'ன'. அண்ணத்தின் முன்னில் நாக்கு பொருந்த வேண்டும்.",
    instructions: "நாக்கின் நுனி மேல்வாய் அண்ணத்தின் முற்பகுதியைத் தொட்டுப் பொருந்தி எழும்பும் மென்னொலி. இதனை றன்னகரம் என்பர்.",
    exampleWord: "அன்பு",
    exampleMeaning: "Love / Infinite Compassion",
    bg: "from-[#004775] via-[#0174be] to-[#00223b]",
    border: "border-sky-500/40 hover:border-sky-300",
    accent: "bg-sky-600",
    glow: "hover:shadow-[0_20px_40px_-5px_rgba(1,116,190,0.5)]",
    textMuted: "text-sky-200/70",
    textBright: "text-sky-100",
    waveColor: "bg-sky-400"
  },
  // ரகரம் (R-sounds) - Orange/Amber and Crimson Reds
  {
    id: "ra-idayinam",
    letter: "ர",
    family: "ரகரம் (இடையின ரகரம்)",
    familyNameTa: "ரகர ஒலிக்குடும்பம்",
    ipa: "ɾ (Alveolar Tap)",
    description: "சின்ன 'ர'. அண்ணத்தின் முன்பகுதியை வருடும் மென் ஒலி.",
    instructions: "நாக்கின் நுனி மேல்வாய் அன்னத்தின் முதல் பகுதியைத் தொட்டு உரசி வருடிப் பிறக்கிறது. இது மெல்லின இடையின ஒலிப்பு.",
    exampleWord: "மரம்",
    exampleMeaning: "Tree / Nature's Green Guardian",
    bg: "from-[#663100] via-[#d36b00] to-[#331800]",
    border: "border-orange-500/40 hover:border-orange-300",
    accent: "bg-orange-600",
    glow: "hover:shadow-[0_20px_40px_-5px_rgba(211,107,0,0.5)]",
    textMuted: "text-orange-200/70",
    textBright: "text-orange-200",
    waveColor: "bg-orange-400"
  },
  {
    id: "ra-vallinam",
    letter: "ற",
    family: "றகரம் (வல்லின றகரம்)",
    familyNameTa: "ரகர ஒலிக்குடும்பம்",
    ipa: "r (Alveolar Trill)",
    description: "பெரிய 'ற'. நாக்கு அண்ணத்தை வன்மையாகத் தட்ட வேண்டும்.",
    instructions: "நாக்கின் நுனி மேல்வாய் அன்னத்தை மீண்டும் மீண்டும் வன்மையாகத் தட்டி உராய்ந்து பிறக்கும் கடினமான வல்லின ஒலிப்பு.",
    exampleWord: "பாறை",
    exampleMeaning: "Rock / Ancient Stone Block",
    bg: "from-[#520505] via-[#9a0f0f] to-[#240101]",
    border: "border-red-500/40 hover:border-red-300",
    accent: "bg-red-600",
    glow: "hover:shadow-[0_20px_40px_-5px_rgba(154,15,15,0.5)]",
    textMuted: "text-red-200/70",
    textBright: "text-red-200",
    waveColor: "bg-red-400"
  },
  // தகரம்/டகரம் (T/D-sounds) - Royal Purples and Rose corals
  {
    id: "ta-dhandha",
    letter: "த",
    family: "தகரம்",
    familyNameTa: "தகர/டகர ஒலிக்குடும்பம்",
    ipa: "t̪ (Dental Plosive)",
    description: "வல்லின 'த'. நாக்கு பல் அடிப்பகுதியை அழுத்த வேண்டும்.",
    instructions: "நாக்கின் நுனி மேல்வாய் பல்லின் அடிப்பகுதியை வன்மையாகப் பொருத்தித் தடுப்பதால் பிறக்கும் வல்லின ஒலி.",
    exampleWord: "தண்ணீர்",
    exampleMeaning: "Water / Life Giving Elixir",
    bg: "from-[#3c0b63] via-[#61159b] to-[#1c0230]",
    border: "border-purple-500/40 hover:border-purple-300",
    accent: "bg-purple-600",
    glow: "hover:shadow-[0_20px_40px_-5px_rgba(97,21,155,0.5)]",
    textMuted: "text-purple-300/70",
    textBright: "text-purple-200",
    waveColor: "bg-purple-400"
  },
  {
    id: "ta-retroflex",
    letter: "ட",
    family: "டகரம்",
    familyNameTa: "தகர/டகர ஒலிக்குடும்பம்",
    ipa: "ʈ (Retroflex Plosive)",
    description: "வல்லின 'ட'. அண்ணத்தின் உச்சியில் தட்டி எழும் ஒலி.",
    instructions: "நாக்கின் நுனி மேல்வாய் அண்ணத்தின் உச்சிப்பகுதியை நன்றாக வன்மையாகத் தட்டிப் பிறக்கும் வல்லின ஒலி.",
    exampleWord: "படம்",
    exampleMeaning: "Picture / Image Structure",
    bg: "from-[#661622] via-[#ca3e52] to-[#33050b]",
    border: "border-rose-500/40 hover:border-rose-300",
    accent: "bg-rose-600",
    glow: "hover:shadow-[0_20px_40px_-5px_rgba(202,62,82,0.5)]",
    textMuted: "text-rose-200/70",
    textBright: "text-rose-200",
    waveColor: "bg-rose-400"
  }
];

export function AIPronunciationEvaluator() {
  const [selectedFilter, setSelectedFilter] = useState<string>("லகர ஒலிக்குடும்பம்");
  const [playingId, setPlayingId] = useState<string | null>(null);
  const [activeDetailLetter, setActiveDetailLetter] = useState<VoiceItem | null>(null);
  const [voices, setVoices] = useState<SpeechSynthesisVoice[]>([]);

  // Load and cache available voices for pronunciation
  useEffect(() => {
    if (typeof window !== "undefined" && window.speechSynthesis) {
      const updateVoices = () => {
        setVoices(window.speechSynthesis.getVoices());
      };
      updateVoices();
      window.speechSynthesis.onvoiceschanged = updateVoices;
    }
  }, []);

  // Play natural speech synthesis audio
  const playTamilAudio = (id: string, letter: string, e?: React.MouseEvent) => {
    if (e) {
      e.stopPropagation(); // Avoid triggering details modal if play button is tapped directly
    }

    if (!window.speechSynthesis) {
      return;
    }

    window.speechSynthesis.cancel();
    setPlayingId(id);

    // Speak letter slow and clear for dynamic analysis
    const utterance = new SpeechSynthesisUtterance(letter);
    utterance.lang = "ta-IN";
    utterance.rate = 0.55; // Slower rate to capture correct pronunciation phonetics
    utterance.pitch = 1.0;

    const tamilVoice = voices.find(v => v.lang === "ta-IN" || v.lang.startsWith("ta"));
    if (tamilVoice) {
      utterance.voice = tamilVoice;
    }

    utterance.onend = () => {
      setPlayingId(null);
    };

    utterance.onerror = () => {
      setPlayingId(null);
    };

    window.speechSynthesis.speak(utterance);
  };

  const CARD_FILTERS = [
    "லகர ஒலிக்குடும்பம்",
    "நகர ஒலிக்குடும்பம்",
    "ரகர ஒலிக்குடும்பம்",
    "தகர/டகர ஒலிக்குடும்பம்"
  ];

  const filteredCards = VOICE_CARDS.filter(card => card.familyNameTa === selectedFilter);


  return (
    <div className="w-full max-w-7xl mx-auto py-4">
      {/* Informative Header */}
      <div className="text-center max-w-2xl mx-auto mb-10">
        <span className="inline-flex items-center gap-1.5 text-xs font-bold text-amber-900 bg-amber-100 px-3 py-1 rounded-full mb-3 shadow-sm font-sans uppercase">
          <Sparkles className="w-3.5 h-3.5 text-amber-700 animate-pulse" />
          <span>தமிழ் ஒலிப்புப் பயிற்சிச் சாலை</span>
        </span>
        <h2 className="text-3xl font-black text-stone-900 tracking-tight font-sans">
          செம்மொழி ஒலியியல் ஊடாட்டம்
        </h2>
        <p className="text-sm text-stone-600 mt-2 leading-relaxed">
          தமிழில் ஒத்த ஒலியமைப்பில் அடிக்கடி தவறிழைக்கப்படும் <strong className="text-brand-dark">ல-ள-ழ</strong>, <strong className="text-brand-dark">ந-ண-ன</strong>, <strong className="text-brand-dark">ர-ற</strong> மற்றும் <strong className="text-brand-dark">த-ட</strong> போன்ற எழுத்துகளின் துல்லியமான பிறப்பு மற்றும் உச்சரிப்பு முறைகளை ஒலியோட்டத்துடன் கற்கலாம்.
        </p>
      </div>

      {/* Filter Category Tabs */}
      <div className="flex flex-wrap justify-center gap-2 mb-10">
        {CARD_FILTERS.map((filter) => (
          <button
            key={filter}
            onClick={() => setSelectedFilter(filter)}
            className={`px-4 py-2.5 rounded-full text-xs font-bold transition-all duration-300 focus:outline-none cursor-pointer ${
              selectedFilter === filter
                ? "bg-[#1A1A1A] text-brand-gold shadow-md ring-2 ring-amber-300 scale-105"
                : "bg-white hover:bg-[#FFFDF8] text-stone-800 border border-stone-200/60 shadow-sm"
            }`}
          >
            {filter}
          </button>
        ))}
      </div>

      {/* Learn the Sounds Button — redirects to external learning platform */}
      <div className="flex justify-center mb-10">
        <motion.a
          href="/learn"
          target="_blank"
          rel="noopener noreferrer"
          whileHover={{ scale: 1.04, y: -2 }}
          whileTap={{ scale: 0.97 }}
          className="group relative flex items-center gap-3 px-8 py-4 rounded-2xl bg-gradient-to-r from-amber-500 via-orange-500 to-rose-500 text-white font-black text-sm shadow-xl shadow-amber-500/25 hover:shadow-amber-500/40 transition-all duration-300 overflow-hidden cursor-pointer no-underline"
        >
          {/* Shimmer overlay */}
          <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-700" />
          <div className="relative flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-white/20 backdrop-blur-sm flex items-center justify-center">
              <GraduationCap className="w-5 h-5 text-white" />
            </div>
            <div className="text-left">
              <span className="block text-base font-black tracking-tight leading-tight">ஒலிகளைக் கற்க</span>
              <span className="block text-[10px] font-medium text-white/70 tracking-wide">Learn the Sounds</span>
            </div>
            <ChevronRight className="w-5 h-5 text-white/60 group-hover:text-white group-hover:translate-x-1 transition-all" />
          </div>
        </motion.a>
      </div>

      {/* Grid of Dynamic Voice Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-3 gap-6">
        {filteredCards.map((card, idx) => {
          const isPlaying = playingId === card.id;

          return (
            <motion.div
              key={card.id}
              onClick={() => setActiveDetailLetter(card)}
              initial={{ opacity: 0, y: 25 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-40px" }}
              transition={{ duration: 0.4, delay: idx * 0.05 }}
              whileHover={{ y: -6, scale: 1.025, transition: { duration: 0.2 } }}
              className="group cursor-pointer perspective-1000"
            >
              <div
                className={`relative rounded-3xl p-6 h-full transition-all duration-300 flex flex-col justify-between border bg-gradient-to-br ${card.bg} ${card.border} ${card.glow} overflow-hidden`}
                style={{
                  boxShadow: isPlaying 
                    ? "0 20px 35px -5px rgba(251, 191, 36, 0.25)" 
                    : "0 8px 30px 0 rgba(0,0,0,0.15)"
                }}
              >
                {/* Floating Category badge */}
                <span className={`self-center ${card.textMuted} text-[9px] font-bold tracking-widest uppercase mb-1`}>
                  {card.family}
                </span>

                {/* Centered big letter typography with soundwave visualizer overlay */}
                <div className="flex flex-col items-center justify-center text-center mt-3 relative mb-4">
                  {/* Outer circle layout glow */}
                  <div className={`w-28 h-28 rounded-full flex items-center justify-center transition-all duration-300 px-4 select-none relative ${
                    isPlaying 
                      ? "bg-white/15 scale-110 ring-4 ring-amber-300" 
                      : "bg-white/5 group-hover:bg-white/10"
                  }`}>
                    {/* Animated Ripple background rings during audio play */}
                    {isPlaying && (
                      <>
                        <motion.div
                          className="absolute inset-0 rounded-full bg-white/10"
                          animate={{ scale: [1, 1.4, 1], opacity: [0.8, 0, 0.8] }}
                          transition={{ duration: 1.5, repeat: Infinity, ease: "easeInOut" }}
                        />
                        <motion.div
                          className="absolute inset-0 rounded-full bg-white/5"
                          animate={{ scale: [1, 1.8, 1], opacity: [0.5, 0, 0.5] }}
                          transition={{ duration: 1.8, repeat: Infinity, ease: "easeInOut", delay: 0.3 }}
                        />
                      </>
                    )}

                    <h3 className="text-6xl font-black text-white tracking-tight drop-shadow-md">
                      {card.letter}
                    </h3>
                  </div>

                  {/* Centered Voice Equalizer / Spectral Visualizer - Active while hearing ONLY */}
                  <div className="h-6 flex items-end justify-center gap-1 mt-4 transition-all duration-300">
                    {isPlaying ? (
                      Array.from({ length: 7 }).map((_, bIdx) => (
                        <motion.div
                          key={bIdx}
                          className={`w-1 rounded-full ${card.waveColor}`}
                          animate={{
                            height: [
                              `${Math.floor(Math.random() * 15) + 6}px`,
                              `${Math.floor(Math.random() * 24) + 12}px`,
                              `${Math.floor(Math.random() * 15) + 6}px`
                            ]
                          }}
                          transition={{
                            duration: 0.5 + Math.random() * 0.4,
                            repeat: Infinity,
                            ease: "easeInOut"
                          }}
                          style={{
                            height: "6px"
                          }}
                        />
                      ))
                    ) : (
                      <span className={`${card.textMuted} text-[10px] font-mono tracking-wider italic`}>
                        {card.ipa}
                      </span>
                    )}
                  </div>
                </div>

                {/* Concise pronunciation snippet description */}
                <div className="text-center px-4 mb-4">
                  <p className="text-white text-xs leading-relaxed font-medium">
                    {card.description}
                  </p>
                </div>

                {/* Example sentence contextualizer */}
                <div className="border-t border-white/10 pt-3 flex flex-col items-center justify-center">
                  <span className={`${card.textMuted} text-[9px] font-bold uppercase tracking-widest`}>
                    உதாரணச் சொல்
                  </span>
                  <div className="flex items-baseline gap-1.5 mt-0.5">
                    <span className="text-white font-bold text-sm tracking-wide">
                      {card.exampleWord}
                    </span>
                    <span className={`${card.textBright} text-xs font-mono opacity-80`}>
                      ({card.exampleMeaning})
                    </span>
                  </div>
                </div>

                {/* Interactive Action Buttons */}
                <div className="mt-5 flex items-center justify-between gap-2 border-t border-white/10 pt-3 relative z-10 w-full">
                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                      setActiveDetailLetter(card);
                    }}
                    className="flex items-center gap-1 px-3 py-1.5 rounded-xl bg-white/10 hover:bg-white/20 text-white text-[10px] font-bold transition-all duration-300"
                  >
                    <Info className="w-3.5 h-3.5 text-amber-300" />
                    <span>விளக்கம்</span>
                  </button>

                  <button
                    onClick={(e) => playTamilAudio(card.id, card.letter, e)}
                    className={`flex items-center gap-1.5 px-3 py-1.5 rounded-xl font-black text-[10px] transition-all duration-300 ${
                      isPlaying 
                        ? "bg-amber-400 text-stone-950 animate-pulse" 
                        : "bg-white text-[#1a1a1a] hover:bg-amber-100"
                    }`}
                  >
                    <Volume2 className={`w-3.5 h-3.5 ${isPlaying ? "animate-bounce" : ""}`} />
                    <span>{isPlaying ? "ஒலிக்கிறது" : "கேள் (Listen)"}</span>
                  </button>
                </div>
              </div>
            </motion.div>
          );
        })}
      </div>

      {/* Dynamic Overlay side modal detailing anatomical pronunciation rules */}
      <AnimatePresence>
        {activeDetailLetter && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-stone-950/50 backdrop-blur-md">
            {/* Background click dismiss */}
            <div className="absolute inset-0" onClick={() => setActiveDetailLetter(null)} />

            <motion.div
              initial={{ scale: 0.94, opacity: 0, y: 15 }}
              animate={{ scale: 1, opacity: 1, y: 0 }}
              exit={{ scale: 0.94, opacity: 0, y: 20 }}
              transition={{ type: "spring", stiffness: 240, damping: 25 }}
              className="bg-[#FFFDF8] w-full max-w-xl rounded-3xl overflow-hidden border border-stone-200 shadow-2xl relative z-10 p-6 md:p-8"
            >
              {/* Header inside popup */}
              <div className="flex items-center justify-between border-b border-stone-100 pb-4">
                <div className="flex items-center gap-3">
                  <div className="w-12 h-12 bg-amber-100 rounded-2xl flex items-center justify-center text-amber-800">
                    <span className="text-2xl font-black">{activeDetailLetter.letter}</span>
                  </div>
                  <div>
                    <h4 className="text-xl font-black text-brand-dark leading-none">
                      {activeDetailLetter.family}
                    </h4>
                    <span className="text-[10px] font-bold text-stone-500 tracking-wider font-sans uppercase mt-1 block">
                      {activeDetailLetter.ipa}
                    </span>
                  </div>
                </div>

                <button
                  onClick={() => setActiveDetailLetter(null)}
                  className="w-8 h-8 rounded-full bg-stone-100 hover:bg-stone-200 flex items-center justify-center text-stone-500 focus:outline-none transition-colors cursor-pointer"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              {/* Anatomical & speech-posture description */}
              <div className="my-6 p-6 rounded-2xl bg-gradient-to-tr from-[#F8F1E4] to-[#FFFDF8] border border-[#ECD9BD] relative overflow-hidden shadow-inner">
                {/* Visual symbol representating letters */}
                <div className="absolute top-2 right-2 opacity-[0.03] text-9xl font-extrabold select-none pointer-events-none text-stone-800 font-sans">
                  {activeDetailLetter.letter}
                </div>

                <span className="inline-flex items-center gap-1 text-[10px] font-bold text-amber-800 uppercase tracking-widest mb-3 font-sans leading-none">
                  <BookOpen className="w-3.5 h-3.5" />
                  <span>உச்சரிக்கும் முறை (Physiological Posture)</span>
                </span>
                
                <p className="text-stone-800 font-sans text-sm md:text-base font-medium leading-relaxed">
                  {activeDetailLetter.instructions}
                </p>
              </div>

              {/* Example detail blocks */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 my-4">
                <div className="bg-white p-4 rounded-xl border border-stone-100 shadow-sm">
                  <span className="text-[9px] font-bold text-stone-400 uppercase tracking-widest block font-sans">
                    உதாரணச் சொல்
                  </span>
                  <span className="text-lg font-black text-stone-800 block mt-1">
                    {activeDetailLetter.exampleWord}
                  </span>
                </div>
                <div className="bg-white p-4 rounded-xl border border-stone-100 shadow-sm">
                  <span className="text-[9px] font-bold text-stone-400 uppercase tracking-widest block font-sans">
                    பொருள் (Meaning)
                  </span>
                  <span className="text-stone-700 text-xs font-bold font-mono block mt-1.5 leading-relaxed">
                    {activeDetailLetter.exampleMeaning}
                  </span>
                </div>
              </div>

              {/* Popup action buttons */}
              <div className="mt-8 pt-4 border-t border-stone-100 flex items-center justify-between">
                <button
                  onClick={() => playTamilAudio(activeDetailLetter.id, activeDetailLetter.letter)}
                  className={`flex items-center gap-2 px-5 py-2.5 rounded-xl font-bold text-xs transition-all ${
                    playingId === activeDetailLetter.id
                      ? "bg-amber-400 text-stone-900 animate-pulse"
                      : "bg-[#1A1A1A] hover:bg-stone-800 text-[#FFFDF8]"
                  }`}
                >
                  <Volume2 className="w-4 h-4" />
                  <span>
                    {playingId === activeDetailLetter.id ? "ஒலிக்கிறது" : "உச்சரிப்பதைக் கேள்"}
                  </span>
                </button>

                <button
                  onClick={() => setActiveDetailLetter(null)}
                  className="px-5 py-2.5 rounded-xl bg-stone-100 hover:bg-stone-200 text-stone-700 text-xs font-bold transition-all active:scale-95 cursor-pointer"
                >
                  மூடுக
                </button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
}
