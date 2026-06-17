import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronLeft, CheckCircle2, XCircle, ArrowRight, Mic } from 'lucide-react';
import confetti from 'canvas-confetti';
import { transcribeWithWebSpeech, speakTamilWord, isSpeechSupported } from '../services/speechService';
import { evaluatePronunciation } from '../services/scoringEngine';
import { playClickSynth, playSuccessSynth, playFailureSynth } from '../services/audioService';

/* ─── Constants ──────────────────────────────────────────────────── */
const LETTERS = ['A', 'B', 'C', 'D'];

const WORLD_BOSS_WORDS = {
  1: 'அணில்',
  2: 'மழை',
  3: 'பள்ளி',
  4: 'தமிழ்',
  5: 'வெற்றி',
};

/* ─── Phase 1: Quiz System ───────────────────────────────────────── */
function QuizPhase({ questions, worldName, onComplete, onCancel }) {
  const [idx, setIdx]           = useState(0);
  const [selected, setSelected] = useState(null);
  const [score, setScore]       = useState(0);
  const [streak, setStreak]     = useState(0);
  const [feedback, setFeedback] = useState(false);

  const q        = questions[idx];
  const progress = ((idx + 1) / questions.length) * 100;
  const correct  = selected !== null && selected === q.correct;

  const pick = (i) => {
    if (selected !== null) return;
    setSelected(i);
    setFeedback(true);
    if (i === q.correct) {
      setScore(s => s + 1);
      setStreak(s => s + 1);
      confetti({
        particleCount: 120,
        spread: 70,
        origin: { y: 0.65 },
        colors: ['#a855f7', '#FBBF24', '#10B981', '#38BDF8', '#f472b6'],
      });
    } else {
      setStreak(0);
    }
  };

  const next = () => {
    const newScore = score + (correct ? 1 : 0);
    if (idx + 1 < questions.length) {
      setIdx(i => i + 1);
      setSelected(null);
      setFeedback(false);
    } else {
      onComplete(newScore, Math.round((newScore / questions.length) * 100));
    }
  };

  const optionBg = (i) => {
    if (selected === null) return 'rgba(255,255,255,0.04)';
    if (i === q.correct) return 'rgba(16,185,129,0.18)';
    if (i === selected)  return 'rgba(239,68,68,0.18)';
    return 'rgba(255,255,255,0.02)';
  };
  const optionBorder = (i) => {
    if (selected === null) return '2px solid rgba(255,255,255,0.08)';
    if (i === q.correct) return '2px solid #10B981';
    if (i === selected)  return '2px solid #EF4444';
    return '2px solid rgba(255,255,255,0.04)';
  };
  const optionGlow = (i) => {
    if (selected === null) return 'none';
    if (i === q.correct) return '0 0 22px rgba(16,185,129,0.3)';
    if (i === selected)  return '0 0 22px rgba(239,68,68,0.25)';
    return 'none';
  };
  const optionColor = (i) => {
    if (selected === null) return '#F1F5F9';
    if (i === q.correct) return '#6EE7B7';
    if (i === selected)  return '#FCA5A5';
    return 'rgba(255,255,255,0.25)';
  };

  return (
    <div style={{
      minHeight: '100vh',
      background: 'radial-gradient(ellipse at 50% 0%, #1e2d52, #020617)',
      display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center',
      padding: '24px 16px', position: 'relative', overflow: 'hidden',
    }}>
      {/* Ambient top glow */}
      <div style={{ position: 'absolute', top: '-20%', left: '50%', transform: 'translateX(-50%)',
        width: 700, height: 400, pointerEvents: 'none',
        background: 'radial-gradient(ellipse, rgba(168,85,247,0.15), transparent 70%)', filter: 'blur(40px)' }} />

      <div style={{ width: '100%', maxWidth: 860, position: 'relative', zIndex: 1 }}>
        {/* Header */}
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 28 }}>
          <button onClick={onCancel} style={{
            display: 'flex', alignItems: 'center', gap: 8,
            background: 'rgba(255,255,255,0.05)', border: '1px solid rgba(255,255,255,0.1)',
            color: 'rgba(255,255,255,0.65)', padding: '10px 18px', borderRadius: 14,
            cursor: 'pointer', fontSize: 14, fontFamily: 'inherit', fontWeight: 700,
          }}>
            <ChevronLeft size={16} /> வெளியேறு
          </button>
          <div style={{ textAlign: 'center' }}>
            <div style={{ fontSize: 11, letterSpacing: '0.2em', color: 'rgba(255,255,255,0.35)', fontWeight: 900, textTransform: 'uppercase' }}>
              {worldName}
            </div>
            <div style={{ fontSize: 20, fontWeight: 900, color: '#fff' }}>
              கேள்வி {idx + 1} / {questions.length}
            </div>
          </div>
          <div style={{
            background: 'rgba(168,85,247,0.12)', border: '1px solid rgba(168,85,247,0.3)',
            padding: '10px 18px', borderRadius: 14,
            display: 'flex', alignItems: 'center', gap: 8,
          }}>
            <span style={{ fontSize: 18 }}>🔥</span>
            <span style={{ color: '#a855f7', fontWeight: 900, fontSize: 18 }}>{streak}</span>
          </div>
        </div>

        {/* Progress Bar */}
        <div style={{
          height: 10, background: 'rgba(255,255,255,0.06)', borderRadius: 99, marginBottom: 36,
          overflow: 'hidden', border: '1px solid rgba(255,255,255,0.05)',
        }}>
          <motion.div
            initial={{ width: 0 }}
            animate={{ width: `${progress}%` }}
            transition={{ duration: 0.5 }}
            style={{
              height: '100%', borderRadius: 99,
              background: 'linear-gradient(to right, #a855f7, #7c3aed)',
              boxShadow: '0 0 15px rgba(168,85,247,0.5)',
            }}
          />
        </div>

        {/* Question Card */}
        <AnimatePresence mode="wait">
          <motion.div
            key={idx}
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.3 }}
            style={{
              background: 'rgba(255,255,255,0.04)', backdropFilter: 'blur(20px)',
              border: '1px solid rgba(255,255,255,0.08)', borderRadius: 32,
              padding: '44px 48px', marginBottom: 24,
              boxShadow: '0 24px 60px rgba(0,0,0,0.5)',
              borderTop: '1px solid rgba(255,255,255,0.13)',
            }}
          >
            {/* Accent line */}
            <div style={{ width: 56, height: 4, background: 'linear-gradient(to right, #a855f7, #7c3aed)', borderRadius: 99, marginBottom: 24 }} />
            <h2 style={{
              fontSize: 'clamp(1.4rem, 3.5vw, 2rem)', fontWeight: 900, marginBottom: 40,
              lineHeight: 1.4, textAlign: 'center', color: '#fff',
            }}>
              {q.question}
            </h2>

            {/* Options */}
            <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
              {q.options.map((opt, i) => (
                <motion.button
                  key={i}
                  whileHover={selected === null ? { x: 6, borderColor: 'rgba(168,85,247,0.5)' } : {}}
                  whileTap={selected === null ? { scale: 0.99 } : {}}
                  onClick={() => pick(i)}
                  style={{
                    width: '100%', minHeight: 64, padding: '0 24px', borderRadius: 18,
                    fontSize: 18, fontWeight: 700, textAlign: 'left',
                    border: optionBorder(i), cursor: selected !== null ? 'default' : 'pointer',
                    fontFamily: 'inherit', transition: 'all 0.2s',
                    display: 'flex', alignItems: 'center', gap: 14,
                    background: optionBg(i),
                    boxShadow: optionGlow(i),
                    color: optionColor(i),
                    opacity: selected !== null && i !== q.correct && i !== selected ? 0.4 : 1,
                  }}
                >
                  <span style={{
                    minWidth: 36, height: 36, borderRadius: 10,
                    display: 'flex', alignItems: 'center', justifyContent: 'center',
                    fontSize: 13, fontWeight: 900, flexShrink: 0,
                    background: selected === null ? 'rgba(255,255,255,0.07)'
                      : i === q.correct ? 'rgba(16,185,129,0.3)'
                      : i === selected ? 'rgba(239,68,68,0.3)'
                      : 'rgba(255,255,255,0.04)',
                    color: selected === null ? 'rgba(255,255,255,0.4)'
                      : i === q.correct ? '#10B981'
                      : i === selected ? '#EF4444'
                      : 'rgba(255,255,255,0.15)',
                  }}>
                    {LETTERS[i]}
                  </span>
                  <span style={{ flex: 1 }}>{opt}</span>
                  {selected !== null && i === q.correct && <CheckCircle2 color="#10B981" size={20} />}
                  {selected !== null && i === selected && i !== q.correct && <XCircle color="#EF4444" size={20} />}
                </motion.button>
              ))}
            </div>
          </motion.div>
        </AnimatePresence>

        {/* Feedback Bar */}
        <AnimatePresence>
          {feedback && (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 10 }}
              style={{
                display: 'flex', alignItems: 'center', justifyContent: 'space-between',
                gap: 16, flexWrap: 'wrap', padding: '22px 28px', borderRadius: 24,
                background: correct ? 'rgba(16,185,129,0.1)' : 'rgba(239,68,68,0.1)',
                border: `2px solid ${correct ? 'rgba(16,185,129,0.35)' : 'rgba(239,68,68,0.35)'}`,
                boxShadow: `0 0 40px ${correct ? 'rgba(16,185,129,0.15)' : 'rgba(239,68,68,0.15)'}`,
              }}
            >
              <div style={{ display: 'flex', alignItems: 'center', gap: 14 }}>
                <div style={{
                  width: 48, height: 48, borderRadius: 14, display: 'flex',
                  alignItems: 'center', justifyContent: 'center', fontSize: 24,
                  background: correct ? '#10B981' : '#EF4444',
                }}>
                  {correct ? '👍' : '✖'}
                </div>
                <div>
                  <div style={{ fontWeight: 900, fontSize: 16, color: correct ? '#6EE7B7' : '#FCA5A5' }}>
                    {correct ? 'சரியான பதில்!' : 'தவறான பதில்'}
                  </div>
                  <div style={{ color: 'rgba(255,255,255,0.55)', fontSize: 13, fontWeight: 700, marginTop: 4 }}>
                    {correct
                      ? `+10 XP ${streak > 2 ? '🔥 தொடர் வெற்றி போனஸ்!' : ''}`
                      : `சரியான பதில்: ${q.options[q.correct]}`}
                  </div>
                </div>
              </div>
              <motion.button
                whileHover={{ x: 4 }}
                whileTap={{ scale: 0.97 }}
                onClick={next}
                style={{
                  display: 'flex', alignItems: 'center', gap: 8,
                  padding: '12px 28px', borderRadius: 16, border: 'none',
                  cursor: 'pointer', fontFamily: 'inherit', fontSize: 15, fontWeight: 900, color: '#fff',
                  background: correct ? 'linear-gradient(135deg,#10B981,#059669)' : 'linear-gradient(135deg,#EF4444,#DC2626)',
                  boxShadow: correct ? '0 8px 20px rgba(16,185,129,0.35)' : '0 8px 20px rgba(239,68,68,0.35)',
                }}
              >
                {idx + 1 === questions.length ? 'முடிவு' : 'அடுத்த கேள்வி'} <ArrowRight size={18} />
              </motion.button>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}

/* ─── Phase 2: Boss Battle ───────────────────────────────────────── */
const BOSS_METADATA = {
  1: { name: "உயிர் மலை பனி அரக்கன் (Vowel Golem)", emoji: "🗻👹", color: "from-purple-600 to-indigo-900", accent: "#a855f7" },
  2: { name: "இயற்கை காட்டின் புலி ராஜா (Jungle Tiger)", emoji: "🐯🐾", color: "from-emerald-600 to-teal-900", accent: "#10b981" },
  3: { name: "அறிவு நகர எந்திர மனிதன் (Knowledge Cyborg)", emoji: "🤖⚡", color: "from-blue-600 to-sky-900", accent: "#3b82f6" },
  4: { name: "சிறப்பு ஒலி கோட்டை நாகம் (Fortress Dragon)", emoji: "🐉🔥", color: "from-rose-600 to-red-950", accent: "#f43f5e" },
  5: { name: "தமிழ் மாஸ்டர் சிகர அரசர் (Master Emperor)", emoji: "👑⚔️", color: "from-amber-500 to-orange-850", accent: "#f59e0b" }
};
function BossPhase({ worldName, worldNum, onVictory, onFailure }) {
  const [phase, setPhase] = useState('intro'); // intro | challenge | judging | result
  const [accuracy, setAccuracy] = useState(0);
  const [transcript, setTranscript] = useState('');
  const [feedback, setFeedback] = useState('');
  const bossWord = WORLD_BOSS_WORDS[worldNum] || 'தமிழ்';

  // Game Battle States
  const boss = BOSS_METADATA[worldNum] || BOSS_METADATA[1];
  const [bossHp, setBossHp] = useState(100);
  const [userHp, setUserHp] = useState(100);
  const [shake, setShake] = useState(false);
  const [battleLog, setBattleLog] = useState("காவலர் சண்டைக்குத் தயாராக உள்ளார்! உங்களின் சிறந்த தமிழ் உச்சரிப்புடன் தாக்குங்கள்.");

  // Upgraded Gamification Battle Animations State
  const [bossHit, setBossHit] = useState(false);
  const [userHit, setUserHit] = useState(false);
  const [damageText, setDamageText] = useState(null);

  const triggerHitShake = () => {
    setShake(true);
    setTimeout(() => setShake(false), 500);
  };

  const startRecording = async () => {
    if (!isSpeechSupported()) {
      alert('இந்த உலாவியில் குரல் அங்கீகாரம் ஆதரிக்கப்படவில்லை. Chrome பயன்படுத்தவும்.');
      return;
    }

    setPhase('judging');
    setTranscript('');
    setFeedback('');

    try {
      const userText = await transcribeWithWebSpeech(bossWord);
      const evalResult = evaluatePronunciation(bossWord, userText);
      setAccuracy(evalResult.accuracy_score);
      setTranscript(userText);
      setFeedback(evalResult.feedback);
      
      // Calculate HP damage
      const score = evalResult.accuracy_score;
      triggerHitShake();

      if (score >= 70) {
        setBossHit(true);
        setDamageText({ text: `-${score} HP`, isBoss: true });
        setBattleLog(`அருமை! நீங்கள் ${score}% துல்லியத்துடன் பேசி காவலருக்கு ${score} சேதம் ஏற்படுத்தி வீழ்த்தினீர்கள்! 💥`);
        playSuccessSynth();
        if (evalResult.accuracy_score >= 70) {
          confetti({
            particleCount: 150,
            spread: 80,
            origin: { y: 0.5 },
            colors: ['#FBBF24', '#F97316', '#a855f7', '#10B981'],
          });
        }
        setTimeout(() => {
          setBossHp(0);
          setBossHit(false);
          setDamageText(null);
          setPhase('result');
        }, 1500);
      } else {
        const damage = 100 - score;
        setUserHit(true);
        setDamageText({ text: `-${damage} HP`, isBoss: false });
        setBattleLog(`ஐயோ! ${score}% துல்லியம் போதாது. காவலர் உங்களைத் தாக்கி சேதம் ஏற்படுத்தினார்! 💔`);
        playFailureSynth();
        setTimeout(() => {
          setUserHp(Math.max(0, 100 - damage));
          setUserHit(false);
          setDamageText(null);
          setPhase('result');
        }, 1500);
      }
    } catch (err) {
      setPhase('challenge');
      alert(err.message || 'குரல் அங்கீகாரம் பிழை ஏற்பட்டது.');
    }
  };

  const handleManualInput = () => {
    const userText = prompt("உச்சரித்த சொல்லை உள்ளிடவும் (Type the Tamil word you spoke):", "");
    if (userText === null) return;
    
    const evalResult = evaluatePronunciation(bossWord, userText);
    setAccuracy(evalResult.accuracy_score);
    setTranscript(userText);
    setFeedback(evalResult.feedback);
    
    // Calculate HP damage
    const score = evalResult.accuracy_score;
    triggerHitShake();

    if (score >= 70) {
      setBossHit(true);
      setDamageText({ text: `-${score} HP`, isBoss: true });
      setBattleLog(`அருமை! நீங்கள் ${score}% துல்லியத்துடன் பேசி காவலருக்கு ${score} சேதம் ஏற்படுத்தி வீழ்த்தினீர்கள்! 💥`);
      playSuccessSynth();
      if (evalResult.accuracy_score >= 70) {
        confetti({
          particleCount: 150,
          spread: 80,
          origin: { y: 0.5 },
          colors: ['#FBBF24', '#F97316', '#a855f7', '#10B981'],
        });
      }
      setTimeout(() => {
        setBossHp(0);
        setBossHit(false);
        setDamageText(null);
        setPhase('result');
      }, 1500);
    } else {
      const damage = 100 - score;
      setUserHit(true);
      setDamageText({ text: `-${damage} HP`, isBoss: false });
      setBattleLog(`ஐயோ! ${score}% துல்லியம் போதாது. காவலர் உங்களைத் தாக்கி சேதம் ஏற்படுத்தினார்! 💔`);
      playFailureSynth();
      setTimeout(() => {
        setUserHp(Math.max(0, 100 - damage));
        setUserHit(false);
        setDamageText(null);
        setPhase('result');
      }, 1500);
    }
  };

  return (
    <div style={{
      minHeight: '100vh', display: 'flex', alignItems: 'center', justifyContent: 'center',
      background: 'radial-gradient(ellipse at 50% 0%, #2d0a0a, #020617)',
      padding: 32, position: 'relative', overflow: 'hidden',
    }}>
      <div style={{ position: 'absolute', top: '-15%', left: '50%', transform: 'translateX(-50%)',
        width: 700, height: 500, pointerEvents: 'none',
        background: 'radial-gradient(ellipse, rgba(220,38,38,0.2), transparent 70%)', filter: 'blur(50px)' }} />

      <motion.div
        initial={{ opacity: 0, scale: 0.92 }}
        animate={shake ? { x: [-12, 12, -12, 12, 0] } : { opacity: 1, scale: 1 }}
        transition={{ duration: 0.4 }}
        style={{ maxWidth: 680, width: '100%', textAlign: 'center', position: 'relative', zIndex: 1 }}
      >
        {phase === 'intro' && (
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            className="flex flex-col items-center"
          >
            {/* Warning flashing banner */}
            <div className="w-full bg-slate-950/70 border-4 border-yellow-500 rounded-3xl p-6 overflow-hidden relative shadow-2xl mb-8 max-w-md mx-auto">
              <div className="absolute top-0 left-0 right-0 h-3 animate-warning-stripes" />
              <div className="absolute bottom-0 left-0 right-0 h-3 animate-warning-stripes" />
              <div className="py-2 text-center">
                <span className="text-yellow-400 font-extrabold tracking-widest text-xs uppercase animate-pulse">⚠️ {worldName} • BOSS BATTLE WARNING ⚠️</span>
                <h3 className="text-2xl font-black text-white mt-1 uppercase tracking-wide">காவலர் சண்டை!</h3>
              </div>
            </div>

            <motion.div
              animate={{ y: [0, -15, 0], scale: [1, 1.05, 1] }}
              transition={{ duration: 3, repeat: Infinity }}
              style={{ fontSize: 90, marginBottom: 20 }}
            >
              {boss.emoji}
            </motion.div>
            <h2 style={{
              fontSize: 32, fontWeight: 900, marginBottom: 10,
              background: 'linear-gradient(135deg,#FBBF24,#F97316)',
              WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent',
            }}>
              {boss.name}
            </h2>
            <p style={{ color: 'rgba(255,255,255,0.65)', fontSize: 16, marginBottom: 36, lineHeight: 1.7, maxWidth: 500, marginLeft: 'auto', marginRight: 'auto' }}>
              "வாழ்த்துகள் வீரரே! இந்த உலகத்தின் இறுதிச் சவாலுக்கு உங்களை வரவேற்கிறேன். என்னை வீழ்த்தி ஒலி படிகத்தை மீட்க முடியுமா?"
            </p>
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.97 }}
              onClick={() => { playClickSynth(); setPhase('challenge'); }}
              style={{
                padding: '16px 52px', borderRadius: 50, border: 'none', fontFamily: 'inherit',
                cursor: 'pointer', fontSize: 18, fontWeight: 900, color: '#fff',
                background: 'linear-gradient(135deg,#DC2626,#991B1B)',
                boxShadow: '0 12px 35px rgba(220,38,38,0.45)',
              }}
            >
              சவாலை ஏற்கிறேன்! ⚔️
            </motion.button>
          </motion.div>
        )}

        {(phase === 'challenge' || phase === 'judging' || phase === 'result') && (
          <div style={{ display: 'flex', flexDirection: 'column', gap: 24 }}>
            
            {/* Health Bars Widget */}
            <div style={{
              background: 'rgba(255,255,255,0.03)', border: '1px solid rgba(255,255,255,0.08)',
              borderRadius: 24, padding: 18, display: 'flex', flexDirection: 'column', gap: 12
            }}>
              {/* Boss Health Bar */}
              <div>
                <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 11, fontWeight: 900, color: '#fca5a5', marginBottom: 4, textTransform: 'uppercase' }}>
                  <span>{boss.name}</span>
                  <span>HP: {bossHp}/100</span>
                </div>
                <div style={{ width: '100%', height: 10, background: 'rgba(255,255,255,0.05)', borderRadius: 99, overflow: 'hidden' }}>
                  <div style={{ width: `${bossHp}%`, height: '100%', background: 'linear-gradient(to right, #ef4444, #b91c1c)', transition: 'width 0.4s ease-out' }} />
                </div>
              </div>

              {/* User Shield Bar */}
              <div>
                <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 11, fontWeight: 900, color: '#86efac', marginBottom: 4, textTransform: 'uppercase' }}>
                  <span>எனது கேடயம் (My Shield)</span>
                  <span>HP: {userHp}/100</span>
                </div>
                <div style={{ width: '100%', height: 10, background: 'rgba(255,255,255,0.05)', borderRadius: 99, overflow: 'hidden' }}>
                  <div style={{ width: `${userHp}%`, height: '100%', background: 'linear-gradient(to right, #10b981, #047857)', transition: 'width 0.4s ease-out' }} />
                </div>
              </div>
            </div>

            {/* Visual Battle Arena */}
            <div style={{
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-around',
              padding: '24px 16px',
              position: 'relative',
              background: 'rgba(0,0,0,0.25)',
              borderRadius: '24px',
              border: '2px solid rgba(255,255,255,0.08)',
              overflow: 'visible'
            }}>
              {/* Player side */}
              <motion.div
                animate={userHit ? { x: [-8, 8, -8, 8, 0], filter: ['brightness(1.8) drop-shadow(0 0 10px red)', 'brightness(1)'] } : {}}
                transition={{ duration: 0.5 }}
                className="relative"
                style={{ fontSize: 50, zIndex: 10 }}
              >
                🦸
                {/* Floating Player Damage Text */}
                {damageText && !damageText.isBoss && (
                  <span className="absolute -top-12 left-1/2 transform -translate-x-1/2 text-2xl font-black text-red-500 animate-float-damage select-none filter drop-shadow-[0_2px_4px_rgba(239,68,68,0.6)]">
                    {damageText.text}
                  </span>
                )}
                <div style={{ fontSize: 10, fontWeight: 'bold', color: '#86efac', marginTop: 4, letterSpacing: '0.05em' }}>வீரர் (Player)</div>
              </motion.div>

              {/* VS indicator */}
              <div className="text-red-500 font-black text-2xl italic tracking-widest animate-pulse select-none">VS</div>

              {/* Boss side */}
              <motion.div
                animate={bossHit ? { x: [-10, 10, -10, 10, 0], scale: [1, 1.25, 0.9, 1] } : { y: [0, -8, 0] }}
                transition={bossHit ? { duration: 0.6 } : { duration: 2.5, repeat: Infinity, ease: 'easeInOut' }}
                className={bossHit ? "animate-boss-hurt relative" : "relative"}
                style={{ fontSize: 64, zIndex: 10 }}
              >
                {boss.emoji}
                {/* Floating Boss Damage Text */}
                {damageText && damageText.isBoss && (
                  <span className="absolute -top-12 left-1/2 transform -translate-x-1/2 text-3xl font-black text-yellow-400 animate-float-damage select-none filter drop-shadow-[0_2px_8px_rgba(250,204,21,0.6)]">
                    {damageText.text}
                  </span>
                )}
                <div style={{ fontSize: 10, fontWeight: 'bold', color: '#fca5a5', marginTop: 4, letterSpacing: '0.05em' }}>{boss.name.split(' ')[0]}</div>
              </motion.div>
            </div>

            {/* Battle Dialogue Log */}
            <div style={{
              background: 'rgba(0,0,0,0.4)', border: '2px solid rgba(255,255,255,0.1)',
              borderRadius: 16, padding: '14px 20px', color: '#fff', fontSize: 13, fontWeight: 700,
              minHeight: 50, display: 'flex', alignItems: 'center', justifyContent: 'center'
            }}>
              {battleLog}
            </div>

            {phase === 'challenge' && (
              <>
                <p style={{ fontSize: 12, color: 'rgba(255,255,255,0.45)', letterSpacing: '0.15em', textTransform: 'uppercase', fontWeight: 900, marginBottom: 4 }}>
                  இந்தச் சொல்லைச் சரியாக உச்சரித்துத் தாக்கவும்:
                </p>
                <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 16, marginBottom: 16 }}>
                  <div style={{
                    fontSize: 'clamp(2.2rem, 5vw, 4rem)', fontWeight: 900,
                    background: 'rgba(255,255,255,0.05)', backdropFilter: 'blur(16px)',
                    border: '1px solid rgba(255,255,255,0.1)', borderRadius: 28,
                    padding: '16px 36px', color: '#fff',
                    boxShadow: `0 0 40px ${boss.accent}40`,
                  }}>
                    {bossWord}
                  </div>
                  <motion.button
                    whileHover={{ scale: 1.1 }}
                    whileTap={{ scale: 0.9 }}
                    onClick={() => { playClickSynth(); speakTamilWord(bossWord); }}
                    style={{
                      width: 50, height: 50, borderRadius: '50%', cursor: 'pointer',
                      display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 20,
                      background: 'rgba(255,255,255,0.08)', border: '1px solid rgba(255,255,255,0.15)',
                      color: '#fff', boxShadow: '0 8px 20px rgba(0,0,0,0.3)',
                    }}
                    title="ஒலி கேட்க"
                  >
                    🔊
                  </motion.button>
                </div>
                
                <motion.button
                  whileHover={{ scale: 1.1 }}
                  whileTap={{ scale: 0.92 }}
                  onClick={startRecording}
                  style={{
                    width: 80, height: 80, borderRadius: '50%', border: 'none', cursor: 'pointer',
                    display: 'flex', alignItems: 'center', justifycontent: 'center', margin: '0 auto 10px',
                    background: 'linear-gradient(135deg,#a855f7,#7c3aed)',
                    boxShadow: '0 8px 25px rgba(124,58,237,0.4)',
                  }}
                >
                  <Mic color="#fff" size={32} />
                </motion.button>
                <p style={{ color: '#a855f7', fontWeight: 900, fontSize: 13, letterSpacing: '0.08em', marginBottom: 12 }}>
                  பதிவு செய்யத் தொடங்குங்கள்
                </p>
                <button 
                  onClick={handleManualInput}
                  style={{
                    background: 'none', border: 'none', color: 'rgba(168,85,247,0.6)',
                    fontSize: 11, fontWeight: 700, textDecoration: 'underline',
                    cursor: 'pointer', fontFamily: 'inherit'
                  }}
                >
                  ⌨️ விசைப்பலகை மூலம் உள்ளிடவும் (Type instead)
                </button>
              </>
            )}

            {phase === 'judging' && (
              <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 16, padding: '20px 0' }}>
                <div style={{ display: 'flex', gap: 10 }}>
                  {[0, 1, 2].map(i => (
                    <motion.div
                      key={i}
                      animate={{ scale: [1, 1.4, 1], opacity: [0.4, 1, 0.4] }}
                      transition={{ duration: 1, repeat: Infinity, delay: i * 0.2 }}
                      style={{ width: 14, height: 14, borderRadius: '50%', background: '#a855f7' }}
                    />
                  ))}
                </div>
                <h3 style={{ fontSize: 18, fontWeight: 900, color: 'rgba(255,255,255,0.7)' }}>
                  தாக்குதல் மதிப்பிடப்படுகிறது…
                </h3>
              </div>
            )}

            {phase === 'result' && (
              <motion.div
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 20 }}
              >
                <div style={{ fontSize: 52, fontWeight: 900, color: accuracy >= 70 ? '#10B981' : '#EF4444' }}>
                  {accuracy}%
                </div>
                <div style={{ fontSize: 18, fontWeight: 700, color: 'rgba(255,255,255,0.6)' }}>
                  {accuracy >= 80 ? '🎉 உன்னதமான தாக்குதல்!' : accuracy >= 70 ? '👍 வெற்றிப் போராட்டம்!' : '❌ தாக்குதல் தோல்வி'}
                </div>
                
                {accuracy >= 70 ? (
                  <>
                    <motion.div
                      animate={{ y: [0, -10, 0], rotate: [0, 8, -8, 0] }}
                      transition={{ duration: 4, repeat: Infinity }}
                      style={{ fontSize: 70, filter: 'drop-shadow(0 0 30px rgba(168,85,247,0.6))' }}
                    >
                      💎
                    </motion.div>
                    <p style={{ color: '#a855f7', fontWeight: 900, fontSize: 16 }}>குரல் படிகம் பெறப்பட்டுவிட்டது!</p>
                  </>
                ) : (
                  <p style={{ color: '#ef4444', fontWeight: 900, fontSize: 16 }}>உச்சரிப்பு இலக்கு 70% ஐ எட்டவில்லை. கேடயம் சேதமடைந்தது!</p>
                )}

                {transcript && (
                  <p style={{ color: 'rgba(255,255,255,0.5)', fontSize: 13 }}>
                    உச்சரிப்பு: <strong>"{transcript}"</strong>
                  </p>
                )}

                {feedback && (
                  <p style={{ color: 'rgba(255,255,255,0.7)', fontSize: 14, maxWidth: 500, lineHeight: 1.6 }}>
                    {feedback}
                  </p>
                )}

                <div style={{ display: 'flex', gap: 14, flexWrap: 'wrap', justifyContent: 'center', paddingTop: 10 }}>
                  {accuracy >= 70 ? (
                    <motion.button
                      whileHover={{ scale: 1.05 }}
                      whileTap={{ scale: 0.97 }}
                      onClick={() => { playClickSynth(); onVictory(); }}
                      style={{
                        padding: '14px 36px', borderRadius: 50, border: 'none', cursor: 'pointer',
                        fontFamily: 'inherit', fontSize: 15, fontWeight: 900, color: '#fff',
                        background: 'linear-gradient(135deg,#10B981,#059669)',
                        boxShadow: '0 10px 28px rgba(16,185,129,0.4)',
                      }}
                    >
                      வெற்றியைக் கொண்டாடு 🏆
                    </motion.button>
                  ) : (
                    <motion.button
                      whileHover={{ scale: 1.05 }}
                      whileTap={{ scale: 0.97 }}
                      onClick={() => { playClickSynth(); setPhase('challenge'); }}
                      style={{
                        padding: '14px 36px', borderRadius: 50, border: 'none', cursor: 'pointer',
                        fontFamily: 'inherit', fontSize: 15, fontWeight: 900, color: '#fff',
                        background: 'linear-gradient(135deg,#a855f7,#7c3aed)',
                        boxShadow: '0 10px 28px rgba(168,85,247,0.4)',
                      }}
                    >
                      மீண்டும் தாக்கு! ⚔️
                    </motion.button>
                  )}
                  <button
                    onClick={() => { playClickSynth(); onFailure(); }}
                    style={{
                      padding: '14px 36px', borderRadius: 50, cursor: 'pointer', fontFamily: 'inherit',
                      fontSize: 15, fontWeight: 900, color: 'rgba(255,255,255,0.5)',
                      border: '1px solid rgba(255,255,255,0.1)', background: 'rgba(255,255,255,0.04)',
                    }}
                  >
                    முகப்பு
                  </button>
                </div>
              </motion.div>
            )}
          </div>
        )}
      </motion.div>
    </div>
  );
}

/* ─── Phase 3: Result Screen ─────────────────────────────────────── */
function ResultPhase({ score, accuracy, worldName, onContinue }) {
  useEffect(() => {
    const fire = (px) => confetti({
      particleCount: 120, spread: 80, origin: { x: px, y: 0.5 },
      colors: ['#F97316', '#FBBF24', '#38BDF8', '#10B981', '#a855f7'],
    });
    fire(0.2);
    setTimeout(() => fire(0.8), 400);
    setTimeout(() => fire(0.5), 800);
  }, []);

  const xpEarned = score * 25 + 350;
  const grade = accuracy >= 90 ? 'S' : accuracy >= 80 ? 'A' : accuracy >= 70 ? 'B' : 'C';
  const stats = [
    { label: 'மதிப்பெண்', value: `${score * 10}/100`, color: '#FBBF24', icon: '🏆' },
    { label: 'XP வெகுமதி', value: `+${xpEarned}`, color: '#F97316', icon: '⚡' },
    { label: 'துல்லியம்', value: `${accuracy}%`, color: '#10B981', icon: '🎯' },
    { label: 'தரம்', value: grade, color: '#38BDF8', icon: '⭐' },
  ];

  return (
    <div style={{
      minHeight: '100vh', display: 'flex', alignItems: 'center', justifyContent: 'center',
      background: 'radial-gradient(ellipse at 50% -20%, #172554, #020617)',
      padding: 32, overflow: 'hidden', position: 'relative',
    }}>
      <div style={{ position: 'absolute', top: '30%', left: '50%', transform: 'translateX(-50%)',
        width: 800, height: 500, pointerEvents: 'none',
        background: 'radial-gradient(ellipse, rgba(168,85,247,0.12), transparent 70%)', filter: 'blur(60px)' }} />

      <motion.div
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        style={{ maxWidth: 680, width: '100%', textAlign: 'center', position: 'relative', zIndex: 1 }}
      >
        <motion.div
          animate={{ y: [0, -12, 0], rotate: [0, 8, -8, 0] }}
          transition={{ duration: 4, repeat: Infinity }}
          style={{ fontSize: 72, marginBottom: 14 }}
        >🏆</motion.div>

        <h2 style={{
          fontSize: 44, fontWeight: 900, marginBottom: 8,
          background: 'linear-gradient(135deg, #a855f7, #FBBF24)',
          WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent',
        }}>
          உலகம் வெற்றி!
        </h2>
        <p style={{ color: 'rgba(255,255,255,0.5)', fontSize: 17, marginBottom: 40 }}>
          {worldName} — நீங்கள் போற்றத்தக்க வகையில் போரை முடித்தீர்கள்!
        </p>

        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 16, marginBottom: 36 }}>
          {stats.map(s => (
            <motion.div
              key={s.label}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 * stats.indexOf(s) }}
              style={{
                background: 'rgba(255,255,255,0.04)', backdropFilter: 'blur(10px)',
                border: '1px solid rgba(255,255,255,0.08)', borderRadius: 22,
                padding: '24px 16px', textAlign: 'center',
                boxShadow: `0 0 30px ${s.color}20`,
              }}
            >
              <div style={{ fontSize: 28, marginBottom: 8 }}>{s.icon}</div>
              <div style={{ fontSize: 11, letterSpacing: '0.15em', fontWeight: 900, color: 'rgba(255,255,255,0.3)', textTransform: 'uppercase', marginBottom: 8 }}>
                {s.label}
              </div>
              <div style={{ fontSize: 36, fontWeight: 900, color: s.color }}>{s.value}</div>
            </motion.div>
          ))}
        </div>

        {/* Crystal reward badge */}
        <div style={{
          background: 'rgba(168,85,247,0.08)', border: '1px solid rgba(168,85,247,0.2)',
          borderRadius: 22, padding: '18px 28px', marginBottom: 32,
          display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 14,
        }}>
          <motion.span
            animate={{ scale: [1, 1.15, 1] }}
            transition={{ duration: 2, repeat: Infinity }}
            style={{ fontSize: 32 }}
          >💎</motion.span>
          <span style={{ fontSize: 18, fontWeight: 900, color: '#a855f7' }}>குரல் படிகம் பெறப்பட்டது!</span>
        </div>

        <motion.button
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.97 }}
          onClick={onContinue}
          style={{
            padding: '16px 56px', borderRadius: 50, border: 'none', cursor: 'pointer',
            fontFamily: 'inherit', fontSize: 18, fontWeight: 900, color: '#fff', width: '100%',
            background: 'linear-gradient(135deg, #a855f7, #7c3aed)',
            boxShadow: '0 12px 35px rgba(168,85,247,0.4)',
          }}
        >
          அடுத்த உலகத்திற்கு செல்லுங்கள் →
        </motion.button>
      </motion.div>
    </div>
  );
}

/* ─── Main WorldQuizView Orchestrator ────────────────────────────── */
export default function WorldQuizView({ questions, worldName, worldNum, onComplete, onCancel }) {
  const [phase, setPhase] = useState('quiz'); // quiz | boss | result
  const [quizScore, setQuizScore] = useState(0);
  const [quizAccuracy, setQuizAccuracy] = useState(0);

  const handleQuizComplete = (score, accuracy) => {
    setQuizScore(score);
    setQuizAccuracy(accuracy);
    setPhase('boss');
  };

  const handleBossVictory = () => {
    setPhase('result');
  };

  const handleBossFailure = () => {
    onCancel();
  };

  const handleResultContinue = () => {
    // Pass score to parent (out of 10 questions)
    onComplete(quizScore, quizAccuracy);
  };

  return (
    <AnimatePresence mode="wait">
      {phase === 'quiz' && (
        <motion.div key="quiz" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
          <QuizPhase
            questions={questions}
            worldName={worldName}
            onComplete={handleQuizComplete}
            onCancel={onCancel}
          />
        </motion.div>
      )}
      {phase === 'boss' && (
        <motion.div key="boss" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
          <BossPhase
            worldName={worldName}
            worldNum={worldNum}
            onVictory={handleBossVictory}
            onFailure={handleBossFailure}
          />
        </motion.div>
      )}
      {phase === 'result' && (
        <motion.div key="result" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
          <ResultPhase
            score={quizScore}
            accuracy={quizAccuracy}
            worldName={worldName}
            onContinue={handleResultContinue}
          />
        </motion.div>
      )}
    </AnimatePresence>
  );
}
