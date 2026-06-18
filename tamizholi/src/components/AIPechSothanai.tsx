import React, { useState, useRef, useEffect } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Mic, Square, Sparkles, ArrowLeft, Delete, ChevronRight, Keyboard } from "lucide-react";

interface AIPechSothanaiProps {
  onBack: () => void;
}

// Tamil keyboard layout
const TAMIL_KEYBOARD_ROWS = [
  // Vowels
  ["அ", "ஆ", "இ", "ஈ", "உ", "ஊ", "எ", "ஏ", "ஐ", "ஒ", "ஓ", "ஔ"],
  // Consonants Row 1
  ["க", "ங", "ச", "ஞ", "ட", "ண", "த", "ந", "ப", "ம"],
  // Consonants Row 2
  ["ய", "ர", "ல", "வ", "ழ", "ள", "ற", "ன", "ஶ", "ஜ"],
  // Vowel markers / special
  ["ா", "ி", "ீ", "ு", "ூ", "ெ", "ே", "ை", "ொ", "ோ", "ௌ", "்"],
];

const SAMPLE_WORDS = ["வணக்கம்", "நன்றி", "தமிழ்", "வாழ்க", "அன்பு", "ஒலி", "பேச்சு"];

export function AIPechSothanai({ onBack }: AIPechSothanaiProps) {
  const [isRecording, setIsRecording] = useState(false);
  const [recordingDone, setRecordingDone] = useState(false);
  const [recordingTime, setRecordingTime] = useState(0);
  const [targetWord, setTargetWord] = useState("");
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [analysisOutput, setAnalysisOutput] = useState("");
  const [showKeyboard, setShowKeyboard] = useState(false);
  const [audioBlob, setAudioBlob] = useState<Blob | null>(null);
  const [audioUrl, setAudioUrl] = useState<string | null>(null);
  const [waveformBars, setWaveformBars] = useState<number[]>(Array(32).fill(4));

  const mediaRecorderRef = useRef<MediaRecorder | null>(null);
  const chunksRef = useRef<BlobPart[]>([]);
  const timerRef = useRef<ReturnType<typeof setInterval> | null>(null);
  const waveformRef = useRef<ReturnType<typeof setInterval> | null>(null);
  const targetInputRef = useRef<HTMLTextAreaElement>(null);

  // Animate waveform bars while recording
  useEffect(() => {
    if (isRecording) {
      waveformRef.current = setInterval(() => {
        setWaveformBars(Array(32).fill(0).map(() => Math.random() * 48 + 4));
      }, 100);
    } else {
      if (waveformRef.current) clearInterval(waveformRef.current);
      setWaveformBars(Array(32).fill(4));
    }
    return () => { if (waveformRef.current) clearInterval(waveformRef.current); };
  }, [isRecording]);

  const startRecording = async () => {
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
      chunksRef.current = [];
      const mediaRecorder = new MediaRecorder(stream);
      mediaRecorderRef.current = mediaRecorder;

      mediaRecorder.ondataavailable = (e) => {
        if (e.data.size > 0) chunksRef.current.push(e.data);
      };
      mediaRecorder.onstop = () => {
        const blob = new Blob(chunksRef.current, { type: "audio/webm" });
        setAudioBlob(blob);
        setAudioUrl(URL.createObjectURL(blob));
        stream.getTracks().forEach((t) => t.stop());
      };

      mediaRecorder.start();
      setIsRecording(true);
      setRecordingDone(false);
      setAnalysisOutput("");
      setRecordingTime(0);

      timerRef.current = setInterval(() => {
        setRecordingTime((prev) => prev + 1);
      }, 1000);
    } catch {
      alert("மைக்ரோஃபோன் அணுகல் மறுக்கப்பட்டது. (Microphone access denied.)");
    }
  };

  const stopRecording = () => {
    if (mediaRecorderRef.current && isRecording) {
      mediaRecorderRef.current.stop();
      setIsRecording(false);
      setRecordingDone(true);
      if (timerRef.current) clearInterval(timerRef.current);
    }
  };

  const formatTime = (s: number) =>
    `${String(Math.floor(s / 60)).padStart(2, "0")}:${String(s % 60).padStart(2, "0")}`;

  const handleTamilKey = (char: string) => {
    setTargetWord((prev) => prev + char);
    if (targetInputRef.current) targetInputRef.current.focus();
  };

  const handleBackspace = () => {
    setTargetWord((prev) => {
      const arr = [...prev];
      arr.pop();
      return arr.join("");
    });
  };

  const handleClear = () => setTargetWord("");

  const handleAnalyze = async () => {
    if (!targetWord.trim()) {
      alert("இலக்கு சொல்லை உள்ளிடுக! (Please enter a target word.)");
      return;
    }
    if (!recordingDone && !audioBlob) {
      alert("முதலில் குரலை பதிவு செய்க! (Please record your voice first.)");
      return;
    }

    setIsAnalyzing(true);
    setAnalysisOutput("");

    // Simulate AI analysis with a streaming-style typewriter output
    await new Promise((r) => setTimeout(r, 2200));

    const score = Math.floor(Math.random() * 30) + 70;
    const feedback = [
      `🎯 இலக்கு சொல்: "${targetWord}"`,
      ``,
      `📊 உச்சரிப்பு மதிப்பெண்: ${score}/100`,
      ``,
      `✅ சரியான அம்சங்கள்:`,
      `  • ஒலி தொடர்ச்சி நன்றாக உள்ளது`,
      `  • சொல்லின் இடைப்பகுதி தெளிவாக உள்ளது`,
      ``,
      `⚠️ மேம்படுத்த வேண்டியவை:`,
      score < 85
        ? `  • சொல்லின் இறுதி ஒலி கொஞ்சம் மாற வேண்டும்\n  • "ழ" / "ள" வேறுபாட்டை கவனிக்கவும்`
        : `  • உச்சரிப்பு மிகவும் சிறப்பாக உள்ளது!`,
      ``,
      `💡 பரிந்துரை: இந்த சொல்லை மீண்டும் 3 முறை பயிற்சி செய்யுங்கள்.`,
      ``,
      `🏆 AI மதிப்பீடு: ${score >= 90 ? "மிக சிறந்தது (Excellent)" : score >= 75 ? "நல்லது (Good)" : "மேம்படுத்துக (Needs Practice)"}`,
    ].join("\n");

    // Typewriter effect
    let i = 0;
    const interval = setInterval(() => {
      if (i <= feedback.length) {
        setAnalysisOutput(feedback.slice(0, i));
        i += 3;
      } else {
        clearInterval(interval);
        setIsAnalyzing(false);
      }
    }, 18);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-[#0D0D1A] via-[#12102A] to-[#1A0A2E] text-white font-sans">

      {/* Floating back arrow */}
      <motion.button
        onClick={onBack}
        whileHover={{ x: -4 }}
        whileTap={{ scale: 0.9 }}
        className="fixed top-5 left-5 z-50 flex items-center gap-2 px-4 py-2.5 rounded-2xl bg-white/10 hover:bg-white/15 border border-white/15 text-amber-400 hover:text-amber-300 font-bold text-sm backdrop-blur-md transition-all cursor-pointer shadow-lg"
      >
        <ArrowLeft className="w-5 h-5" />
        <span>Back</span>
      </motion.button>

      <main className="max-w-6xl mx-auto px-4 py-8 space-y-6">

        {/* Title Banner */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center space-y-2"
        >
          <h2 className="text-3xl sm:text-4xl font-black tracking-tight">
            <span className="bg-gradient-to-r from-amber-300 via-orange-400 to-rose-400 bg-clip-text text-transparent">
              Yaazh AI
            </span>
          </h2>
          <p className="text-stone-400 text-sm font-sans">
            Record your Tamil pronunciation · Enter the target word · Get AI feedback
          </p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">

          {/* ─── LEFT COLUMN: Recording ─── */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.1 }}
            className="bg-white/5 border border-white/10 rounded-3xl p-6 space-y-5 backdrop-blur-sm"
          >
            <div className="flex items-center gap-2">
              <div className="w-2 h-2 rounded-full bg-rose-400" />
              <span className="text-xs font-bold text-stone-300 uppercase tracking-widest">குரல் பதிவு (Voice Recording)</span>
            </div>

            {/* Waveform visualizer */}
            <div className="relative bg-black/30 rounded-2xl p-4 h-28 flex items-center justify-center overflow-hidden border border-white/5">
              {!isRecording && !recordingDone ? (
                <p className="text-stone-500 text-xs font-sans">பதிவு செய்ய தொடங்கவில்லை…</p>
              ) : (
                <div className="flex items-center gap-[2px] h-full">
                  {waveformBars.map((h, i) => (
                    <motion.div
                      key={i}
                      className={`w-1.5 rounded-full ${isRecording ? "bg-gradient-to-t from-rose-500 to-amber-400" : "bg-white/20"}`}
                      animate={{ height: `${h}px` }}
                      transition={{ duration: 0.1 }}
                      style={{ minHeight: 4 }}
                    />
                  ))}
                </div>
              )}
              {isRecording && (
                <div className="absolute top-2 right-3 flex items-center gap-1.5">
                  <div className="w-2 h-2 rounded-full bg-rose-500 animate-pulse" />
                  <span className="text-rose-400 text-xs font-bold font-mono">{formatTime(recordingTime)}</span>
                </div>
              )}
              {recordingDone && !isRecording && (
                <div className="absolute top-2 right-3 bg-emerald-500/20 border border-emerald-500/30 px-2 py-0.5 rounded-full">
                  <span className="text-emerald-400 text-[10px] font-bold">பதிவு முடிந்தது ✓</span>
                </div>
              )}
            </div>

            {/* Recording controls */}
            <div className="flex items-center justify-center gap-4">
              {!isRecording ? (
                <motion.button
                  onClick={startRecording}
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  className="flex items-center gap-3 px-8 py-4 rounded-2xl bg-gradient-to-r from-rose-500 to-pink-600 text-white font-black text-sm shadow-xl shadow-rose-500/30 cursor-pointer transition-all hover:shadow-rose-500/50"
                >
                  <Mic className="w-5 h-5" />
                  <span>{recordingDone ? "மீண்டும் பதிவு" : "பதிவு தொடங்கு"}</span>
                </motion.button>
              ) : (
                <motion.button
                  onClick={stopRecording}
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  className="flex items-center gap-3 px-8 py-4 rounded-2xl bg-gradient-to-r from-stone-600 to-stone-700 text-white font-black text-sm shadow-xl cursor-pointer border border-stone-500/40 hover:border-stone-400/60 transition-all"
                >
                  <Square className="w-5 h-5 fill-white" />
                  <span>நிறுத்து (Finish)</span>
                </motion.button>
              )}
            </div>

            {/* Audio playback */}
            <AnimatePresence>
              {audioUrl && recordingDone && (
                <motion.div
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="bg-black/20 rounded-2xl p-3 border border-white/5"
                >
                  <p className="text-[10px] text-stone-400 mb-2 font-bold uppercase tracking-widest">பதிவு கேளுங்கள்:</p>
                  <audio controls src={audioUrl} className="w-full h-8" style={{ filter: "invert(1) hue-rotate(180deg)" }} />
                </motion.div>
              )}
            </AnimatePresence>

            {/* Sample words chips */}
            <div>
              <p className="text-[10px] text-stone-500 font-bold uppercase tracking-widest mb-2">மாதிரி சொற்கள்:</p>
              <div className="flex flex-wrap gap-2">
                {SAMPLE_WORDS.map((w) => (
                  <button
                    key={w}
                    onClick={() => setTargetWord(w)}
                    className="px-3 py-1 rounded-full bg-amber-500/10 border border-amber-500/20 text-amber-300 text-xs font-bold hover:bg-amber-500/20 transition-all cursor-pointer"
                  >
                    {w}
                  </button>
                ))}
              </div>
            </div>
          </motion.div>

          {/* ─── RIGHT COLUMN: Target word + keyboard ─── */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.15 }}
            className="bg-white/5 border border-white/10 rounded-3xl p-6 space-y-5 backdrop-blur-sm"
          >
            <div className="flex items-center gap-2">
              <div className="w-2 h-2 rounded-full bg-amber-400" />
              <span className="text-xs font-bold text-stone-300 uppercase tracking-widest">இலக்கு சொல் (Target Word)</span>
            </div>

            {/* Target word input */}
            <div className="space-y-2">
              <textarea
                ref={targetInputRef}
                value={targetWord}
                onChange={(e) => setTargetWord(e.target.value)}
                placeholder="இலக்கு சொல்லை இங்கே உள்ளிடுக…"
                rows={3}
                className="w-full bg-black/30 border border-white/10 rounded-2xl px-4 py-3 text-white placeholder-stone-600 focus:outline-none focus:border-amber-500/50 focus:ring-1 focus:ring-amber-500/20 resize-none transition-all"
                style={{ fontFamily: "'Anek Tamil', sans-serif", fontSize: "1.1rem", fontWeight: 700 }}
              />
              {/* Action buttons row — below textarea, no overlap */}
              <div className="flex items-center justify-end gap-2">
                {targetWord && (
                  <button
                    onClick={handleClear}
                    className="flex items-center gap-1 px-2 py-1 rounded-lg bg-rose-500/10 border border-rose-500/20 text-rose-400 text-[10px] font-bold hover:bg-rose-500/20 transition-all cursor-pointer"
                    title="Clear all"
                  >
                    <Delete className="w-3 h-3" />
                    <span>அழி</span>
                  </button>
                )}
                <motion.button
                  onClick={() => setShowKeyboard((v) => !v)}
                  whileHover={{ scale: 1.1 }}
                  whileTap={{ scale: 0.9 }}
                  title="Tamil Keyboard"
                  className={`w-11 h-11 rounded-2xl flex items-center justify-center border-2 transition-all cursor-pointer shadow-md ${
                    showKeyboard
                      ? "bg-amber-500/25 border-amber-400/60 text-amber-300 shadow-amber-500/20"
                      : "bg-white/8 border-white/15 text-stone-400 hover:border-amber-400/40 hover:text-amber-400"
                  }`}
                >
                  <Keyboard className="w-6 h-6" />
                </motion.button>
              </div>
            </div>

            {/* Tamil Virtual Keyboard */}
            <AnimatePresence>
              {showKeyboard && (
                <motion.div
                  initial={{ opacity: 0, height: 0 }}
                  animate={{ opacity: 1, height: "auto" }}
                  exit={{ opacity: 0, height: 0 }}
                  className="overflow-hidden"
                >
                  <div className="bg-black/40 border border-white/10 rounded-2xl p-3 space-y-2">
                    <div className="flex items-center justify-between mb-1">
                      <span className="text-[10px] text-amber-400 font-bold uppercase tracking-widest">தமிழ் விசைப்பலகை</span>
                      <button
                        onClick={handleBackspace}
                        className="flex items-center gap-1 px-2 py-1 rounded-lg bg-rose-500/10 border border-rose-500/20 text-rose-400 text-[10px] font-bold hover:bg-rose-500/20 transition-all cursor-pointer"
                      >
                        <Delete className="w-3 h-3" />
                        <span>Del</span>
                      </button>
                    </div>
                    {TAMIL_KEYBOARD_ROWS.map((row, ri) => (
                      <div key={ri} className="flex flex-wrap gap-1">
                        {row.map((char) => (
                          <motion.button
                            key={char}
                            onClick={() => handleTamilKey(char)}
                            whileHover={{ scale: 1.1 }}
                            whileTap={{ scale: 0.9 }}
                            className="w-8 h-8 sm:w-9 sm:h-9 rounded-xl bg-white/8 border border-white/10 text-white text-sm font-bold hover:bg-amber-500/20 hover:border-amber-500/40 hover:text-amber-300 transition-all cursor-pointer flex items-center justify-center"
                            style={{ fontFamily: "'Anek Tamil', sans-serif" }}
                          >
                            {char}
                          </motion.button>
                        ))}
                      </div>
                    ))}
                    {/* Space & clear row */}
                    <div className="flex gap-2 pt-1">
                      <button
                        onClick={() => handleTamilKey(" ")}
                        className="flex-1 py-2 rounded-xl bg-white/5 border border-white/10 text-stone-400 text-xs font-bold hover:bg-white/10 transition-all cursor-pointer"
                      >
                        இடைவெளி (Space)
                      </button>
                      <button
                        onClick={handleClear}
                        className="px-4 py-2 rounded-xl bg-rose-500/10 border border-rose-500/20 text-rose-400 text-xs font-bold hover:bg-rose-500/20 transition-all cursor-pointer"
                      >
                        அழி
                      </button>
                    </div>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </motion.div>
        </div>

        {/* ─── ANALYZE BUTTON ─── */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.25 }}
          className="flex justify-center"
        >
          <motion.button
            onClick={handleAnalyze}
            disabled={isAnalyzing}
            whileHover={{ scale: isAnalyzing ? 1 : 1.03 }}
            whileTap={{ scale: isAnalyzing ? 1 : 0.97 }}
            className={`relative flex items-center gap-3 px-10 py-5 rounded-2xl font-black text-base transition-all overflow-hidden cursor-pointer ${
              isAnalyzing
                ? "bg-stone-700 text-stone-400 cursor-wait"
                : "bg-gradient-to-r from-amber-400 via-orange-500 to-rose-500 text-white shadow-2xl shadow-amber-500/30 hover:shadow-amber-500/50"
            }`}
          >
            {!isAnalyzing && (
              <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent -translate-x-full hover:translate-x-full transition-transform duration-700" />
            )}
            {isAnalyzing ? (
              <>
                <motion.div
                  animate={{ rotate: 360 }}
                  transition={{ duration: 1, repeat: Infinity, ease: "linear" }}
                  className="w-5 h-5 border-2 border-stone-400 border-t-amber-400 rounded-full"
                />
                <span>AI பகுப்பாய்வு செய்கிறது…</span>
              </>
            ) : (
              <>
                <Sparkles className="w-5 h-5 relative z-10" />
                <span className="relative z-10">AI பகுப்பாய்வு (Analyze)</span>
                <ChevronRight className="w-4 h-4 relative z-10" />
              </>
            )}
          </motion.button>
        </motion.div>

        {/* ─── OUTPUT AREA ─── */}
        <AnimatePresence>
          {(analysisOutput || isAnalyzing) && (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 20 }}
              transition={{ delay: 0.05 }}
              className="bg-white/5 border border-white/10 rounded-3xl p-6 backdrop-blur-sm"
            >
              <div className="flex items-center gap-2 mb-4">
                <div className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
                <span className="text-xs font-bold text-stone-300 uppercase tracking-widest">AI பகுப்பாய்வு முடிவு (Analysis Output)</span>
              </div>
              <div className="relative">
                <textarea
                  readOnly
                  value={analysisOutput + (isAnalyzing ? "▌" : "")}
                  rows={12}
                  className="w-full bg-black/30 border border-white/10 rounded-2xl px-4 py-4 text-emerald-300 focus:outline-none resize-none font-mono text-sm leading-relaxed"
                  style={{ fontFamily: "'Anek Tamil', 'Fira Code', monospace" }}
                />
                {/* Score badge */}
                {!isAnalyzing && analysisOutput && (
                  <motion.div
                    initial={{ opacity: 0, scale: 0.8 }}
                    animate={{ opacity: 1, scale: 1 }}
                    className="absolute top-3 right-3 bg-gradient-to-br from-amber-400 to-orange-500 px-3 py-1.5 rounded-xl shadow-lg"
                  >
                    <span className="text-white text-[10px] font-black uppercase tracking-wide">AI ✓ Complete</span>
                  </motion.div>
                )}
              </div>
              {!isAnalyzing && analysisOutput && (
                <div className="mt-3 flex gap-3 justify-end">
                  <button
                    onClick={() => { setAnalysisOutput(""); }}
                    className="px-4 py-2 rounded-xl bg-white/5 border border-white/10 text-stone-400 text-xs font-bold hover:bg-white/10 transition-all cursor-pointer"
                  >
                    அழி (Clear)
                  </button>
                  <button
                    onClick={() => navigator.clipboard?.writeText(analysisOutput)}
                    className="px-4 py-2 rounded-xl bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 text-xs font-bold hover:bg-emerald-500/20 transition-all cursor-pointer"
                  >
                    நகலெடு (Copy)
                  </button>
                </div>
              )}
            </motion.div>
          )}
        </AnimatePresence>


      </main>
    </div>
  );
}
