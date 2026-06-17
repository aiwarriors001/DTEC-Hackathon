import { useState, useEffect, useRef } from 'react';
import { 
  Trophy, Flame, Coins, Gem, User, Play, Square, 
  Volume2, Mic, Settings, Compass, RefreshCw, BarChart2, 
  CheckCircle, Moon, Sun, Lock, 
  ArrowRight, Plus, Trash2, Sparkles 
} from 'lucide-react';
import confetti from 'canvas-confetti';
import { TAMIL_UI_DICTIONARY, getIllustration } from './tamilDictionary';
import { 
  LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer,
  BarChart, Bar
} from 'recharts';
import { motion, AnimatePresence } from 'framer-motion';
import WorldQuizView from './components/WorldQuizView';
import { QUIZ_DATA } from './worldQuizData';
import { CURRICULUM, DRILLS } from './data/curriculum';
import { AVATARS, BADGES } from './data/avatarShop';
import { evaluatePronunciation } from './services/scoringEngine';
import { transcribeWithWebSpeech, createMediaRecorder, isSpeechSupported, speakTamilWord } from './services/speechService';
import * as store from './services/store';
import { 
  playClickSynth, playSuccessSynth, playFailureSynth, playLevelUpSynth,
  playCoinSynth, playRattleSynth, playPopSynth, playErrorBuzzSynth, startBGM, stopBGM 
} from './services/audioService';

// No backend — all data served from localStorage + Web Speech API

// Simple deterministic pseudo-random generator to ensure rendering purity
const seededRandom = (seed) => {
  const x = Math.sin(seed) * 10000;
  return x - Math.floor(x);
};

// Pure deterministic generators for visual components
const generateInitialParticles = (worldNum) => {
  let emojiOptions = ['✨'];
  let count = 10;
  let isClickable = false;

  if (worldNum === 1) {
    emojiOptions = ['❄️', '✨', '❄️'];
    count = 8;
  } else if (worldNum === 2) {
    emojiOptions = ['🍃', '🍂', '🍁'];
    count = 8;
  } else if (worldNum === 3) {
    emojiOptions = ['🫧'];
    count = 7;
    isClickable = true;
  } else if (worldNum === 4) {
    emojiOptions = ['🔥', '⚡', '✨'];
    count = 8;
  } else if (worldNum === 5) {
    emojiOptions = ['🪙', '👑', '✨'];
    count = 8;
    isClickable = true;
  }

  return [...Array(count)].map((_, i) => {
    const r1 = seededRandom(worldNum * 10 + i * 2.3);
    const r2 = seededRandom(worldNum * 20 + i * 4.5);
    const r3 = seededRandom(worldNum * 30 + i * 6.7);
    const r4 = seededRandom(worldNum * 40 + i * 8.9);
    const r5 = seededRandom(worldNum * 50 + i * 1.2);
    const r6 = seededRandom(worldNum * 60 + i * 3.4);

    const emoji = emojiOptions[Math.floor(r1 * emojiOptions.length)];
    return {
      id: `particle-${worldNum}-${i}`,
      char: emoji,
      x: r2 * 90 + 5,
      size: r3 * 20 + 18,
      delay: r4 * 10,
      duration: r5 * 5 + 8, // 8s to 13s
      swayX: r6 * 60 - 30,
      isClickable: isClickable && (emoji === '🫧' || emoji === '🪙'),
      popped: false
    };
  });
};

const generateInitialFireflies = (worldNum) => {
  return [...Array(18)].map((_, i) => {
    const r1 = seededRandom(worldNum * 5 + i * 7.1);
    const r2 = seededRandom(worldNum * 15 + i * 9.2);
    const r3 = seededRandom(worldNum * 25 + i * 1.3);
    const r4 = seededRandom(worldNum * 35 + i * 3.4);
    const r5 = seededRandom(worldNum * 45 + i * 5.5);
    const r6 = seededRandom(worldNum * 55 + i * 8.6);
    const r7 = seededRandom(worldNum * 65 + i * 0.7);
    const r8 = seededRandom(worldNum * 75 + i * 2.8);

    return {
      id: i,
      x: r1 * 95,
      y: r2 * 85 + 5,
      size: r3 * 8 + 5,
      hue: Math.floor(r4 * 360),
      duration: r5 * 8 + 5,
      delay: r6 * 10,
      driftX: (r7 - 0.5) * 200,
      driftY: (r8 - 0.5) * 120,
    };
  });
};

const generateInitialNeonOrbs = (worldNum) => {
  return [...Array(8)].map((_, i) => {
    const r1 = seededRandom(worldNum * 3 + i * 4.9);
    const r2 = seededRandom(worldNum * 13 + i * 6.2);
    const r3 = seededRandom(worldNum * 23 + i * 8.5);
    const r4 = seededRandom(worldNum * 33 + i * 1.1);
    const r5 = seededRandom(worldNum * 43 + i * 3.3);

    return {
      id: i,
      x: r1 * 90 + 5,
      y: r2 * 80 + 5,
      size: r3 * 40 + 25,
      hue: (i * 45) % 360,
      duration: r4 * 12 + 8,
      delay: r5 * 8,
    };
  });
};

let bonusIdCounter = 0;
const getUniqueBonusId = () => {
  bonusIdCounter += 1;
  return Date.now() + bonusIdCounter;
};

function AnimatedCounter({ value, duration = 800 }) {
  const [count, setCount] = useState(0);

  useEffect(() => {
    let start = 0;
    const end = parseInt(value) || 0;
    if (start === end) {
      setTimeout(() => setCount(end), 0);
      return;
    }

    const totalMiliseconds = duration;
    const incrementTime = Math.max(Math.floor(totalMiliseconds / end), 12);
    
    const timer = setInterval(() => {
      start += 1;
      setCount(start);
      if (start >= end) {
        setCount(end);
        clearInterval(timer);
      }
    }, incrementTime);

    return () => clearInterval(timer);
  }, [value, duration]);

  return <span>{count}</span>;
}

function ParticlesBackground({ worldNum = 1, onCollectReward }) {
  const [prevWorldNum, setPrevWorldNum] = useState(worldNum);
  const [particles, setParticles] = useState(() => generateInitialParticles(worldNum));
  const [fireflies, setFireflies] = useState(() => generateInitialFireflies(worldNum));
  const [neonOrbs, setNeonOrbs] = useState(() => generateInitialNeonOrbs(worldNum));
  const [lightningBolts, setLightningBolts] = useState([]);
  
  const [balloon, setBalloon] = useState(null);
  const [shootingStar, setShootingStar] = useState(null);
  const [floatingBonuses, setFloatingBonuses] = useState([]);
  const [clickRipples, setClickRipples] = useState([]);
  const [snitch, setSnitch] = useState(null);
  
  // Interactive mouse trail particles
  const [mouseTrail, setMouseTrail] = useState([]);
  const lastMousePos = useRef({ x: 0, y: 0 });

  // Parachute box item drop state
  const [parachute, setParachute] = useState(null);

  // Sync states during render when worldNum changes
  if (worldNum !== prevWorldNum) {
    setPrevWorldNum(worldNum);
    setParticles(generateInitialParticles(worldNum));
    setFireflies(generateInitialFireflies(worldNum));
    setNeonOrbs(generateInitialNeonOrbs(worldNum));
  }

  // Particle Click Pop/Collect handler
  const handleParticleClick = (particle, event) => {
    if (particle.popped) return;
    
    if (particle.char === '🫧') {
      playPopSynth();
    } else if (particle.char === '🪙') {
      playCoinSynth();
      if (onCollectReward) {
        onCollectReward({ coins: 1 });
        
        const rect = event.currentTarget.getBoundingClientRect();
        const clickX = rect.left + rect.width / 2;
        const clickY = rect.top;
        const bonusId = getUniqueBonusId();
        setFloatingBonuses(prev => [...prev, {
          id: bonusId,
          x: clickX,
          y: clickY,
          text: "+1 🪙"
        }]);
        setTimeout(() => {
          setFloatingBonuses(prev => prev.filter(fb => fb.id !== bonusId));
        }, 1200);
      }
    }

    setParticles(prev => prev.map(p => p.id === particle.id ? { ...p, popped: true } : p));

    setTimeout(() => {
      setParticles(prev => prev.map(p => {
        if (p.id === particle.id) {
          return {
            ...p,
            id: `particle-${worldNum}-${Math.random()}`,
            x: Math.random() * 90 + 5,
            delay: 0,
            swayX: Math.random() * 60 - 30,
            popped: false
          };
        }
        return p;
      }));
    }, 300);
  };

  // Hot-air Balloon Spawner
  useEffect(() => {
    let spawnTimer;
    let despawnTimer;

    const spawnBalloon = () => {
      const id = Date.now();
      const x = Math.random() * 70 + 15; // keep it between 15% and 85% width
      setBalloon({ id, x });
      
      despawnTimer = setTimeout(() => {
        setBalloon(null);
        spawnTimer = setTimeout(spawnBalloon, 25000);
      }, 22000); // matches 22s drift duration
    };

    spawnTimer = setTimeout(spawnBalloon, 10000);

    return () => {
      clearTimeout(spawnTimer);
      clearTimeout(despawnTimer);
    };
  }, []);

  const handleBalloonClick = (event) => {
    if (!balloon) return;
    
    playPopSynth();
    playCoinSynth();
    
    if (onCollectReward) {
      onCollectReward({ coins: 5 });
    }
    
    const rect = event.currentTarget.getBoundingClientRect();
    const clickX = rect.left + rect.width / 2;
    const clickY = rect.top;
    
    const bonusId = Date.now();
    setFloatingBonuses(prev => [...prev, {
      id: bonusId,
      x: clickX,
      y: clickY,
      text: "+5 🪙"
    }]);
    
    setBalloon(null);
    
    setTimeout(() => {
      setFloatingBonuses(prev => prev.filter(fb => fb.id !== bonusId));
    }, 1200);
  };

  // Shooting Star Spawner
  useEffect(() => {
    let starTimer;
    let clearTimer;
    
    const triggerStar = () => {
      const id = Date.now();
      const top = Math.random() * 25 + 5;
      const left = Math.random() * 30 + 60;
      setShootingStar({ id, top, left });
      
      clearTimer = setTimeout(() => {
        setShootingStar(null);
      }, 1600); // matches 1.6s animation duration
      
      const nextDelay = Math.random() * 6000 + 12000; // every 12 to 18 seconds
      starTimer = setTimeout(triggerStar, nextDelay);
    };

    starTimer = setTimeout(triggerStar, 8000);

    return () => {
      clearTimeout(starTimer);
      clearTimeout(clearTimer);
    };
  }, []);

  // Global Window Click Listener for Directional Star Splashes
  useEffect(() => {
    const handleWindowClick = (e) => {
      const id = Date.now() + Math.random();
      const newRipples = [...Array(6)].map((_, idx) => {
        const angle = (idx * 360) / 6;
        const distance = Math.random() * 50 + 40; // 40px to 90px distance
        const rad = (angle * Math.PI) / 180;
        return {
          id: `${id}-${idx}`,
          x: e.clientX,
          y: e.clientY,
          dx: Math.cos(rad) * distance,
          dy: Math.sin(rad) * distance,
          char: ['✨', '⭐', '🌟', '💫'][Math.floor(Math.random() * 4)],
          size: Math.random() * 12 + 12
        };
      });
      setClickRipples(prev => [...prev, ...newRipples]);

      setTimeout(() => {
        setClickRipples(prev => prev.filter(r => !r.id.startsWith(id.toString())));
      }, 750);
    };

    window.addEventListener('click', handleWindowClick);
    return () => {
      window.removeEventListener('click', handleWindowClick);
    };
  }, []);

  // Golden Snitch Spawner (Rare Easter Egg)
  useEffect(() => {
    let spawnTimer;
    let despawnTimer;

    const spawnSnitch = () => {
      const id = Date.now();
      setSnitch({ id });

      despawnTimer = setTimeout(() => {
        setSnitch(null);
        const nextDelay = Math.random() * 20000 + 35000;
        spawnTimer = setTimeout(spawnSnitch, nextDelay);
      }, 6500); // matches 6.5s flying animation
    };

    spawnTimer = setTimeout(spawnSnitch, 20000);

    return () => {
      clearTimeout(spawnTimer);
      clearTimeout(despawnTimer);
    };
  }, []);

  const handleSnitchClick = (event) => {
    if (!snitch) return;

    const clickX = event.clientX;
    const clickY = event.clientY;
    
    playCoinSynth();
    
    confetti({
      particleCount: 40,
      spread: 55,
      origin: {
        x: clickX / window.innerWidth,
        y: clickY / window.innerHeight
      }
    });

    if (onCollectReward) {
      onCollectReward({ coins: 10 });
    }

    const bonusId = Date.now();
    setFloatingBonuses(prev => [...prev, {
      id: bonusId,
      x: clickX,
      y: clickY,
      text: "+10 🪙"
    }]);

    setSnitch(null);

    setTimeout(() => {
      setFloatingBonuses(prev => prev.filter(fb => fb.id !== bonusId));
    }, 1200);
  };

  // Magic Mouse Sparkles Trail
  useEffect(() => {
    const handleMouseMove = (e) => {
      const dx = Math.abs(e.clientX - lastMousePos.current.x);
      const dy = Math.abs(e.clientY - lastMousePos.current.y);

      if (dx > 25 || dy > 25) {
        lastMousePos.current = { x: e.clientX, y: e.clientY };

        let trailEmojis = ['✨'];
        if (worldNum === 1) trailEmojis = ['❄️', '✨'];
        else if (worldNum === 2) trailEmojis = ['🍃', '✨'];
        else if (worldNum === 3) trailEmojis = ['🫧', '💧'];
        else if (worldNum === 4) trailEmojis = ['🔥', '✨'];
        else if (worldNum === 5) trailEmojis = ['🪙', '✨', '⭐'];

        const emoji = trailEmojis[Math.floor(Math.random() * trailEmojis.length)];
        const id = Date.now() + Math.random();
        
        setMouseTrail(prev => [...prev.slice(-15), {
          id,
          x: e.clientX,
          y: e.clientY,
          char: emoji,
          size: Math.random() * 12 + 12,
        }]);

        setTimeout(() => {
          setMouseTrail(prev => prev.filter(p => p.id !== id));
        }, 800);
      }
    };

    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, [worldNum]);

  // Mystery Parachute Drop Spawner
  useEffect(() => {
    let spawnTimer;
    let despawnTimer;

    const spawnParachute = () => {
      const id = Date.now();
      const x = Math.random() * 70 + 15;
      
      const rand = Math.random();
      let rewards = { coins: 0, hearts: 0, xp: 0 };
      let char;
      
      // Access profile to read current hearts. If < 5, give heart recovery
      const profile = store.getProfile();
      if ((profile.hearts || 0) < 5 && rand < 0.45) {
        rewards.hearts = 1;
        char = '❤️';
      } else if (rand < 0.7) {
        rewards.coins = Math.floor(Math.random() * 11) + 10; // +10 to +20 coins
        char = '🪙';
      } else {
        rewards.xp = 15;
        char = '🌟';
      }

      setParachute({ id, x, rewards, char });

      despawnTimer = setTimeout(() => {
        setParachute(null);
        const nextDelay = Math.random() * 20000 + 45000;
        spawnTimer = setTimeout(spawnParachute, nextDelay);
      }, 18000); // matches 18s drift animation duration
    };

    spawnTimer = setTimeout(spawnParachute, 15000);

    return () => {
      clearTimeout(spawnTimer);
      clearTimeout(despawnTimer);
    };
  }, [worldNum]);

  const handleParachuteClick = (event) => {
    if (!parachute) return;

    const clickX = event.clientX;
    const clickY = event.clientY;

    if (parachute.rewards.hearts > 0) {
      playLevelUpSynth();
    } else {
      playCoinSynth();
    }

    confetti({
      particleCount: 50,
      spread: 60,
      origin: {
        x: clickX / window.innerWidth,
        y: clickY / window.innerHeight
      }
    });

    if (onCollectReward) {
      onCollectReward(parachute.rewards);
    }

    const rewardText = 
      parachute.rewards.hearts > 0 ? `+${parachute.rewards.hearts} ❤️` :
      parachute.rewards.coins > 0 ? `+${parachute.rewards.coins} 🪙` :
      `+${parachute.rewards.xp} XP 🌟`;

    const bonusId = Date.now();
    setFloatingBonuses(prev => [...prev, {
      id: bonusId,
      x: clickX,
      y: clickY,
      text: rewardText
    }]);

    setParachute(null);

    setTimeout(() => {
      setFloatingBonuses(prev => prev.filter(fb => fb.id !== bonusId));
    }, 1200);
  };



  // Lightning bolt spawner
  useEffect(() => {
    let timer;
    const spawnLightning = () => {
      const id = Date.now();
      const x = Math.random() * 80 + 10;
      const y = Math.random() * 40 + 5;
      const hue = [270, 180, 45, 0, 320][worldNum - 1] || 270;
      setLightningBolts(prev => [...prev.slice(-3), { id, x, y, hue }]);
      setTimeout(() => setLightningBolts(prev => prev.filter(b => b.id !== id)), 500);
      timer = setTimeout(spawnLightning, Math.random() * 8000 + 7000);
    };
    timer = setTimeout(spawnLightning, 5000);
    return () => clearTimeout(timer);
  }, [worldNum]);

  return (
    <div className="fixed inset-0 pointer-events-none overflow-hidden z-0 select-none">
      {/* ✨ Neon Glowing Orbs */}
      {neonOrbs.map(orb => (
        <div
          key={orb.id}
          className="absolute rounded-full pointer-events-none"
          style={{
            left: `${orb.x}%`,
            top: `${orb.y}%`,
            width: `${orb.size}px`,
            height: `${orb.size}px`,
            background: `radial-gradient(circle, hsla(${orb.hue},100%,70%,0.4) 0%, hsla(${orb.hue},100%,50%,0.15) 50%, transparent 100%)`,
            filter: `blur(${orb.size * 0.3}px)`,
            animation: `orb-pulse ${orb.duration}s ease-in-out ${orb.delay}s infinite`,
            boxShadow: `0 0 ${orb.size}px hsla(${orb.hue},100%,60%,0.3)`,
          }}
        />
      ))}

      {/* 🔥 Fireflies / Glowbugs */}
      {fireflies.map(fly => (
        <div
          key={fly.id}
          className="absolute rounded-full pointer-events-none"
          style={{
            left: `${fly.x}%`,
            top: `${fly.y}%`,
            width: `${fly.size}px`,
            height: `${fly.size}px`,
            background: `radial-gradient(circle, hsla(${fly.hue},100%,80%,0.9) 0%, hsla(${fly.hue},100%,60%,0.5) 60%, transparent 100%)`,
            boxShadow: `0 0 ${fly.size * 2}px hsla(${fly.hue},100%,70%,0.8), 0 0 ${fly.size * 4}px hsla(${fly.hue},100%,60%,0.4)`,
            animation: `firefly-drift ${fly.duration}s ease-in-out ${fly.delay}s infinite`,
            '--drift-x': `${fly.driftX}px`,
            '--drift-y': `${fly.driftY}px`,
          }}
        />
      ))}

      {/* ⚡ Lightning Bolt Flashes */}
      {lightningBolts.map(bolt => (
        <div
          key={bolt.id}
          className="absolute pointer-events-none"
          style={{
            left: `${bolt.x}%`,
            top: `${bolt.y}%`,
            animation: 'lightning-flash 0.5s ease-out forwards',
          }}
        >
          <svg width="60" height="120" viewBox="0 0 60 120" style={{ filter: `drop-shadow(0 0 12px hsl(${bolt.hue},100%,70%))` }}>
            <polyline
              points="35,0 20,55 40,55 15,120"
              fill="none"
              stroke={`hsl(${bolt.hue},100%,75%)`}
              strokeWidth="4"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
            <polyline
              points="35,0 20,55 40,55 15,120"
              fill="none"
              stroke="white"
              strokeWidth="1.5"
              strokeLinecap="round"
              strokeLinejoin="round"
              opacity="0.7"
            />
          </svg>
        </div>
      ))}

      {/* ☁️ Cartoon Drifting Clouds */}
      <div className="absolute top-[8%] left-0 w-full h-[15%] opacity-20 dark:opacity-10 overflow-hidden pointer-events-none">
        <div className="absolute text-5xl sm:text-6xl animate-cloud-drift" style={{ animationDelay: '0s', animationDuration: '65s' }}>☁️</div>
        <div className="absolute text-6xl sm:text-7xl animate-cloud-drift" style={{ animationDelay: '22s', animationDuration: '85s', top: '15px' }}>☁️</div>
      </div>
      <div className="absolute top-[32%] left-0 w-full h-[12%] opacity-15 dark:opacity-5 overflow-hidden pointer-events-none">
        <div className="absolute text-5xl animate-cloud-drift" style={{ animationDelay: '12s', animationDuration: '75s' }}>☁️</div>
      </div>

      {/* ⭐ Twinkling/Pulsing/Color-shifting Neon Stars — 35 total */}
      {[...Array(35)].map((_, i) => {
        const r1 = seededRandom(i * 12.3);
        const r2 = seededRandom(i * 45.6);
        const r3 = seededRandom(i * 78.9);
        const r4 = seededRandom(i * 91.2);
        const r5 = seededRandom(i * 23.4);
        const r6 = seededRandom(i * 56.7);
        const r7 = seededRandom(i * 89.0);

        const top = r1 * 88 + 3;
        const left = r2 * 94 + 3;
        const variant = i % 3; // 0=large neon, 1=small twinkle, 2=sparkle glyph
        const size = variant === 0 ? r3 * 14 + 14 : variant === 1 ? r4 * 7 + 5 : r5 * 10 + 8;
        const chars = ['✨', '⭐', '🌟', '💫', '✦', '✧'];
        const char = chars[i % chars.length];
        const aniDur = r6 * 4 + 2;
        const colorDur = r7 * 5 + 4;
        const delay = seededRandom(i * 34.5) * 6;
        const opacity = variant === 1 ? 'opacity-20 dark:opacity-40' : 'opacity-30 dark:opacity-60';
        return (
          <span
            key={`star-${i}`}
            className={`absolute pointer-events-none ${opacity}`}
            style={{
              top: `${top}%`,
              left: `${left}%`,
              fontSize: `${size}px`,
              animation: `star-twinkle ${aniDur}s ease-in-out ${delay}s infinite, star-color-change ${colorDur}s linear ${delay}s infinite`,
              filter: variant === 0 ? `drop-shadow(0 0 ${size * 0.6}px currentColor)` : undefined,
            }}
          >
            {char}
          </span>
        );
      })}

      {/* World Themed Particles */}
      {particles.map((p) => {
        const animClass = 
          worldNum === 1 ? 'animate-snow-float' :
          worldNum === 2 ? 'animate-leaf-fall' :
          worldNum === 3 ? 'bubble-rise' :
          worldNum === 4 ? 'animate-ember-rise' :
          'animate-coin-drift';

        const isBubble = p.char === '🫧';
        
        return (
          <div
            key={p.id}
            onClick={(e) => {
              if (p.isClickable) handleParticleClick(p, e);
            }}
            className={`absolute ${p.isClickable ? 'pointer-events-auto cursor-pointer hover:scale-125' : 'pointer-events-none'} transition-transform duration-200`}
            style={{
              left: `${p.x}%`,
              ...( (worldNum === 1 || worldNum === 2) 
                ? { top: '-40px' } 
                : { bottom: '-60px' } 
              ),
              fontSize: `${p.size}px`,
              '--sway-x': `${p.swayX}px`,
              animation: p.popped ? 'none' : `${animClass} ${p.duration}s linear infinite`,
              animationDelay: p.popped ? '0s' : `${p.delay}s`
            }}
          >
            {isBubble ? (
              <div 
                className={`relative w-8 h-8 rounded-full border-2 border-sky-300/50 dark:border-purple-400/40 bg-sky-200/20 dark:bg-purple-900/10 shadow-inner ${
                  p.popped ? 'animate-bubble-pop' : ''
                }`}
                style={{ width: `${p.size}px`, height: `${p.size}px` }}
              >
                <div className="absolute top-1 left-1 w-2 h-2 rounded-full bg-white/60 pointer-events-none" />
              </div>
            ) : (
              <span className={`inline-block ${p.popped ? 'animate-bubble-pop' : ''}`}>
                {p.char}
              </span>
            )}
          </div>
        );
      })}

      {/* Drifting Balloon */}
      {balloon && (
        <div
          onClick={handleBalloonClick}
          className="absolute pointer-events-auto cursor-pointer select-none hover:scale-110 active:scale-95 transition-transform duration-200"
          style={{
            left: `${balloon.x}%`,
            bottom: '-100px',
            fontSize: '48px',
            animation: 'drift-balloon 22s ease-in-out forwards',
            zIndex: 10,
          }}
        >
          <div className="relative flex flex-col items-center">
            <span className="animate-bounce" style={{ animationDuration: '2s' }}>🎈</span>
            <div className="absolute top-[35px] text-[10px] font-black bg-yellow-400 text-slate-900 px-1.5 py-0.5 rounded-full border border-slate-900 shadow-sm flex items-center gap-0.5 animate-pulse whitespace-nowrap">
              <span>+5</span>
              <span>🪙</span>
            </div>
          </div>
        </div>
      )}

      {/* Rare Golden Snitch (Easter Egg) */}
      {snitch && (
        <div
          onClick={handleSnitchClick}
          className="absolute pointer-events-auto cursor-pointer select-none animate-fly-snitch hover:scale-125 transition-transform duration-200"
          style={{
            zIndex: 20,
          }}
        >
          <div className="relative flex items-center justify-center">
            <span className="text-2xl animate-pulse absolute -left-6 text-yellow-300">✨</span>
            <span className="animate-spin text-5xl" style={{ animationDuration: '3s' }}>🛸</span>
            <span className="text-2xl animate-pulse absolute -right-6 text-yellow-300">✨</span>
            
            <div className="absolute top-[40px] text-[9px] font-black bg-amber-400 text-slate-900 px-1.5 py-0.5 rounded-full border border-slate-900 shadow flex items-center gap-0.5 whitespace-nowrap animate-bounce">
              <span>+10</span>
              <span>🪙</span>
            </div>
          </div>
        </div>
      )}

      {/* Mystery Parachute Chest Drop */}
      {parachute && (
        <div
          onClick={handleParachuteClick}
          className="absolute pointer-events-auto cursor-pointer select-none hover:scale-110 active:scale-95 transition-transform duration-200"
          style={{
            left: `${parachute.x}%`,
            top: '-120px',
            fontSize: '48px',
            animation: 'parachute-fall 18s linear forwards',
            zIndex: 10,
          }}
        >
          <div className="relative flex flex-col items-center">
            <span className="text-5xl drop-shadow-md">🪂</span>
            <span className="text-3xl absolute top-[28px] animate-bounce" style={{ animationDuration: '2.5s' }}>
              {parachute.char === '❤️' ? '❤️' : parachute.char === '🪙' ? '🎁' : '🎁'}
            </span>
            <div className="absolute top-[62px] text-[9px] font-black bg-teal-400 text-slate-900 px-1.5 py-0.5 rounded-full border border-slate-900 shadow-sm animate-pulse whitespace-nowrap">
              சவால் பெட்டி!
            </div>
          </div>
        </div>
      )}

      {/* Shooting Star */}
      {shootingStar && (
        <div
          key={shootingStar.id}
          className="absolute animate-shooting-star pointer-events-none"
          style={{
            top: `${shootingStar.top}%`,
            left: `${shootingStar.left}%`,
            fontSize: '20px',
            zIndex: 0
          }}
        >
          ☄️
        </div>
      )}

      {/* Background Magic Star Splashes */}
      {clickRipples.map(r => (
        <div
          key={r.id}
          className="fixed pointer-events-none animate-click-sparkle text-yellow-300 select-none font-bold"
          style={{
            left: `${r.x}px`,
            top: `${r.y}px`,
            fontSize: `${r.size}px`,
            '--dx': `${r.dx}px`,
            '--dy': `${r.dy}px`,
            zIndex: 99
          }}
        >
          {r.char}
        </div>
      ))}

      {/* Magic Mouse Trails */}
      {mouseTrail.map((p) => (
        <span
          key={p.id}
          className="fixed pointer-events-none animate-trail-sparkle text-yellow-400 dark:text-yellow-300 drop-shadow-[0_1px_1px_rgba(0,0,0,0.5)] font-bold select-none"
          style={{
            left: `${p.x}px`,
            top: `${p.y}px`,
            fontSize: `${p.size}px`,
            zIndex: 5
          }}
        >
          {p.char}
        </span>
      ))}



      {/* Floating text popups */}
      {floatingBonuses.map((fb) => (
        <div
          key={fb.id}
          className="fixed pointer-events-none text-2xl font-black text-yellow-400 dark:text-yellow-300 drop-shadow-[0_2px_2px_rgba(0,0,0,0.8)] animate-float-damage"
          style={{
            left: `${fb.x}px`,
            top: `${fb.y}px`,
            transform: 'translate(-50%, -100%)',
            zIndex: 100
          }}
        >
          {fb.text}
        </div>
      ))}

      {/* 🌠 Periodic Meteor Streaks — 4 staggered */}
      {[0, 1, 2, 3].map(i => (
        <div
          key={`meteor-${i}`}
          className="absolute pointer-events-none overflow-hidden"
          style={{
            top: `${10 + i * 18}%`,
            left: '-120px',
            width: '120px',
            height: '3px',
            animation: `meteor-streak ${3.5 + i * 0.8}s cubic-bezier(0.25,0,0.25,1) ${i * 7 + 3}s infinite`,
            borderRadius: '99px',
            background: `linear-gradient(90deg, transparent, hsl(${i * 60 + 180},100%,80%), white)`,
            boxShadow: `0 0 8px 2px hsl(${i * 60 + 180},100%,70%), 0 0 20px 4px hsl(${i * 60 + 180},100%,60%)`,
          }}
        />
      ))}

      {/* 💜 World-Colored Horizon Energy Glow */}
      <div
        className="absolute bottom-0 left-0 right-0 h-32 pointer-events-none"
        style={{
          background: `linear-gradient(to top, hsla(${[270,140,200,20,45][worldNum-1]||270},80%,50%,0.12), transparent)`,
          animation: 'aurora-wave 8s ease-in-out infinite alternate',
          filter: 'blur(20px)',
        }}
      />

      {/* 🌀 Swirling Corner Energy Vortexes */}
      <div
        className="absolute top-0 right-0 w-64 h-64 pointer-events-none opacity-15 dark:opacity-25"
        style={{
          background: `conic-gradient(from 0deg at 100% 0%, hsla(${[270,140,200,20,45][worldNum-1]||270},100%,60%,0.6), transparent 40%)`,
          animation: 'spin-slow-cw 20s linear infinite',
          borderRadius: '0 0 0 100%',
          filter: 'blur(30px)',
        }}
      />
      <div
        className="absolute bottom-0 left-0 w-64 h-64 pointer-events-none opacity-10 dark:opacity-20"
        style={{
          background: `conic-gradient(from 180deg at 0% 100%, hsla(${([320,80,160,360,300][worldNum-1])||320},100%,60%,0.6), transparent 40%)`,
          animation: 'spin-slow-cw 25s linear infinite reverse',
          borderRadius: '0 100% 0 0',
          filter: 'blur(30px)',
        }}
      />
    </div>
  );
}

const getWorldNodeCoords = (worldNum, idx) => {
  const coords = {
    1: [
      { x: 20, y: 12 },
      { x: 75, y: 26 },
      { x: 25, y: 42 },
      { x: 80, y: 58 },
      { x: 25, y: 74 },
      { x: 65, y: 90 }
    ],
    2: [
      { x: 20, y: 12 },
      { x: 75, y: 26 },
      { x: 25, y: 42 },
      { x: 80, y: 58 },
      { x: 25, y: 74 },
      { x: 65, y: 90 }
    ],
    3: [
      { x: 20, y: 12 },
      { x: 75, y: 26 },
      { x: 25, y: 42 },
      { x: 80, y: 58 },
      { x: 25, y: 74 },
      { x: 65, y: 90 }
    ],
    4: [
      { x: 20, y: 12 },
      { x: 75, y: 26 },
      { x: 25, y: 42 },
      { x: 80, y: 58 },
      { x: 25, y: 74 },
      { x: 65, y: 90 }
    ],
    5: [
      { x: 20, y: 12 },
      { x: 75, y: 26 },
      { x: 25, y: 42 },
      { x: 80, y: 58 },
      { x: 25, y: 74 },
      { x: 65, y: 90 }
    ]
  };
  return coords[worldNum]?.[idx] || { x: 50, y: 50 };
};

const getWorldMapPath = (worldNum) => {
  const paths = {
    1: "M 20 12 C 55 12, 75 18, 75 26 C 75 34, 25 34, 25 42 C 25 50, 80 50, 80 58 C 80 66, 25 66, 25 74 C 25 82, 65 82, 65 90",
    2: "M 20 12 C 55 12, 75 18, 75 26 C 75 34, 25 34, 25 42 C 25 50, 80 50, 80 58 C 80 66, 25 66, 25 74 C 25 82, 65 82, 65 90",
    3: "M 20 12 C 55 12, 75 18, 75 26 C 75 34, 25 34, 25 42 C 25 50, 80 50, 80 58 C 80 66, 25 66, 25 74 C 25 82, 65 82, 65 90",
    4: "M 20 12 C 55 12, 75 18, 75 26 C 75 34, 25 34, 25 42 C 25 50, 80 50, 80 58 C 80 66, 25 66, 25 74 C 25 82, 65 82, 65 90",
    5: "M 20 12 C 55 12, 75 18, 75 26 C 75 34, 25 34, 25 42 C 25 50, 80 50, 80 58 C 80 66, 25 66, 25 74 C 25 82, 65 82, 65 90"
  };
  return paths[worldNum] || "";
};

const getWorldStrokeColor = (worldNum) => {
  const colors = {
    1: "#a855f7",
    2: "#10b981",
    3: "#06b6d4",
    4: "#f59e0b",
    5: "#ec4899"
  };
  return colors[worldNum] || "#7c3aed";
};

function AmbientGlows({ worldNum }) {
  const themes = {
    1: { // Purple & Teal — Mystic Mountain
      blobs: [
        { cls: 'bg-purple-400/30 dark:bg-purple-600/45', anim: 'float-blob-1 14s ease-in-out infinite', blur: '100px', w: '65vw', h: '65vw', pos: '-top-[12%] -left-[12%]' },
        { cls: 'bg-teal-300/20 dark:bg-teal-500/30', anim: 'float-blob-2 18s ease-in-out infinite', blur: '90px', w: '55vw', h: '55vw', pos: '-bottom-[12%] -right-[12%]' },
        { cls: 'bg-fuchsia-400/25 dark:bg-fuchsia-600/35', anim: 'float-blob-3 12s ease-in-out infinite', blur: '80px', w: '45vw', h: '45vw', pos: 'top-[40%] -left-[5%]' },
        { cls: 'bg-indigo-400/20 dark:bg-indigo-600/30', anim: 'float-blob-4 20s ease-in-out infinite', blur: '110px', w: '40vw', h: '40vw', pos: 'top-[20%] right-[5%]' },
        { cls: 'bg-violet-500/15 dark:bg-violet-700/25', anim: 'float-blob-5 9s ease-in-out infinite', blur: '60px', w: '25vw', h: '25vw', pos: 'bottom-[30%] left-[40%]' },
      ],
      aurora: 'rgba(167,139,250,0.35), rgba(45,212,191,0.25), rgba(232,121,249,0.3)',
    },
    2: { // Green & Emerald — Nature Forest
      blobs: [
        { cls: 'bg-emerald-400/30 dark:bg-emerald-600/45', anim: 'float-blob-1 14s ease-in-out infinite', blur: '100px', w: '65vw', h: '65vw', pos: '-top-[12%] -left-[12%]' },
        { cls: 'bg-lime-300/20 dark:bg-lime-500/30', anim: 'float-blob-2 18s ease-in-out infinite', blur: '90px', w: '55vw', h: '55vw', pos: '-bottom-[12%] -right-[12%]' },
        { cls: 'bg-teal-400/25 dark:bg-teal-600/35', anim: 'float-blob-3 12s ease-in-out infinite', blur: '80px', w: '45vw', h: '45vw', pos: 'top-[40%] -left-[5%]' },
        { cls: 'bg-green-400/20 dark:bg-green-600/30', anim: 'float-blob-4 20s ease-in-out infinite', blur: '110px', w: '40vw', h: '40vw', pos: 'top-[20%] right-[5%]' },
        { cls: 'bg-cyan-500/15 dark:bg-cyan-700/25', anim: 'float-blob-5 9s ease-in-out infinite', blur: '60px', w: '25vw', h: '25vw', pos: 'bottom-[30%] left-[40%]' },
      ],
      aurora: 'rgba(52,211,153,0.35), rgba(163,230,53,0.25), rgba(20,184,166,0.3)',
    },
    3: { // Blue & Cyan — Knowledge City
      blobs: [
        { cls: 'bg-sky-400/30 dark:bg-sky-600/45', anim: 'float-blob-1 14s ease-in-out infinite', blur: '100px', w: '65vw', h: '65vw', pos: '-top-[12%] -left-[12%]' },
        { cls: 'bg-cyan-300/20 dark:bg-cyan-500/30', anim: 'float-blob-2 18s ease-in-out infinite', blur: '90px', w: '55vw', h: '55vw', pos: '-bottom-[12%] -right-[12%]' },
        { cls: 'bg-blue-400/25 dark:bg-blue-600/35', anim: 'float-blob-3 12s ease-in-out infinite', blur: '80px', w: '45vw', h: '45vw', pos: 'top-[40%] -left-[5%]' },
        { cls: 'bg-indigo-300/20 dark:bg-indigo-500/30', anim: 'float-blob-4 20s ease-in-out infinite', blur: '110px', w: '40vw', h: '40vw', pos: 'top-[20%] right-[5%]' },
        { cls: 'bg-teal-400/15 dark:bg-teal-600/25', anim: 'float-blob-5 9s ease-in-out infinite', blur: '60px', w: '25vw', h: '25vw', pos: 'bottom-[30%] left-[40%]' },
      ],
      aurora: 'rgba(56,189,248,0.35), rgba(34,211,238,0.3), rgba(99,102,241,0.25)',
    },
    4: { // Crimson & Orange — Fire Fortress
      blobs: [
        { cls: 'bg-rose-400/30 dark:bg-rose-600/45', anim: 'float-blob-1 14s ease-in-out infinite', blur: '100px', w: '65vw', h: '65vw', pos: '-top-[12%] -left-[12%]' },
        { cls: 'bg-amber-300/20 dark:bg-amber-500/30', anim: 'float-blob-2 18s ease-in-out infinite', blur: '90px', w: '55vw', h: '55vw', pos: '-bottom-[12%] -right-[12%]' },
        { cls: 'bg-orange-400/25 dark:bg-orange-600/35', anim: 'float-blob-3 12s ease-in-out infinite', blur: '80px', w: '45vw', h: '45vw', pos: 'top-[40%] -left-[5%]' },
        { cls: 'bg-red-400/20 dark:bg-red-600/30', anim: 'float-blob-4 20s ease-in-out infinite', blur: '110px', w: '40vw', h: '40vw', pos: 'top-[20%] right-[5%]' },
        { cls: 'bg-yellow-500/15 dark:bg-yellow-700/25', anim: 'float-blob-5 9s ease-in-out infinite', blur: '60px', w: '25vw', h: '25vw', pos: 'bottom-[30%] left-[40%]' },
      ],
      aurora: 'rgba(251,113,133,0.4), rgba(251,146,60,0.3), rgba(253,224,71,0.25)',
    },
    5: { // Golden Celestial — Master Peak
      blobs: [
        { cls: 'bg-yellow-400/30 dark:bg-yellow-600/45', anim: 'float-blob-1 14s ease-in-out infinite', blur: '100px', w: '65vw', h: '65vw', pos: '-top-[12%] -left-[12%]' },
        { cls: 'bg-orange-300/20 dark:bg-orange-500/30', anim: 'float-blob-2 18s ease-in-out infinite', blur: '90px', w: '55vw', h: '55vw', pos: '-bottom-[12%] -right-[12%]' },
        { cls: 'bg-pink-400/25 dark:bg-pink-600/35', anim: 'float-blob-3 12s ease-in-out infinite', blur: '80px', w: '45vw', h: '45vw', pos: 'top-[40%] -left-[5%]' },
        { cls: 'bg-amber-500/20 dark:bg-amber-700/30', anim: 'float-blob-4 20s ease-in-out infinite', blur: '110px', w: '40vw', h: '40vw', pos: 'top-[20%] right-[5%]' },
        { cls: 'bg-fuchsia-400/15 dark:bg-fuchsia-600/25', anim: 'float-blob-5 9s ease-in-out infinite', blur: '60px', w: '25vw', h: '25vw', pos: 'bottom-[30%] left-[40%]' },
      ],
      aurora: 'rgba(251,191,36,0.4), rgba(249,115,22,0.3), rgba(236,72,153,0.25)',
    }
  };

  const theme = themes[worldNum] || themes[1];

  return (
    <div className="fixed inset-0 pointer-events-none overflow-hidden z-0 transition-all duration-1000">
      {/* 🌈 Aurora Wave Layer */}
      <div
        className="absolute inset-0 opacity-40 dark:opacity-60"
        style={{
          background: `radial-gradient(ellipse 120% 80% at 50% -20%, ${theme.aurora})`,
          animation: 'aurora-wave 12s ease-in-out infinite alternate',
        }}
      />
      {/* 🌊 Second Aurora Layer (offset) */}
      <div
        className="absolute inset-0 opacity-25 dark:opacity-40"
        style={{
          background: `radial-gradient(ellipse 100% 60% at 80% 110%, ${theme.aurora})`,
          animation: 'aurora-wave 17s ease-in-out infinite alternate-reverse',
        }}
      />
      {/* 💜 Animated Blobs */}
      {theme.blobs.map((blob, i) => (
        <div
          key={i}
          className={`absolute rounded-full transition-all duration-1000 ${blob.cls} ${blob.pos}`}
          style={{
            width: blob.w,
            height: blob.h,
            filter: `blur(${blob.blur})`,
            animation: blob.anim,
          }}
        />
      ))}
      {/* ⚡ Plasma Electric Grid Lines (dark only) */}
      <div
        className="absolute inset-0 opacity-0 dark:opacity-[0.04] pointer-events-none"
        style={{
          backgroundImage: `
            linear-gradient(90deg, rgba(167,139,250,0.8) 1px, transparent 1px),
            linear-gradient(0deg, rgba(167,139,250,0.8) 1px, transparent 1px)
          `,
          backgroundSize: '80px 80px',
          animation: 'grid-pulse 4s ease-in-out infinite',
        }}
      />
      {/* 🔮 Radial Chromatic Center Glow */}
      <div
        className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[80vw] h-[80vw] rounded-full opacity-10 dark:opacity-20 pointer-events-none"
        style={{
          background: `conic-gradient(from 0deg, ${theme.aurora}, transparent 60%)`,
          animation: 'spin-slow-cw 30s linear infinite',
          filter: 'blur(60px)',
        }}
      />
    </div>
  );
}

export default function App() {
  // Theme state
  const [darkMode, setDarkMode] = useState(true);
  const [activeQuizWorld, setActiveQuizWorld] = useState(null);

  const [userProfile, setUserProfile] = useState(null);

  // Companion Mascot Buddy State
  const [mascotTalk, setMascotTalk] = useState(false);
  const [mascotPhrase, setMascotPhrase] = useState('');

  // Heart & Mystery Chest State
  const [showNoHeartsModal, setShowNoHeartsModal] = useState(false);
  const [openedChestReward, setOpenedChestReward] = useState(null);
  const [openingChest, setOpeningChest] = useState(false);

  // Active view state: 'journey', 'play', 'practice', 'shop', 'dashboard', 'admin'
  const [activeTab, setActiveTab] = useState('journey');

  // Curriculum State
  const [levels, setLevels] = useState([]);
  const [currentLevelDetails, setCurrentLevelDetails] = useState(null);
  
  // Game Play State
  const [currentWordIndex, setCurrentWordIndex] = useState(0);
  const [recording, setRecording] = useState(false);
  const [evaluationResult, setEvaluationResult] = useState(null);
  const [evaluating, setEvaluating] = useState(false);
  const mediaRecorderRef = useRef(null);
  
  // Practice Room State
  const [practiceDrills, setPracticeDrills] = useState(null);
  const [practiceIndex, setPracticeIndex] = useState(0);
  const [selectedPracticeSound, setSelectedPracticeSound] = useState(null);
  
  // Dashboard / Analytics State
  const [analytics, setAnalytics] = useState(null);
  
  // Shop State — sourced from AVATARS data + store
  const [shopAvatars, setShopAvatars] = useState([]);
  
  // Admin Panel State
  const [adminCurriculum, setAdminCurriculum] = useState([]);
  const [adminStudents, setAdminStudents] = useState([]);
  const [newWordLevel, setNewWordLevel] = useState('1');
  const [newWordTamil, setNewWordTamil] = useState('');
  const [newWordMeaning, setNewWordMeaning] = useState('');
  const [newWordPhonetic, setNewWordPhonetic] = useState('');
  const [adminMsg, setAdminMsg] = useState('');

  // Gamification Quests State (Lazy Loaded)
  const [quests, setQuests] = useState(() => {
    const cachedQuests = localStorage.getItem('tamiloli_quests');
    if (cachedQuests) {
      try {
        return JSON.parse(cachedQuests);
      } catch (e) {
        console.warn("Failed to load quests:", e);
      }
    }
    return [
      { id: 1, title: "3 சரியான உச்சரிப்புகள்", target: 3, current: 0, rewardXp: 20, rewardCoins: 10, claimed: false, key: 'correct_count' },
      { id: 2, title: "90% மேல் துல்லியம்", target: 1, current: 0, rewardXp: 30, rewardCoins: 15, claimed: false, key: 'high_accuracy' },
      { id: 3, title: "சிறப்பு ஒலிப் பயிற்சி", target: 1, current: 0, rewardXp: 15, rewardCoins: 8, claimed: false, key: 'special_drill' }
    ];
  });

  // Level completion celebration modal state
  const [completedLevelCelebration, setCompletedLevelCelebration] = useState(null);

  // BGM audio state
  // BGM audio state
  const [bgmEnabled] = useState(() => {
    return localStorage.getItem('tamiloli_bgm') === 'true';
  });

  useEffect(() => {
    if (bgmEnabled) {
      startBGM();
      localStorage.setItem('tamiloli_bgm', 'true');
    } else {
      stopBGM();
      localStorage.setItem('tamiloli_bgm', 'false');
    }
    return () => {
      stopBGM();
    };
  }, [bgmEnabled]);

  // Trigger error buzz sound on hearts modal
  useEffect(() => {
    if (showNoHeartsModal) {
      playErrorBuzzSynth();
    }
  }, [showNoHeartsModal]);

  const updateQuestsProgress = (evalResult, isPractice = false) => {
    setQuests(prev => {
      const updated = prev.map(q => {
        if (q.claimed) return q;
        let added = 0;
        if (q.key === 'correct_count' && evalResult.is_correct) added = 1;
        if (q.key === 'high_accuracy' && evalResult.accuracy_score >= 90) added = 1;
        if (q.key === 'special_drill' && isPractice && evalResult.is_correct) added = 1;
        
        const newCurrent = Math.min(q.target, q.current + added);
        return { ...q, current: newCurrent };
      });
      localStorage.setItem('tamiloli_quests', JSON.stringify(updated));
      return updated;
    });
  };

  const claimQuestReward = (questId) => {
    setQuests(prev => {
      const quest = prev.find(q => q.id === questId);
      if (!quest || quest.current < quest.target || quest.claimed) return prev;
      
      playLevelUpSynth();
      confetti({ particleCount: 50, spread: 60, origin: { y: 0.8 } });
      
      const profile = store.getProfile();
      const updatedProfile = store.saveProfile({
        xp: profile.xp + quest.rewardXp,
        coins: profile.coins + quest.rewardCoins
      });
      setUserProfile(updatedProfile);
      
      const updated = prev.map(q => q.id === questId ? { ...q, claimed: true } : q);
      localStorage.setItem('tamiloli_quests', JSON.stringify(updated));
      return updated;
    });
  };

  // Apply dark mode class
  useEffect(() => {
    if (darkMode) {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  }, [darkMode]);

  // On mount: load profile + levels from localStorage/curriculum
  useEffect(() => {
    fetchProfile();
    fetchLevels();
    fetchAnalytics();
  }, []);

  // Reload data when tabs change
  useEffect(() => {
    if (activeTab === 'dashboard') fetchAnalytics();
    if (activeTab === 'shop') fetchProfile();
    if (activeTab === 'admin') fetchAdminData();
  }, [activeTab]);

  // ── Data fetchers (localStorage / curriculum) ────────────────────
  function fetchProfile() {
    const profile = store.getProfile();
    setUserProfile(profile);
    // Build shop avatars with owned/equipped state
    const shopList = AVATARS.map(av => ({
      ...av,
      is_unlocked: (profile.owned_avatar_ids || [1, 2]).includes(av.id),
    }));
    setShopAvatars(shopList);
  }

  function fetchLevels() {
    const built = store.buildLevelsList(CURRICULUM);
    setLevels(built);
  }

  function fetchLevelDetails(id) {
    const profile = store.getProfile();
    if ((profile.hearts || 0) <= 0) {
      setShowNoHeartsModal(true);
      return;
    }
    const level = CURRICULUM.find(l => l.id === id);
    if (!level) return;
    setCurrentLevelDetails(level);
    setCurrentWordIndex(0);
    setEvaluationResult(null);
    setActiveTab('play');
  }

  function fetchAnalytics() {
    setAnalytics(store.getAnalytics());
  }

  function fetchPracticeDrills(sound = '') {
    const drillWords = DRILLS[sound] || Object.values(DRILLS).flat().slice(0, 5);
    setPracticeDrills({
      focus_sound: sound || 'பொது',
      message: sound ? `'${sound}' ஒலிக்கான சிறப்புப் பயிற்சிகள்` : 'பொதுவான பயிற்சிகள்',
      drills: drillWords,
    });
    setPracticeIndex(0);
    setEvaluationResult(null);
  }

  function fetchAdminData() {
    // Show admin-added words from localStorage + sample from curriculum
    const adminWords = store.getAdminWords();
    const allWords = CURRICULUM.flatMap(l => l.words.map(w => ({ ...w, level_id: l.id })));
    setAdminCurriculum([...adminWords, ...allWords]);
    // Show current user as the single 'student'
    const profile = store.getProfile();
    const analytics = store.getAnalytics();
    setAdminStudents([{
      id: 1,
      username: profile.username,
      email: 'local@tamiloli.app',
      xp: profile.xp,
      coins: profile.coins,
      streak: profile.streak,
      average_score: analytics.average_score || 0,
      crystals: profile.crystals,
    }]);
  }

  // No auth needed — profile lives in localStorage

  // ── Avatar Management ─────────────────────────────────────────────
  const handleEquipAvatar = (avatarId) => {
    const av = AVATARS.find(a => a.id === avatarId);
    if (av) { store.equipAvatar(avatarId, av.asset_name); fetchProfile(); }
  };

  const handleBuyAvatar = (avatarId) => {
    const av = AVATARS.find(a => a.id === avatarId);
    if (!av) return;
    const result = store.buyAvatar(avatarId, av.cost_coins);
    if (result.success) {
      playCoinSynth();
      fetchProfile();
    }
    else {
      playErrorBuzzSynth();
      alert(result.message);
    }
  };

  // ── Speech Recording + Evaluation (Web Speech API + Scoring Engine) ─
  const startRecording = async () => {
    const profile = store.getProfile();
    if (activeTab === 'play' && (profile.hearts || 0) <= 0) {
      setShowNoHeartsModal(true);
      return;
    }

    setEvaluationResult(null);

    const activeWord = activeTab === 'play'
      ? currentLevelDetails?.words[currentWordIndex]
      : practiceDrills?.drills[practiceIndex];
    if (!activeWord) return;

    if (!isSpeechSupported()) {
      alert('இந்த உலாவியில் குரல் அங்கீகாரம் ஆதரிக்கப்படவில்லை. Chrome பயன்படுத்தவும்.');
      return;
    }

    // Start MediaRecorder for audio playback preview
    const recorder = createMediaRecorder({
      onStop: () => {},
    });
    mediaRecorderRef.current = recorder;
    await recorder.startRecording();
    setRecording(true);

    // Simultaneously listen with Web Speech API
    try {
      setEvaluating(true);
      const transcript = await transcribeWithWebSpeech(activeWord.tamil_word);
      recorder.stopRecording();
      setRecording(false);

      // Score locally
      const evalResult = evaluatePronunciation(activeWord.tamil_word, transcript);
      const fullResult = {
        ...evalResult,
        transcript,
        feedback_tamil: evalResult.feedback,
        pronunciation_details: { mismatches: evalResult.errors },
        new_badges: [],
      };

      // Persist to localStorage and sync profile
      const saved = store.applyEvaluationResult(evalResult, activeWord.id, activeWord.level_id, activeTab === 'practice');
      fullResult.profile = saved.profile;

      // Update quests progress
      updateQuestsProgress(evalResult, activeTab === 'practice');

      // Play sound and check for level complete celebration
      if (saved.level_just_completed) {
        playLevelUpSynth();
        setCompletedLevelCelebration({
          levelId: activeWord.level_id,
          stars: saved.stars_earned
        });
      } else {
        if (evalResult.accuracy_score >= 60) {
          playSuccessSynth();
        } else {
          playFailureSynth();
        }
      }

      // Check for new badges and add to result
      const profileAfter = store.getProfile();
      const prevBadges = userProfile?.badges || [];
      const newBadgeKeys = (profileAfter.badges || []).filter(b => !prevBadges.includes(b));
      fullResult.new_badges = newBadgeKeys.map(k => BADGES.find(b => b.key === k)).filter(Boolean);

      setEvaluationResult(fullResult);
      setUserProfile(profileAfter);

      if (evalResult.accuracy_score >= 75) {
        confetti({ particleCount: 100, spread: 70, origin: { y: 0.6 } });
      }
    } catch (err) {
      recorder.stopRecording();
      setRecording(false);
      alert(err.message || 'குரல் மதிப்பீட்டில் பிழை ஏற்பட்டது.');
    } finally {
      setEvaluating(false);
    }
  };

  const stopRecording = () => {
    // Recording stops automatically after SpeechRecognition ends
    // Manual stop just in case
    if (mediaRecorderRef.current) {
      mediaRecorderRef.current.stopRecording();
      setRecording(false);
    }
  };

  const handleManualInput = () => {
    const activeWord = activeTab === 'play'
      ? currentLevelDetails?.words[currentWordIndex]
      : practiceDrills?.drills[practiceIndex];
    if (!activeWord) return;

    const profile = store.getProfile();
    if (activeTab === 'play' && (profile.hearts || 0) <= 0) {
      setShowNoHeartsModal(true);
      return;
    }

    const transcript = prompt("உச்சரித்த சொல்லை உள்ளிடவும் (Type the Tamil word you spoke):", "");
    if (transcript === null) return; // Cancelled

    // Score locally
    const evalResult = evaluatePronunciation(activeWord.tamil_word, transcript);
    const fullResult = {
      ...evalResult,
      transcript,
      feedback_tamil: evalResult.feedback,
      pronunciation_details: { mismatches: evalResult.errors },
      new_badges: [],
    };

    // Persist to localStorage and sync profile
    const saved = store.applyEvaluationResult(evalResult, activeWord.id, activeWord.level_id, activeTab === 'practice');
    fullResult.profile = saved.profile;

    // Update quests progress
    updateQuestsProgress(evalResult, activeTab === 'practice');

    // Play sound and check for level complete celebration
    if (saved.level_just_completed) {
      playLevelUpSynth();
      setCompletedLevelCelebration({
        levelId: activeWord.level_id,
        stars: saved.stars_earned
      });
    } else {
      if (evalResult.accuracy_score >= 60) {
        playSuccessSynth();
      } else {
        playFailureSynth();
      }
    }

    // Check for new badges and add to result
    const profileAfter = store.getProfile();
    const prevBadges = userProfile?.badges || [];
    const newBadgeKeys = (profileAfter.badges || []).filter(b => !prevBadges.includes(b));
    fullResult.new_badges = newBadgeKeys.map(k => BADGES.find(b => b.key === k)).filter(Boolean);

    setEvaluationResult(fullResult);
    setUserProfile(profileAfter);

    if (evalResult.accuracy_score >= 75) {
      confetti({ particleCount: 100, spread: 70, origin: { y: 0.6 } });
    }
  };

  const startCustomChallenge = (wordText, meaning, phonetic, id) => {
    setCurrentLevelDetails({
      id: 99,
      name: "தினசரி சிறப்பு சவால்",
      words: [{
        id: id,
        level_id: 99,
        tamil_word: wordText,
        meaning_en: meaning,
        phonetic_hint: phonetic,
        audio_url: "",
        image_url: ""
      }]
    });
    setCurrentWordIndex(0);
    setEvaluationResult(null);
    setActiveTab('play');
  };

  const startWorldQuiz = (worldNum) => {
    setActiveQuizWorld(worldNum);
  };

  const handleQuizComplete = (worldNum, score) => {
    const result = store.saveQuizResult(worldNum, score);
    if (result.passed) {
      confetti({ particleCount: 150, spread: 80, origin: { y: 0.5 } });
      alert(`வாழ்த்துகள்! நீங்கள் உலகத் தேர்வை வெற்றிகரமாக முடித்துவிட்டீர்கள்!\nசம்பாதித்தவை: +${result.xp_gained} XP | +${result.coins_gained} Coins 🪙\nஒலிப் படிகம் மீட்கப்பட்டது! 💎`);
    } else {
      alert(`தேர்வில் தேர்ச்சி பெறவில்லை (மதிப்பெண்: ${score}/10). தேர்ச்சி பெற 6/10 மதிப்பெண்கள் தேவை. மீண்டும் முயற்சிக்கவும்! 🔄`);
    }
    fetchProfile();
    fetchLevels();
    setActiveQuizWorld(null);
  };

  // Browser TTS pronunciation helper
  const playNativeTTS = (word) => {
    speakTamilWord(word);
  };

  // ── Admin Actions (localStorage) ──────────────────────────────────
  const handleAddWord = (e) => {
    e.preventDefault();
    setAdminMsg('');
    store.addAdminWord({
      level_id: parseInt(newWordLevel),
      tamil_word: newWordTamil,
      meaning_en: newWordMeaning,
      phonetic_hint: newWordPhonetic,
    });
    setAdminMsg('சொல் வெற்றிகரமாக சேர்க்கப்பட்டது!');
    setNewWordTamil('');
    setNewWordMeaning('');
    setNewWordPhonetic('');
    fetchAdminData();
  };

  const handleDeleteWord = (id) => {
    if (!confirm('இந்த சொல்லை நீக்கலாமா?')) return;
    store.deleteAdminWord(id);
    setAdminMsg('சொல் நீக்கப்பட்டது.');
    fetchAdminData();
  };

  const handleCollectRewardBackground = (rewards) => {
    if (!userProfile) return;
    const updates = {};
    if (rewards.coins) updates.coins = (userProfile.coins || 0) + rewards.coins;
    if (rewards.hearts) updates.hearts = Math.min(5, (userProfile.hearts || 0) + rewards.hearts);
    if (rewards.xp) updates.xp = (userProfile.xp || 0) + rewards.xp;

    const updated = store.saveProfile(updates);
    setUserProfile(updated);
  };

  const handleMascotClick = () => {
    if (mascotTalk) return;
    playPopSynth();
    const phrases = [
      "அற்புதம்! 🌟 (Amazing!)",
      "தமிழ் இனிது! 🍯 (Tamil is sweet!)",
      "வெற்றி உனதே! 🏆 (Victory is yours!)",
      "சிறப்பாக செய்கிறாய்! ⚡ (Doing great!)",
      "தொடர்ந்து படி! 📚 (Keep learning!)",
      "இதயங்கள் முக்கியம்! ❤️ (Hearts matter!)",
      "நாணயங்களை சேகரி! 🪙 (Get coins!)"
    ];
    const randPhrase = phrases[Math.floor(Math.random() * phrases.length)];
    setMascotPhrase(randPhrase);
    setMascotTalk(true);

    setTimeout(() => {
      setMascotTalk(false);
    }, 3000);
  };

  // World Names dictionary mapping
  const getWorldName = (worldNum) => {
    const worlds = {
      1: "உயிர் ஒலி மலை (World 1: Vowels)",
      2: "இயற்கை காடு (World 2: Nature)",
      3: "அறிவு நகரம் (World 3: City)",
      4: "ஒலி கோட்டை (World 4: Fortress)",
      5: "மாஸ்டர் சிகரம் (World 5: Master)"
    };
    return worlds[worldNum] || `உலகம் ${worldNum}`;
  };

  const getWorldGrad = (worldNum) => {
    const grads = {
      1: "from-purple-200 via-fuchsia-100 to-purple-50 dark:from-purple-900/70 dark:via-fuchsia-950/50 dark:to-indigo-950/80",
      2: "from-emerald-200 via-green-100 to-teal-50 dark:from-emerald-900/70 dark:via-green-950/50 dark:to-teal-950/80",
      3: "from-sky-200 via-blue-100 to-cyan-50 dark:from-sky-900/70 dark:via-blue-950/50 dark:to-cyan-950/80",
      4: "from-rose-200 via-pink-100 to-orange-50 dark:from-rose-900/70 dark:via-pink-950/50 dark:to-orange-950/80",
      5: "from-amber-200 via-yellow-100 to-orange-50 dark:from-amber-900/70 dark:via-yellow-950/50 dark:to-orange-950/80"
    };
    return grads[worldNum] || "from-slate-100 to-slate-50";
  };

  const getWorldEmoji = (worldNum) => {
    return ['', '🌈', '🌿', '🌊', '🌸', '⚡'][worldNum] || '🌟';
  };

  const getWorldNodeColor = (worldNum) => {
    const colors = {
      1: 'from-purple-500 to-fuchsia-600',
      2: 'from-emerald-500 to-green-600',
      3: 'from-sky-500 to-blue-600',
      4: 'from-rose-500 to-pink-600',
      5: 'from-amber-500 to-yellow-600'
    };
    return colors[worldNum] || 'from-purple-500 to-indigo-600';
  };

  const getWorldBorderColor = (worldNum) => {
    const colors = {
      1: 'border-purple-400 shadow-[5px_5px_0_0_#7e22ce]',
      2: 'border-emerald-400 shadow-[5px_5px_0_0_#059669]',
      3: 'border-sky-400 shadow-[5px_5px_0_0_#0284c7]',
      4: 'border-rose-400 shadow-[5px_5px_0_0_#e11d48]',
      5: 'border-amber-400 shadow-[5px_5px_0_0_#d97706]'
    };
    return colors[worldNum] || 'border-purple-400';
  };

  const getWorldNodeBg = (worldNum) => {
    const bgs = {
      1: 'bg-gradient-to-b from-purple-100 to-fuchsia-50 dark:from-purple-800/80 dark:to-fuchsia-900/60',
      2: 'bg-gradient-to-b from-emerald-100 to-green-50 dark:from-emerald-800/80 dark:to-green-900/60',
      3: 'bg-gradient-to-b from-sky-100 to-cyan-50 dark:from-sky-800/80 dark:to-cyan-900/60',
      4: 'bg-gradient-to-b from-rose-100 to-pink-50 dark:from-rose-800/80 dark:to-pink-900/60',
      5: 'bg-gradient-to-b from-amber-100 to-yellow-50 dark:from-amber-800/80 dark:to-yellow-900/60'
    };
    return bgs[worldNum] || bgs[1];
  };

  const getWorldMascot = (worldNum, idx) => {
    const mascots = {
      1: ['🦉', '🦋', '🐣', '🐥', '🦅'],
      2: ['🐢', '🐸', '🦎', '🦉', '🦜'],
      3: ['🐬', '🐙', '🦥', '🐳', '🦦'],
      4: ['🦁', '🦊', '🐯', '🐨', '🦧'],
      5: ['🐲', '🦄', '🦅', '🦤', '🐉']
    };
    return (mascots[worldNum] || mascots[1])[idx] || '🌟';
  };

  // Dynamic world color gradient mapping
  const activeWorldNum = (() => {
    if (activeQuizWorld) return activeQuizWorld;
    if (currentLevelDetails?.world_number) return currentLevelDetails.world_number;
    return Math.min(5, Math.max(1, userProfile?.crystals || 1));
  })();

  return (
    <>
      <div className="min-h-screen text-slate-900 dark:text-white transition-all duration-300 ambient-bg select-none flex flex-col relative">
      <AmbientGlows worldNum={activeWorldNum} />
      <ParticlesBackground worldNum={activeWorldNum} onCollectReward={handleCollectRewardBackground} />
      
      {/* ===== TOP NAV BAR — Clean Premium Design ===== */}
      <div className={`sticky top-0 z-40 w-full bg-white/95 dark:bg-[#0d0520]/95 backdrop-blur-xl border-b-[3px] transition-colors duration-700 ${
        activeWorldNum === 1 ? 'border-purple-500/70' :
        activeWorldNum === 2 ? 'border-emerald-500/70' :
        activeWorldNum === 3 ? 'border-sky-500/70' :
        activeWorldNum === 4 ? 'border-rose-500/70' :
                              'border-amber-400/70'
      }`}>
        {/* 3-column grid: logo | nav | right */}
        <div className="max-w-6xl mx-auto px-4 sm:px-6 h-16 grid grid-cols-[1fr_auto_1fr] items-center">

          {/* ── COL 1: Logo ── */}
          <div
            className="flex items-center gap-2.5 cursor-pointer group"
            onClick={() => setActiveTab('journey')}
          >
            <div className="relative">
              <div className="w-9 h-9 rounded-2xl bg-gradient-to-br from-purple-500 to-fuchsia-600 flex items-center justify-center border-2 border-slate-900 dark:border-white/80 shadow-[3px_3px_0px_0px_#1e1040] dark:shadow-[3px_3px_0px_0px_rgba(255,255,255,0.3)] group-hover:scale-110 transition-transform duration-200">
                <img src="https://cdn.jsdelivr.net/gh/microsoft/fluentui-emoji@main/assets/Gem%20stone/3D/gem_stone_3d.png" className="w-5 h-5 object-contain animate-spin-slow" alt="gem" />
              </div>
              {/* World color dot */}
              <span className={`absolute -bottom-0.5 -right-0.5 w-2.5 h-2.5 rounded-full border-2 border-white dark:border-[#0d0520] ${
                activeWorldNum === 1 ? 'bg-purple-500' :
                activeWorldNum === 2 ? 'bg-emerald-500' :
                activeWorldNum === 3 ? 'bg-sky-500' :
                activeWorldNum === 4 ? 'bg-rose-500' : 'bg-amber-400'
              }`} />
            </div>
            <div className="hidden sm:block">
              <h1 className="text-base font-black text-slate-900 dark:text-white leading-tight tracking-tight">தமிழொலி</h1>
              <p className="text-[9px] text-slate-400 dark:text-slate-500 font-semibold uppercase tracking-widest leading-tight">Tamil Learning</p>
            </div>
          </div>

          {/* ── COL 2: Center Nav (md+) ── */}
          <nav className="hidden md:flex items-center" aria-label="Main navigation">
            <div className={`flex items-center rounded-2xl p-1 gap-0.5 ${
              darkMode
                ? 'bg-white/5 border border-white/10'
                : 'bg-slate-100 border border-slate-200'
            }`}>
              {[
                { id: 'dashboard', icon: <BarChart2 className="w-[18px] h-[18px]" />, label: TAMIL_UI_DICTIONARY.nav_dashboard, emoji: '📊' },
                { id: 'journey',   icon: <Compass    className="w-[18px] h-[18px]" />, label: TAMIL_UI_DICTIONARY.nav_journey,   emoji: '🧭' },
                { id: 'practice',  icon: <Sparkles   className="w-[18px] h-[18px]" />, label: TAMIL_UI_DICTIONARY.nav_drills,    emoji: '⚡' },
                { id: 'shop',      icon: <User       className="w-[18px] h-[18px]" />, label: TAMIL_UI_DICTIONARY.nav_shop,      emoji: '🛍️' },
                { id: 'admin',     icon: <Settings   className="w-[18px] h-[18px]" />, label: TAMIL_UI_DICTIONARY.nav_admin,     emoji: '⚙️' },
              ].map(tab => (
                <button
                  key={tab.id}
                  aria-current={activeTab === tab.id ? 'page' : undefined}
                  title={tab.label}
                  onClick={() => { playClickSynth(); setActiveTab(tab.id); }}
                  className={`relative flex items-center gap-1.5 px-3 py-2 xl:px-4 rounded-xl text-xs font-bold transition-all duration-200 ${
                    activeTab === tab.id
                      ? 'bg-purple-600 text-white shadow-[0_2px_8px_rgba(124,58,237,0.5)] scale-105'
                      : 'text-slate-500 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white hover:bg-white/70 dark:hover:bg-white/10'
                  }`}
                >
                  {tab.icon}
                  {/* Show label only on xl+ */}
                  <span className="hidden xl:inline whitespace-nowrap">{tab.label}</span>
                </button>
              ))}
            </div>
          </nav>

          {/* ── COL 3: Right — Stats + Avatar + Controls ── */}
          <div className="flex items-center gap-1.5 justify-end">
            {userProfile && (
              <>
                {/* ── Compact stats pill ── */}
                <div className={`flex items-center h-8 rounded-lg overflow-hidden text-xs font-bold border divide-x ${
                  darkMode
                    ? 'bg-white/5 border-white/10 divide-white/10'
                    : 'bg-slate-100 border-slate-200 divide-slate-200'
                }`}>
                  {/* Hearts */}
                  <button
                    onClick={() => setShowNoHeartsModal(true)}
                    className="flex items-center gap-1 px-2 h-full hover:bg-red-500/10 transition-colors"
                    title="Hearts"
                  >
                    <span className="text-sm leading-none">❤️</span>
                    <span className="font-black text-red-500 dark:text-red-400">{userProfile.hearts ?? 0}</span>
                  </button>
                  {/* Coins */}
                  <div className="flex items-center gap-1 px-2 h-full">
                    <span className="text-sm leading-none">🪙</span>
                    <span className="font-black text-amber-600 dark:text-amber-400">{userProfile.coins}</span>
                  </div>
                  {/* Streak */}
                  <div className="hidden sm:flex items-center gap-1 px-2 h-full">
                    <span className="text-sm leading-none">🔥</span>
                    <span className="font-black text-orange-500 dark:text-orange-400">{userProfile.streak}</span>
                  </div>
                </div>

                {/* ── Avatar ── */}
                <button
                  onClick={() => setActiveTab('shop')}
                  className="w-8 h-8 rounded-full border-2 border-slate-200 dark:border-white/20 bg-slate-100 dark:bg-slate-800 flex items-center justify-center overflow-hidden hover:scale-110 hover:border-purple-400 active:scale-95 transition-all duration-200 shadow-sm shrink-0"
                  title="Profile & Shop"
                >
                  <img
                    src={
                      userProfile.avatar_asset === 'student_boy'  ? 'https://cdn.jsdelivr.net/gh/microsoft/fluentui-emoji@main/assets/Boy/Default/3D/boy_3d_default.png' :
                      userProfile.avatar_asset === 'student_girl' ? 'https://cdn.jsdelivr.net/gh/microsoft/fluentui-emoji@main/assets/Girl/Default/3D/girl_3d_default.png' :
                      userProfile.avatar_asset === 'explorer'     ? 'https://cdn.jsdelivr.net/gh/microsoft/fluentui-emoji@main/assets/Detective/Default/3D/detective_3d_default.png' :
                      'https://cdn.jsdelivr.net/gh/microsoft/fluentui-emoji@main/assets/Ninja/Default/3D/ninja_3d_default.png'
                    }
                    className="w-full h-full object-contain p-0.5"
                    alt="avatar"
                  />
                </button>

                {/* ── Theme toggle ── */}
                <button
                  onClick={() => setDarkMode(!darkMode)}
                  className={`w-8 h-8 rounded-lg flex items-center justify-center transition-all duration-200 border hover:scale-110 active:scale-95 shrink-0 ${
                    darkMode
                      ? 'bg-slate-800 border-white/15 text-yellow-300 hover:bg-slate-700'
                      : 'bg-slate-100 border-slate-200 text-slate-500 hover:bg-slate-200'
                  }`}
                  title={darkMode ? 'Light mode' : 'Dark mode'}
                >
                  {darkMode ? <Sun className="w-3.5 h-3.5" /> : <Moon className="w-3.5 h-3.5" />}
                </button>
              </>
            )}
          </div>

        </div>
      </div>

      {/* ===== MOBILE BOTTOM TAB BAR ===== */}
      <nav className="md:hidden fixed bottom-0 left-0 right-0 z-40 bg-white/95 dark:bg-[#0d0520]/95 backdrop-blur-xl border-t border-slate-200 dark:border-white/10 shadow-[0_-8px_24px_rgba(0,0,0,0.1)] flex safe-area-inset-bottom">
        {[
          { id: 'dashboard', icon: <BarChart2 className="w-5 h-5" />, label: 'பலகை'   },
          { id: 'journey',   icon: <Compass    className="w-5 h-5" />, label: 'பயணம்'  },
          { id: 'practice',  icon: <Sparkles   className="w-5 h-5" />, label: 'பயிற்சி' },
          { id: 'shop',      icon: <User       className="w-5 h-5" />, label: 'கடை'    },
          { id: 'admin',     icon: <Settings   className="w-5 h-5" />, label: 'அமைவு'  },
        ].map(tab => (
          <button
            key={tab.id}
            aria-current={activeTab === tab.id ? 'page' : undefined}
            onClick={() => { playClickSynth(); setActiveTab(tab.id); }}
            className={`flex-1 flex flex-col items-center justify-center gap-1 py-2.5 text-[10px] font-bold transition-all duration-200 ${
              activeTab === tab.id
                ? 'text-purple-600 dark:text-purple-400'
                : 'text-slate-400 dark:text-slate-500 hover:text-slate-600 dark:hover:text-slate-300'
            }`}
          >
            <div className={`flex items-center justify-center w-8 h-8 rounded-2xl transition-all duration-200 ${
              activeTab === tab.id
                ? 'bg-purple-100 dark:bg-purple-900/50 shadow-[0_2px_8px_rgba(124,58,237,0.3)] scale-110'
                : ''
            }`}>
              {tab.icon}
            </div>
            <span className="leading-none">{tab.label}</span>
          </button>
        ))}
      </nav>


      {/* MAIN CONTAINER */}
      <main className="flex-grow max-w-6xl mx-auto px-4 mt-6 w-full pb-24 md:pb-12">
        
        {/* No authentication screen — profile auto-initialized from localStorage */}
        <AnimatePresence mode="wait">

          {/* ================= DASHBOARD SCREEN ================= */}
          {activeTab === 'dashboard' && analytics && (
            <motion.div
              key="dashboard"
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -15 }}
              transition={{ type: "spring", duration: 0.35, bounce: 0.1 }}
              className="space-y-8"
            >
            {/* Section Banner */}
            <div className="relative rounded-3xl overflow-hidden bg-gradient-to-r from-yellow-300 via-orange-300 to-pink-300 dark:from-yellow-900/60 dark:via-orange-900/60 dark:to-pink-900/60 p-5 border-4 border-yellow-500 shadow-[6px_6px_0_0_#d97706] mb-2">
              <div className="balloon-decor" style={{top:'8px',right:'24px'}}>🎈</div>
              <div className="balloon-decor" style={{top:'8px',right:'80px',animationDelay:'0.8s'}}>⭐</div>
              <div className="balloon-decor" style={{top:'8px',right:'140px',animationDelay:'1.4s'}}>🌟</div>
              <div className="flex items-center gap-3">
                <span className="text-4xl animate-wiggle-loop">📊</span>
                <div>
                  <h2 className="text-2xl font-black text-white drop-shadow-sm">என் முன்னேற்றம்</h2>
                  <p className="text-xs text-yellow-100 font-bold">உங்கள் அற்புத பயணத்தை கண்காணியுங்கள்! 🚀</p>
                </div>
              </div>
            </div>
            {/* Header / Profile Summary card */}
            <div className="cartoon-card rainbow-stripe bg-white dark:bg-[#1e1040] p-6 flex flex-col md:flex-row items-center justify-between gap-6">
              <div className="flex items-center gap-4 text-center md:text-left flex-col md:flex-row">
                <div className="w-20 h-20 rounded-full border-4 border-yellow-400 bg-yellow-50 dark:bg-yellow-900/30 flex items-center justify-center p-1.5 overflow-hidden shadow-[3px_3px_0_0_#d97706] animate-bounce-slow">
                  <img 
                    src={
                      userProfile?.avatar_asset === 'student_boy' ? 'https://cdn.jsdelivr.net/gh/microsoft/fluentui-emoji@main/assets/Boy/Default/3D/boy_3d_default.png' :
                      userProfile?.avatar_asset === 'student_girl' ? 'https://cdn.jsdelivr.net/gh/microsoft/fluentui-emoji@main/assets/Girl/Default/3D/girl_3d_default.png' :
                      userProfile?.avatar_asset === 'explorer' ? 'https://cdn.jsdelivr.net/gh/microsoft/fluentui-emoji@main/assets/Detective/Default/3D/detective_3d_default.png' :
                      'https://cdn.jsdelivr.net/gh/microsoft/fluentui-emoji@main/assets/Ninja/Default/3D/ninja_3d_default.png'
                    }
                    className="w-full h-full object-contain"
                    alt="avatar"
                  />
                </div>
                <div>
                  <h2 className="text-3xl font-black text-slate-900 dark:text-white flex items-center gap-2 justify-center md:justify-start">
                    <span>{userProfile?.username || 'மாணவர்'}</span>
                    <span className="text-2xl animate-wiggle-loop">🏆</span>
                  </h2>
                  <p className="text-xs text-purple-600 dark:text-purple-300 font-bold mt-1 uppercase tracking-widest">
                    🌟 தமிழ் ஒலிப் பயணி • நிலை {userProfile?.current_level || 1}
                  </p>
                </div>
              </div>

              {/* Quick stats shelf */}
              <div className="flex flex-wrap justify-center gap-3 text-center">
                <div className="cartoon-card card-yellow bg-yellow-50 dark:bg-yellow-900/20 px-4 py-3 min-w-[90px] hover:scale-105 transition-transform">
                  <span className="block text-lg mb-0.5">🪙</span>
                  <span className="block text-[9px] font-black uppercase text-yellow-600 dark:text-yellow-400">நாணயங்கள்</span>
                  <span className="text-xl font-black">{userProfile?.coins}</span>
                </div>
                <div className="cartoon-card card-purple bg-purple-50 dark:bg-purple-900/20 px-4 py-3 min-w-[90px] hover:scale-105 transition-transform">
                  <span className="block text-lg mb-0.5">⚡</span>
                  <span className="block text-[9px] font-black uppercase text-purple-600 dark:text-purple-400">XP</span>
                  <span className="text-xl font-black">{userProfile?.xp}</span>
                </div>
                <div className="cartoon-card card-orange bg-orange-50 dark:bg-orange-900/20 px-4 py-3 min-w-[90px] hover:scale-105 transition-transform">
                  <span className="block text-lg mb-0.5">🔥</span>
                  <span className="block text-[9px] font-black uppercase text-orange-600 dark:text-orange-400">தொடர்</span>
                  <span className="text-xl font-black">{userProfile?.streak} நாட்</span>
                </div>
              </div>
            </div>

            {/* Recharts Analytics Grid */}
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">

              {/* Overall Progress Circle — fun purple card */}
              <div className="cartoon-card card-purple bg-gradient-to-br from-purple-50 to-pink-50 dark:from-purple-950/40 dark:to-pink-950/40 p-6 flex flex-col items-center justify-between">
                <h3 className="font-black text-base text-purple-700 dark:text-purple-300 flex items-center gap-2 mb-3">
                  <span className="text-xl animate-wiggle-loop">🎯</span> பாட முன்னேற்றம்
                </h3>
                <div className="flex-grow flex flex-col items-center justify-center py-4">
                  <div className="relative w-40 h-40 flex items-center justify-center">
                    {/* Outer glow ring */}
                    <div className="absolute inset-0 rounded-full bg-gradient-to-br from-purple-400/20 to-pink-400/20 animate-pulse" />
                    <svg className="w-full h-full transform -rotate-90">
                      <defs>
                        <linearGradient id="progressGrad" x1="0%" y1="0%" x2="100%" y2="0%">
                          <stop offset="0%" stopColor="#f59e0b" />
                          <stop offset="50%" stopColor="#a855f7" />
                          <stop offset="100%" stopColor="#06b6d4" />
                        </linearGradient>
                      </defs>
                      <circle cx="80" cy="80" r="66" strokeWidth="14" stroke="rgba(0,0,0,0.07)" fill="none"/>
                      <circle cx="80" cy="80" r="66" strokeWidth="14"
                        stroke="url(#progressGrad)"
                        strokeDasharray={415}
                        strokeDashoffset={415 - (415 * (analytics.levels_completed || 0)) / 25}
                        strokeLinecap="round" fill="none"
                        className="transition-all duration-1000"
                      />
                    </svg>
                    <div className="absolute inset-0 flex flex-col items-center justify-center">
                      <span className="text-4xl font-black">{analytics.levels_completed}</span>
                      <span className="text-[10px] text-purple-600 dark:text-purple-300 font-black uppercase">/25 நிலைகள்</span>
                      <span className="text-xl mt-1">🚀</span>
                    </div>
                  </div>
                  <div className="mt-4 bg-purple-100 dark:bg-purple-900/30 rounded-2xl px-4 py-2 border-2 border-purple-300 dark:border-purple-700">
                    <p className="text-xs font-black text-purple-700 dark:text-purple-300 text-center">
                      🌟 {analytics.levels_completed * 4} சொற்கள் கற்றுள்ளீர்கள்!
                    </p>
                  </div>
                </div>
              </div>

              {/* Accuracy Trend Chart */}
              <div className="cartoon-card card-blue bg-gradient-to-br from-sky-50 to-blue-50 dark:from-sky-950/40 dark:to-blue-950/40 p-6 md:col-span-1 lg:col-span-2 flex flex-col">
                <h3 className="font-black text-base text-sky-700 dark:text-sky-300 flex items-center gap-2 mb-4">
                  <span className="text-xl animate-float">📈</span> உச்சரிப்பு பயண வரைபடம்
                  <span className="text-[10px] font-semibold text-sky-500 bg-sky-100 dark:bg-sky-900/40 px-2 py-0.5 rounded-full border border-sky-300 dark:border-sky-700">கடந்த 10 முயற்சிகள்</span>
                </h3>
                <div className="flex-1 w-full">
                  <ResponsiveContainer width="100%" height={180}>
                    <LineChart data={analytics.score_trend || []}>
                      <defs>
                        <linearGradient id="lineGrad" x1="0" y1="0" x2="1" y2="0">
                          <stop offset="0%" stopColor="#06b6d4" />
                          <stop offset="100%" stopColor="#a855f7" />
                        </linearGradient>
                      </defs>
                      <CartesianGrid strokeDasharray="4 4" stroke="#93c5fd" opacity={0.3} />
                      <XAxis dataKey="name" stroke="#64748b" fontSize={10} fontWeight="black" />
                      <YAxis stroke="#64748b" domain={[0, 100]} fontSize={10} fontWeight="black" />
                      <Tooltip contentStyle={{ backgroundColor: '#1e1b4b', border: '3px solid #a855f7', borderRadius: '16px', color: '#fff', fontWeight: 'bold', fontSize: '12px' }} />
                      <Line type="monotone" dataKey="score" stroke="url(#lineGrad)" strokeWidth={5} dot={{ stroke: '#f59e0b', strokeWidth: 4, r: 6, fill: '#fff' }} activeDot={{ r: 8, fill: '#a855f7' }} />
                    </LineChart>
                  </ResponsiveContainer>
                </div>
              </div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">

              {/* Difficult Sounds Bar Chart */}
              <div className="cartoon-card card-red bg-gradient-to-br from-red-50 to-orange-50 dark:from-red-950/40 dark:to-orange-950/40 p-6 flex flex-col">
                <h3 className="font-black text-base text-red-600 dark:text-red-300 flex items-center gap-2 mb-4">
                  <span className="text-xl animate-wiggle-loop">🔥</span> கடினமான ஒலிகள்
                </h3>
                <div className="flex-1 w-full">
                  {analytics.difficult_sounds?.length > 0 ? (
                    <ResponsiveContainer width="100%" height={180}>
                      <BarChart data={analytics.difficult_sounds}>
                        <CartesianGrid strokeDasharray="3 3" stroke="#fca5a5" opacity={0.4} />
                        <XAxis dataKey="sound" stroke="#ef4444" fontSize={13} fontWeight="black" />
                        <YAxis stroke="#ef4444" fontSize={10} fontWeight="black" />
                        <Tooltip contentStyle={{ backgroundColor: '#450a0a', border: '3px solid #ef4444', borderRadius: '16px', color: '#fff', fontWeight: 'bold', fontSize: '12px' }} />
                        <Bar dataKey="errorCount" fill="#f97316" radius={[10, 10, 0, 0]} />
                      </BarChart>
                    </ResponsiveContainer>
                  ) : (
                    <div className="flex-1 flex flex-col items-center justify-center gap-3 py-8">
                      <span className="text-6xl animate-bounce-slow">🎉</span>
                      <p className="text-base font-black text-green-600 dark:text-green-400">பிழைகள் ஏதும் இல்லை!</p>
                      <p className="text-xs font-bold text-slate-500 dark:text-slate-400">உங்கள் தமிழ் உச்சரிப்பு மிகத் துல்லியமாக உள்ளது 🌟</p>
                    </div>
                  )}
                </div>
              </div>

              {/* Badges — big bouncy grid */}
              <div className="cartoon-card card-yellow bg-gradient-to-br from-yellow-50 to-amber-50 dark:from-yellow-950/40 dark:to-amber-950/40 p-6">
                <h3 className="font-black text-base text-amber-700 dark:text-amber-300 flex items-center gap-2 mb-5">
                  <span className="text-xl animate-bounce-slow">🏅</span> சாதனைகள் &amp; பதக்கங்கள்
                </h3>
                <div className="grid grid-cols-3 sm:grid-cols-5 gap-3">
                  {BADGES.map((badge) => {
                    const isUnlocked = (userProfile?.badges || []).includes(badge.key);
                    return (
                      <div
                        key={badge.key}
                        title={badge.description}
                        className={`flex flex-col items-center text-center p-3 rounded-2xl border-3 transition-all ${
                          isUnlocked
                            ? 'border-amber-400 bg-white dark:bg-amber-900/30 shadow-[3px_3px_0_0_#d97706] hover:scale-110 cursor-pointer animate-zoom-bounce'
                            : 'border-slate-200 dark:border-slate-800 opacity-25 grayscale'
                        }`}
                      >
                        <span className={`text-3xl mb-1 block ${isUnlocked ? 'animate-bounce-slow' : ''}`}>{badge.icon}</span>
                        <span className="text-[8px] font-black leading-tight text-slate-800 dark:text-white">{badge.name.replace(' 🏆', '')}</span>
                        {isUnlocked && <span className="text-[7px] text-amber-600 dark:text-amber-400 font-black mt-0.5 animate-pulse">✅ அன்லாக்!</span>}
                      </div>
                    );
                  })}
                </div>
              </div>
            </div>
          </motion.div>
        )}

        {/* ================= PLAY AREA SCREEN ================= */}
        {activeTab === 'play' && currentLevelDetails && (
          <motion.div
            key="play"
            initial={{ opacity: 0, scale: 0.98, y: 15 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.98, y: -15 }}
            transition={{ type: "spring", duration: 0.35, bounce: 0.1 }}
            className="max-w-xl mx-auto space-y-6"
          >
            
            {/* Header info card */}
            <div className="cartoon-card bg-white dark:bg-slate-800 p-4 rounded-2xl flex items-center justify-between shadow-md">
              <button 
                onClick={() => setActiveTab('journey')} 
                className="text-xs font-black text-purple-500 hover:underline flex items-center gap-1 cursor-pointer hover:scale-105 active:scale-95 transition-transform"
              >
                ⬅️ {TAMIL_UI_DICTIONARY.nav_journey}
              </button>
              <div className="text-right">
                <h3 className="font-extrabold text-sm text-slate-800 dark:text-slate-100">{currentLevelDetails.name}</h3>
                <p className="text-[10px] dark:text-slate-400 text-slate-600 font-bold">சொல்: {currentWordIndex + 1} / {currentLevelDetails.words.length}</p>
              </div>
            </div>

            {/* Mascot Bubble inside Level Play Screen */}
            <div className="flex items-center gap-3 bg-white dark:bg-slate-800 p-4 rounded-2xl border-3 border-slate-900 dark:border-white shadow-[3px_3px_0px_0px_#000] animate-pop-in">
              <div className="text-4xl animate-swing shrink-0 select-none hover:animate-rubber cursor-pointer">🦜</div>
              <div className="flex-1 bg-purple-50 dark:bg-slate-900/60 p-3 rounded-xl border border-slate-900/10 dark:border-white/10 relative">
                <div className="absolute left-[-8px] top-4 w-0 h-0 border-t-8 border-t-transparent border-r-8 border-r-slate-900 dark:border-r-white border-b-8 border-b-transparent" />
                <p className="text-xs font-black text-slate-800 dark:text-slate-200 leading-relaxed">
                  {(() => {
                    const activeWord = currentLevelDetails.words[currentWordIndex];
                    if (!activeWord) return "உச்சரிக்கத் தயாராகுங்கள்! 🎯";
                    if (evaluationResult) {
                      if (evaluationResult.accuracy_score >= 90) {
                        return "அற்புதமான உச்சரிப்பு! 🌟 உங்கள் உச்சரிப்பு மிகத் துல்லியமாக உள்ளது! நீங்கள் ஒரு தமிழ் மாஸ்டர்! 🏆";
                      } else if (evaluationResult.accuracy_score >= 60) {
                        return "நல்ல முயற்சி! 👍 உங்கள் உச்சரிப்பு நன்றாக உள்ளது. இன்னும் கொஞ்சம் பயிற்சி செய்தால் 100% பெறலாம்! 💫";
                      } else {
                        return "பரவாயில்லை, மீண்டும் முயற்சிப்போம்! 💪 'ஒலி-பயிற்சி' தளம் சென்று இதழ்களை வளைத்துப் பழகவும். உங்களால் முடியும்! 🎯";
                      }
                    }
                    return `இன்று நாம் '${activeWord.tamil_word}' என்ற சொல்லைப் பழகப் போகிறோம். கவனமாக ஒலியைக் கேட்டு உச்சரியுங்கள்! 👂`;
                  })()}
                </p>
              </div>
            </div>

            {/* Core Word Practice Card */}
            {currentLevelDetails.words[currentWordIndex] && (
              <motion.div 
                key={`word-${currentLevelDetails.words[currentWordIndex].id}`}
                initial={{ opacity: 0, scale: 0.9, y: 30 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                transition={{ type: "spring", stiffness: 120, damping: 14 }}
                className="cartoon-card bg-amber-50 dark:bg-slate-800 p-5 md:p-6 rounded-3xl text-center shadow-xl space-y-4 relative overflow-hidden animate-zoom-bounce"
              >
                <div className="absolute top-0 right-0 p-3 bg-purple-500 text-white border-b-4 border-l-4 border-slate-900 dark:border-white rounded-bl-2xl font-mono text-[10px] font-black">
                  ID: {currentLevelDetails.words[currentWordIndex].id}
                </div>

                {/* SVG Illustration Representation inside glowing portal */}
                <div className="w-28 h-28 mx-auto bg-gradient-to-tr from-slate-900 to-indigo-950 rounded-full flex items-center justify-center p-2.5 border-4 border-purple-500 shadow-[0_0_20px_rgba(168,85,247,0.4)] relative overflow-hidden group hover:animate-trampoline cursor-pointer">
                  <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,rgba(168,85,247,0.2),transparent_70%)] pointer-events-none" />
                  <div className="transition-transform duration-300 group-hover:scale-110 group-hover:rotate-6" dangerouslySetInnerHTML={{ __html: getIllustration(currentLevelDetails.words[currentWordIndex].tamil_word) }} />
                </div>

                {/* Tamil Word */}
                <div>
                  <h2 className="text-4xl md:text-5xl font-black tracking-wider text-slate-900 dark:text-white my-1.5 drop-shadow-sm hover:animate-rubber inline-block cursor-default">
                    {currentLevelDetails.words[currentWordIndex].tamil_word}
                  </h2>
                  <p className="text-lg font-black text-teal-600 dark:text-teal-400 tracking-wide mt-1">
                    {currentLevelDetails.words[currentWordIndex].meaning_en}
                  </p>
                  {currentLevelDetails.words[currentWordIndex].phonetic_hint && (
                    <p className="text-[10px] md:text-xs font-bold text-slate-700 dark:text-slate-300 mt-2 bg-purple-500/10 border border-purple-500/20 py-1 px-3.5 rounded-full inline-flex items-center gap-1.5 justify-center hover:scale-105 transition-transform">
                      <Volume2 className="w-3.5 h-3.5 text-purple-600 dark:text-purple-400" />
                      <span>{currentLevelDetails.words[currentWordIndex].phonetic_hint}</span>
                    </p>
                  )}
                </div>

                {/* Actions: Listen / Record / Keyboard (Horizontal Controller Layout) */}
                <div className="pt-2 flex flex-col items-center justify-center gap-2">
                  <div className="flex items-center justify-center gap-6">
                    {/* Circular Listen Button */}
                    <motion.button 
                      whileHover={{ scale: 1.1, rotate: -5 }}
                      whileTap={{ scale: 0.9 }}
                      onClick={() => playNativeTTS(currentLevelDetails.words[currentWordIndex].tamil_word)}
                      className="w-14 h-14 rounded-full cartoon-btn bg-yellow-400 hover:bg-yellow-300 flex items-center justify-center text-slate-900 cursor-pointer shadow-md"
                      title={TAMIL_UI_DICTIONARY.btn_listen}
                    >
                      <Volume2 className="w-6 h-6 text-purple-700 hover:animate-wiggle-loop" />
                    </motion.button>

                    {/* Circular Microphone Record Button */}
                    <div className="relative flex flex-col items-center">
                      {!recording ? (
                        <motion.button 
                          whileHover={{ scale: 1.15 }}
                          whileTap={{ scale: 0.85 }}
                          onClick={startRecording}
                          disabled={evaluating}
                          className="w-18 h-18 rounded-full bg-gradient-to-tr from-purple-600 to-indigo-600 text-white flex items-center justify-center border-3 border-slate-900 dark:border-white shadow-[0_4px_0px_0px_#0f172a] dark:shadow-[0_4px_0px_0px_#ffffff] cursor-pointer"
                        >
                          <Mic className="w-8 h-8 animate-pulse text-white" />
                        </motion.button>
                      ) : (
                        <div className="relative w-18 h-18 flex items-center justify-center">
                          <div className="absolute inset-0 rounded-full animate-ring-pulse bg-red-400/20 pointer-events-none scale-150" />
                          <div className="absolute inset-0 rounded-full animate-ring-pulse bg-orange-400/10 pointer-events-none scale-125" style={{ animationDelay: '0.6s' }} />
                          <motion.button 
                            animate={{ scale: [1, 1.08, 1] }}
                            transition={{ duration: 0.8, repeat: Infinity, ease: "easeInOut" }}
                            onClick={stopRecording}
                            className="absolute inset-0 rounded-full bg-gradient-to-tr from-red-500 to-orange-500 text-white flex items-center justify-center border-3 border-slate-900 dark:border-white shadow-[0_4px_0px_0px_#0f172a] dark:shadow-[0_4px_0px_0px_#ffffff] pulse-mic cursor-pointer animate-glow z-10"
                          >
                            <Square className="w-7 h-7 text-white fill-white" />
                          </motion.button>
                        </div>
                      )}
                    </div>

                    {/* Circular Keyboard Input Button */}
                    <motion.button
                      whileHover={{ scale: 1.1, rotate: 5 }}
                      whileTap={{ scale: 0.9 }}
                      onClick={handleManualInput}
                      className="w-14 h-14 rounded-full cartoon-btn bg-teal-400 hover:bg-teal-300 flex items-center justify-center text-slate-900 cursor-pointer shadow-md"
                      title="விசைப்பலகை மூலம் உள்ளிடவும் (Type instead)"
                    >
                      <span className="text-xl">⌨️</span>
                    </motion.button>
                  </div>
                  
                  {recording && (
                    <div className="relative flex justify-center items-center gap-1.5 h-10 my-2 px-10">
                      {/* Floating Voice Particles */}
                      {[...Array(6)].map((_, idx) => (
                        <span 
                          key={`vp-${idx}`} 
                          className="absolute text-purple-500 dark:text-yellow-400 font-extrabold text-sm voice-particle pointer-events-none select-none"
                          style={{
                            '--drift-x': `${(idx % 2 === 0 ? 1 : -1) * (20 + idx * 5)}px`,
                            animationDelay: `${idx * 0.2}s`,
                            animationDuration: `${0.8 + idx * 0.1}s`,
                            left: `${45 + (idx % 3) * 5}%`,
                            bottom: '0px'
                          }}
                        >
                          {['🎵', '🎙️', '✨', '💬', '🔊', '🌟'][idx % 6]}
                        </span>
                      ))}
                      {[...Array(6)].map((_, i) => (
                        <div 
                          key={i} 
                          className="w-1.5 bg-purple-500 dark:bg-yellow-400 border border-slate-900 rounded-full animate-bounce"
                          style={{ 
                            height: '100%',
                            animationDuration: `${0.4 + i * 0.12}s`,
                            animationDelay: `${i * 0.08}s` 
                          }}
                        />
                      ))}
                    </div>
                  )}

                  <p className="text-xs text-slate-600 dark:text-slate-400 font-black uppercase tracking-widest mt-1">
                    {recording ? 'பேசுங்கள்...' : 'உச்சரிக்கத் தொடங்க கிளிக் செய்க'}
                  </p>
                </div>

                {/* Evaluating status message */}
                {evaluating && (
                  <div className="py-4 flex flex-col items-center justify-center gap-2 animate-pulse">
                    <RefreshCw className="w-6 h-6 text-purple-500 animate-spin" />
                    <p className="text-xs font-black text-purple-400">{TAMIL_UI_DICTIONARY.btn_evaluate}...</p>
                  </div>
                )}

                {/* ================= RESULTS MODAL INLINE ================= */}
                {evaluationResult && (
                  <motion.div 
                    initial={{ opacity: 0, scale: 0.9, y: 20 }}
                    animate={{ opacity: 1, scale: 1, y: 0 }}
                    transition={{ type: "spring", duration: 0.5, bounce: 0.3 }}
                    className="mt-8 pt-6 border-t-4 border-slate-900 dark:border-white text-center space-y-5"
                  >
                    
                    {/* Score Wheel */}
                    <div className="flex items-center justify-center gap-6">
                      <div className="relative w-24 h-24 flex items-center justify-center animate-zoom-bounce">
                        <svg className="w-full h-full transform -rotate-90">
                          <circle cx="48" cy="48" r="40" strokeWidth="8" stroke="rgba(0,0,0,0.1)" fill="none"/>
                          <circle cx="48" cy="48" r="40" strokeWidth="8" 
                            stroke={evaluationResult.accuracy_score >= 90 ? '#10b981' : evaluationResult.accuracy_score >= 60 ? '#f59e0b' : '#ef4444'}
                            strokeDasharray={251.2}
                            strokeDashoffset={251.2 - (251.2 * evaluationResult.accuracy_score) / 100}
                            strokeLinecap="round" fill="none"
                            className="transition-all duration-1000 ease-out"
                          />
                        </svg>
                        <div className="absolute inset-0 flex flex-col items-center justify-center">
                          <span className="text-2xl font-black font-mono animate-count-up">
                            <AnimatedCounter value={evaluationResult.accuracy_score} />%
                          </span>
                          <span className="text-[9px] dark:text-slate-400 text-slate-600 font-black">துல்லியம்</span>
                        </div>
                      </div>

                      {/* Stars */}
                      <div className="flex flex-col items-start gap-1">
                        <div className="flex gap-2 justify-center text-4xl my-2">
                          {['⭐', '⭐', '⭐'].map((star, idx) => (
                            <motion.span 
                              key={idx} 
                              initial={{ scale: 0, rotate: -45 }}
                              animate={{ 
                                scale: idx < evaluationResult.stars_earned ? 1.25 : 0.45,
                                rotate: idx < evaluationResult.stars_earned ? 0 : -45,
                                opacity: idx < evaluationResult.stars_earned ? 1 : 0.25
                              }}
                              transition={{ type: "spring", stiffness: 150, damping: 10, mass: 0.8, delay: idx * 0.15 }}
                              className={`inline-block cursor-default ${idx < evaluationResult.stars_earned ? 'animate-trampoline drop-shadow-[0_2px_8px_rgba(250,204,21,0.6)]' : ''}`}
                            >
                              {star}
                            </motion.span>
                          ))}
                        </div>
                        <p className="text-xs font-black text-slate-800 dark:text-slate-300 mt-1 uppercase tracking-wider animate-count-up">
                          +{evaluationResult.xp_gained} XP | +{evaluationResult.coins_gained} Coins
                        </p>
                      </div>
                    </div>

                    {/* Speech Errors Highlighter */}
                    <div className={`cartoon-card p-4 bg-white dark:bg-slate-900 border-2 border-slate-900 dark:border-white shadow-[3px_3px_0px_0px_#0f172a] dark:shadow-[3px_3px_0px_0px_#ffffff] ${evaluationResult.accuracy_score < 60 ? 'animate-shake' : 'animate-zoom-bounce'}`}>
                      <p className="text-xs dark:text-slate-400 text-slate-600 font-bold mb-2">நீங்கள் உச்சரித்தது: <span className="font-black text-slate-900 dark:text-slate-100">"{evaluationResult.transcript || 'ஒன்றும் அறியப்படவில்லை'}"</span></p>
                      
                      <p className="text-sm font-black text-purple-500 animate-pulse">{evaluationResult.feedback_tamil}</p>
                      
                      {evaluationResult.pronunciation_details?.mismatches?.length > 0 && (
                        <div className="mt-3 flex items-center justify-center gap-1.5 flex-wrap">
                          <span className="text-xs text-red-500 font-black">கடினமான ஒலிகள்:</span>
                          {evaluationResult.pronunciation_details.mismatches.map((errChar, idx) => (
                            <span key={idx} className="bg-red-500/10 border-2 border-red-500/30 text-red-500 px-2.5 py-0.5 rounded-md text-xs font-black animate-rubber">
                              {errChar}
                            </span>
                          ))}
                        </div>
                      )}
                    </div>

                    {/* Badge alert */}
                    {evaluationResult.new_badges?.length > 0 && (
                      <div className="bg-amber-100 dark:bg-amber-950/20 border-4 border-amber-500 p-3.5 rounded-2xl text-amber-500 text-xs font-black flex items-center gap-3 animate-tada">
                        <Trophy className="w-7 h-7 text-amber-500 shrink-0 animate-bounce" />
                        <div className="text-left">
                          <p className="uppercase text-[9px] tracking-widest">{TAMIL_UI_DICTIONARY.label_new_badge}</p>
                          <p className="text-sm">{evaluationResult.new_badges[0].name}</p>
                        </div>
                      </div>
                    )}

                    {/* Navigation inside Play Area */}
                    <div className="pt-4 flex gap-3">
                      <button 
                        onClick={() => {
                          setEvaluationResult(null);
                        }}
                        className="flex-1 cartoon-btn bg-slate-200 hover:bg-slate-300 py-3 font-black transition-all text-xs text-slate-900 cursor-pointer hover:scale-105 active:scale-95"
                      >
                        {TAMIL_UI_DICTIONARY.btn_retry}
                      </button>

                      {/* Next word button */}
                      {currentWordIndex < currentLevelDetails.words.length - 1 ? (
                        <button 
                          onClick={() => {
                            setCurrentWordIndex(currentWordIndex + 1);
                            setEvaluationResult(null);
                          }}
                          className="flex-1 cartoon-btn bg-purple-500 hover:bg-purple-400 text-white py-3 font-black flex items-center justify-center gap-1.5 transition-all text-xs cursor-pointer hover:scale-105 active:scale-95"
                        >
                          <span>{TAMIL_UI_DICTIONARY.btn_next}</span>
                          <ArrowRight className="w-4 h-4 animate-bounce-horizontal" />
                        </button>
                      ) : (
                        <button 
                          onClick={() => {
                            setActiveTab('journey');
                            fetchLevels();
                          }}
                          className="flex-1 cartoon-btn bg-teal-500 hover:bg-teal-400 text-slate-900 py-3 font-black transition-all text-xs cursor-pointer flex items-center justify-center gap-1.5 hover:scale-105 active:scale-95 animate-tada"
                        >
                          <span>முழுவதும் முடிந்தது!</span>
                          <Trophy className="w-4 h-4 text-slate-900 fill-amber-400 animate-bounce" />
                        </button>
                      )}
                    </div>
                  </motion.div>
                )}

              </motion.div>
            )}
          </motion.div>
        )}

        {/* ================= PRACTICE/DRILLS SCREEN ================= */}
        {activeTab === 'practice' && (
          <motion.div
            key="practice"
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -15 }}
            transition={{ type: "spring", duration: 0.35, bounce: 0.1 }}
            className="max-w-xl mx-auto space-y-6"
          >
            {/* Practice Section Banner */}
            <div className="relative rounded-3xl overflow-hidden bg-gradient-to-r from-purple-400 via-pink-400 to-red-400 dark:from-purple-900/70 dark:via-pink-900/70 dark:to-red-900/70 p-5 border-4 border-purple-500 shadow-[6px_6px_0_0_#7e22ce]">
              <div className="balloon-decor" style={{top:'6px',right:'20px'}}>🎤</div>
              <div className="balloon-decor" style={{top:'6px',right:'70px',animationDelay:'1s'}}>🎵</div>
              <div className="balloon-decor" style={{top:'6px',right:'120px',animationDelay:'0.5s'}}>✨</div>
              <div className="flex items-center gap-3">
                <span className="text-4xl animate-bounce-slow">🎙️</span>
                <div>
                  <h2 className="text-2xl font-black text-white drop-shadow-sm">சிறப்பு ஒலிப் பயிற்சி</h2>
                  <p className="text-xs text-pink-100 font-bold">குரல் பயிற்சி செய்து சாம்பியன் ஆகுங்கள்! 🏅</p>
                </div>
              </div>
            </div>
            
            {!selectedPracticeSound ? (
              <div className="space-y-6">
                <div className="cartoon-card rainbow-stripe bg-white dark:bg-[#1e1040] p-8 text-center space-y-3">
                  <span className="text-5xl animate-float block">🗣️</span>
                  <h2 className="text-3xl font-black text-slate-900 dark:text-white">
                    சிறப்பு ஒலிப் பயிலரங்கம்
                  </h2>
                  <p className="text-sm text-slate-600 dark:text-slate-300 font-bold max-w-md mx-auto">
                    தமிழ் மொழியில் பொதுவாகத் தவறாக உச்சரிக்கப்படும் 'ழ', 'ள', 'ற' ஒலிகளைச் சரியாகப் பயிற்சி செய்ய ஒரு சிறப்புத் தளம்.
                  </p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
                  {/* Card 1: ழ */}
                  <div
                    onClick={() => { setSelectedPracticeSound('ழ'); fetchPracticeDrills('ழ'); }}
                    className="cartoon-card card-purple bg-gradient-to-b from-purple-100 to-purple-50 dark:from-purple-950/50 dark:to-purple-900/30 cursor-pointer text-center p-6 hover:scale-[1.07] transition-all group"
                  >
                    <div className="text-5xl mb-3 group-hover:animate-trampoline select-none">🦜</div>
                    <div className="w-20 h-20 mx-auto rounded-3xl bg-gradient-to-br from-purple-500 to-indigo-600 text-white flex items-center justify-center text-5xl font-black mb-4 border-4 border-slate-900 shadow-[4px_4px_0_0_#4c1d95] group-hover:animate-rubber group-hover:rotate-3 transition-all">
                      ழ
                    </div>
                    <h3 className="font-black text-base text-purple-800 dark:text-purple-200">Retroflex 'zh'</h3>
                    <p className="text-[10px] text-purple-600 dark:text-purple-400 font-bold mt-1">மாம்பழம் • வாழைப்பழம் • மழை</p>
                    <div className="mt-3 bg-purple-500 text-white text-xs font-black px-3 py-1 rounded-full inline-block animate-pulse">தட்டு பயிற்சி! 👆</div>
                  </div>

                  {/* Card 2: ள */}
                  <div
                    onClick={() => { setSelectedPracticeSound('ள'); fetchPracticeDrills('ள'); }}
                    className="cartoon-card card-teal bg-gradient-to-b from-teal-100 to-teal-50 dark:from-teal-950/50 dark:to-teal-900/30 cursor-pointer text-center p-6 hover:scale-[1.07] transition-all group"
                  >
                    <div className="text-5xl mb-3 group-hover:animate-swing select-none">🐢</div>
                    <div className="w-20 h-20 mx-auto rounded-3xl bg-gradient-to-br from-teal-500 to-cyan-600 text-white flex items-center justify-center text-5xl font-black mb-4 border-4 border-slate-900 shadow-[4px_4px_0_0_#134e4a] group-hover:animate-rubber group-hover:rotate-3 transition-all">
                      ள
                    </div>
                    <h3 className="font-black text-base text-teal-800 dark:text-teal-200">Retroflex 'll'</h3>
                    <p className="text-[10px] text-teal-600 dark:text-teal-400 font-bold mt-1">பள்ளி • தக்காளி • விளக்கு</p>
                    <div className="mt-3 bg-teal-500 text-white text-xs font-black px-3 py-1 rounded-full inline-block animate-pulse">தட்டு பயிற்சி! 👆</div>
                  </div>

                  {/* Card 3: ற */}
                  <div
                    onClick={() => { setSelectedPracticeSound('ற'); fetchPracticeDrills('ற'); }}
                    className="cartoon-card card-red bg-gradient-to-b from-rose-100 to-rose-50 dark:from-rose-950/50 dark:to-rose-900/30 cursor-pointer text-center p-6 hover:scale-[1.07] transition-all group"
                  >
                    <div className="text-5xl mb-3 group-hover:animate-rubber select-none">🦁</div>
                    <div className="w-20 h-20 mx-auto rounded-3xl bg-gradient-to-br from-rose-500 to-red-600 text-white flex items-center justify-center text-5xl font-black mb-4 border-4 border-slate-900 shadow-[4px_4px_0_0_#881337] group-hover:animate-rubber group-hover:rotate-3 transition-all">
                      ற
                    </div>
                    <h3 className="font-black text-base text-rose-800 dark:text-rose-200">Alveolar 'rr'</h3>
                    <p className="text-[10px] text-rose-600 dark:text-rose-400 font-bold mt-1">நன்றி • காற்று • பறவை</p>
                    <div className="mt-3 bg-rose-500 text-white text-xs font-black px-3 py-1 rounded-full inline-block animate-pulse">தட்டு பயிற்சி! 👆</div>
                  </div>
                </div>

                <div 
                  onClick={() => {
                    setSelectedPracticeSound('general');
                    fetchPracticeDrills('');
                  }}
                  className="cartoon-card p-4 bg-white dark:bg-slate-800 text-center text-xs font-black text-slate-600 dark:text-slate-400 cursor-pointer hover:border-purple-500 hover:scale-102 active:scale-98 transition-all"
                >
                  பொதுவான உச்சரிப்பு பகுப்பாய்வு பயிற்சி (General AI Analysis)
                </div>
              </div>
            ) : (
              <>
                <div className="cartoon-card bg-white dark:bg-slate-800 p-4 flex items-center justify-between shadow-md">
                  <button 
                    onClick={() => {
                      setSelectedPracticeSound(null);
                      setPracticeDrills(null);
                    }}
                    className="text-xs font-black text-purple-500 hover:underline flex items-center gap-1 cursor-pointer hover:scale-105 active:scale-95 transition-transform"
                  >
                    ⬅️ சிறப்பு ஒலிப் பட்டியல்
                  </button>
                  <span className="text-xs font-black text-teal-500 uppercase tracking-widest">சிறப்புக் கவனம்: {selectedPracticeSound}</span>
                </div>

                {practiceDrills && practiceDrills.drills?.length > 0 ? (
                  <div className="cartoon-card bg-amber-50 dark:bg-slate-800 p-5 md:p-6 text-center shadow-xl space-y-4 relative animate-zoom-bounce">
                    <div className="absolute top-3 left-4 text-xs font-black text-purple-500 animate-pulse">
                      {practiceDrills.message}
                    </div>

                    <div className="w-20 h-20 mx-auto bg-white dark:bg-slate-900 rounded-3xl flex items-center justify-center p-2.5 border-4 border-slate-900 dark:border-white shadow-[2px_2px_0px_0px_#000] hover:scale-110 hover:rotate-6 hover:animate-trampoline transition-all duration-300 cursor-pointer">
                      <div dangerouslySetInnerHTML={{ __html: getIllustration(practiceDrills.drills[practiceIndex].tamil_word) }} />
                    </div>

                    <div>
                      <span className="bg-purple-500 text-white px-3 py-1 rounded-full text-xs font-black border-2 border-slate-900">
                        ஒலி: {practiceDrills.focus_sound}
                      </span>
                      <h2 className="text-4xl md:text-5xl font-black tracking-wider text-slate-900 dark:text-white my-2 hover:animate-rubber inline-block cursor-default">
                        {practiceDrills.drills[practiceIndex].tamil_word}
                      </h2>
                      <p className="text-lg font-black text-teal-600 dark:text-teal-400">{practiceDrills.drills[practiceIndex].meaning_en}</p>
                    </div>

                    {/* Recording interface (Horizontal Controller Layout) */}
                    <div className="pt-2 flex flex-col items-center justify-center gap-2">
                      <div className="flex items-center justify-center gap-6">
                        {/* Circular Listen Button */}
                        <motion.button 
                          whileHover={{ scale: 1.1, rotate: -5 }}
                          whileTap={{ scale: 0.9 }}
                          onClick={() => playNativeTTS(practiceDrills.drills[practiceIndex].tamil_word)}
                          className="w-14 h-14 rounded-full cartoon-btn bg-yellow-400 hover:bg-yellow-300 flex items-center justify-center text-slate-900 cursor-pointer shadow-md"
                          title={TAMIL_UI_DICTIONARY.btn_listen}
                        >
                          <Volume2 className="w-6 h-6 text-purple-700 hover:animate-wiggle-loop" />
                        </motion.button>

                        {/* Circular Microphone Record Button */}
                        <div className="relative flex flex-col items-center">
                          {!recording ? (
                            <motion.button 
                              whileHover={{ scale: 1.15 }}
                              whileTap={{ scale: 0.85 }}
                              onClick={startRecording}
                              disabled={evaluating}
                              className="w-18 h-18 rounded-full bg-gradient-to-tr from-purple-600 to-indigo-600 text-white flex items-center justify-center border-3 border-slate-900 dark:border-white shadow-[0_4px_0px_0px_#0f172a] dark:shadow-[0_4px_0px_0px_#ffffff] cursor-pointer"
                            >
                              <Mic className="w-8 h-8 animate-pulse text-white" />
                            </motion.button>
                          ) : (
                            <motion.button 
                              animate={{ scale: [1, 1.08, 1] }}
                              transition={{ duration: 0.8, repeat: Infinity, ease: "easeInOut" }}
                              onClick={stopRecording}
                              className="w-18 h-18 rounded-full bg-gradient-to-tr from-red-500 to-orange-500 text-white flex items-center justify-center border-3 border-slate-900 dark:border-white shadow-[0_4px_0px_0px_#0f172a] dark:shadow-[0_4px_0px_0px_#ffffff] pulse-mic cursor-pointer animate-glow"
                            >
                              <Square className="w-7 h-7 text-white fill-white" />
                            </motion.button>
                          )}
                        </div>

                        {/* Circular Keyboard Input Button */}
                        <motion.button
                          whileHover={{ scale: 1.1, rotate: 5 }}
                          whileTap={{ scale: 0.9 }}
                          onClick={handleManualInput}
                          className="w-14 h-14 rounded-full cartoon-btn bg-teal-400 hover:bg-teal-300 flex items-center justify-center text-slate-900 cursor-pointer shadow-md"
                          title="விசைப்பலகை மூலம் உள்ளிடவும் (Type instead)"
                        >
                          <span className="text-xl">⌨️</span>
                        </motion.button>
                      </div>
                    </div>

                    {evaluating && (
                      <div className="py-4 flex flex-col items-center justify-center gap-2 animate-pulse">
                        <RefreshCw className="w-5 h-5 text-purple-500 animate-spin" />
                        <p className="text-[11px] font-black text-purple-400">மதிப்பிடு செய்கிறது...</p>
                      </div>
                    )}

                    {evaluationResult && (
                      <div className="mt-6 pt-5 border-t-4 border-slate-900 dark:border-white space-y-4">
                        <div className={`cartoon-card p-4 bg-white dark:bg-slate-900 border-2 border-slate-900 ${evaluationResult.accuracy_score < 60 ? 'animate-shake' : 'animate-zoom-bounce'}`}>
                          <p className="text-xl font-black text-mono text-purple-500 animate-count-up">{evaluationResult.accuracy_score}%</p>
                          <p className="text-sm font-bold text-slate-800 dark:text-slate-200 mt-1">{evaluationResult.feedback_tamil}</p>
                        </div>

                        <div className="flex gap-3">
                          <button 
                            onClick={() => {
                              setEvaluationResult(null);
                            }}
                            className="flex-1 cartoon-btn bg-slate-200 py-3 font-black text-xs text-slate-900 hover:scale-105 active:scale-95 transition-transform"
                          >
                            மீண்டும்
                          </button>

                          {practiceIndex < practiceDrills.drills.length - 1 ? (
                            <button 
                              onClick={() => {
                                  setPracticeIndex(practiceIndex + 1);
                                  setEvaluationResult(null);
                              }}
                              className="flex-1 cartoon-btn bg-purple-500 hover:bg-purple-400 text-white py-3 font-black text-xs flex items-center justify-center gap-1 hover:scale-105 active:scale-95 transition-transform"
                            >
                              அடுத்து <ArrowRight className="w-4 h-4 animate-bounce-horizontal" />
                            </button>
                          ) : (
                            <button 
                              onClick={() => fetchPracticeDrills(selectedPracticeSound || '')}
                              className="flex-1 cartoon-btn bg-teal-500 hover:bg-teal-400 text-slate-900 py-3 font-black text-xs hover:scale-105 active:scale-95 transition-transform animate-tada"
                            >
                              புதிய பயிற்சித் தொகுப்பு! 🔄
                            </button>
                          )}
                        </div>
                      </div>
                    )}
                  </div>
                ) : (
                  <div className="cartoon-card p-12 text-center bg-white dark:bg-slate-800">
                    <RefreshCw className="w-8 h-8 text-purple-500 animate-spin mx-auto mb-3" />
                    <p className="text-sm font-bold">பயிற்சிகள் லோட் செய்யப்படுகிறது...</p>
                  </div>
                )}
              </>
            )}
          </motion.div>
        )}

        {/* ================= MAP JOURNEY ROAD ================= */}
        {activeTab === 'journey' && (
          <motion.div
            key="journey"
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -15 }}
            transition={{ type: "spring", duration: 0.35, bounce: 0.1 }}
            className="space-y-8"
          >
            {/* Journey Section Banner */}
            <div className="relative rounded-3xl overflow-hidden bg-gradient-to-r from-sky-400 via-blue-400 to-indigo-400 dark:from-sky-900/70 dark:via-blue-900/70 dark:to-indigo-900/70 p-5 border-4 border-sky-500 shadow-[6px_6px_0_0_#0369a1]">
              <div className="balloon-decor" style={{top:'6px',right:'20px'}}>🗺️</div>
              <div className="balloon-decor" style={{top:'6px',right:'80px',animationDelay:'1.2s'}}>⭐</div>
              <div className="balloon-decor" style={{top:'6px',right:'140px',animationDelay:'0.6s'}}>🌈</div>
              <div className="flex items-center gap-3">
                <span className="text-4xl animate-float">🚀</span>
                <div>
                  <h2 className="text-2xl font-black text-white drop-shadow-sm">தமிழ் ஒலி இராச்சியம்</h2>
                  <p className="text-xs text-sky-100 font-bold">நிலைகளை வென்று படிகங்களை மீட்டெடுங்கள்! 💎</p>
                </div>
              </div>
            </div>

            {/* Legend card */}
            <div className="cartoon-card rainbow-stripe bg-white dark:bg-[#1e1040] p-6 flex flex-col md:flex-row md:items-center justify-between gap-4">
              <div>
                <h2 className="text-2xl font-black text-slate-900 dark:text-white flex items-center gap-2">
                  <span>🏰</span> Voice Crystal Kingdom
                </h2>
                <p className="text-xs text-sky-600 dark:text-sky-300 font-bold mt-1">
                  ஒவ்வொரு உலகத்திலும் உள்ள 5 நிலைகளை வென்று ஒலிப் படிகங்களை மீட்டு இராச்சியத்திற்கு குரல் கொடுங்கள்!
                </p>
              </div>
              <div className="flex gap-4">
                <div className="flex items-center gap-1.5 bg-cyan-100 dark:bg-cyan-950/20 px-4 py-1.5 rounded-full border-2 border-slate-900 dark:border-white shadow-[2px_2px_0px_0px_#000] text-xs font-black">
                  <span className="w-2.5 h-2.5 rounded-full bg-cyan-400 animate-pulse"></span>
                  <span>{userProfile?.crystals || 0}/5 படிகங்கள்</span>
                </div>
              </div>
            </div>

            {/* Two-Column Layout on larger viewports */}
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-start">
              {/* Left/Main Column: Curriculum World Maps */}
              <div className="lg:col-span-2 space-y-8">

            {/* Curriculum Worlds Maps */}
            {[1, 2, 3, 4, 5].map((worldNum) => {
              const worldLevels = levels.filter(l => l.world_number === worldNum);
              return (
                <div 
                  key={worldNum} 
                  className={`cartoon-card p-6 bg-gradient-to-b ${getWorldGrad(worldNum)} relative overflow-hidden space-y-6`}
                >
                  {/* World Title Header */}
                  <div className="flex items-center justify-between relative border-b-3 border-white/30 dark:border-white/10 pb-4">
                    <div className="flex items-center gap-3">
                      <span className="text-4xl animate-bounce-slow">{getWorldEmoji(worldNum)}</span>
                      <div>
                        <span className="uppercase text-[10px] font-black tracking-widest text-white/80 bg-white/20 dark:bg-white/10 px-2 py-0.5 rounded-full">World {worldNum}</span>
                        <h3 className="text-xl font-black text-slate-900 dark:text-white mt-1">{getWorldName(worldNum)}</h3>
                      </div>
                    </div>
                    {/* Voice Crystal representation */}
                    <div className={`flex items-center gap-1.5 px-3 py-2 rounded-2xl border-3 text-xs font-black shadow-md ${
                      userProfile?.crystals >= worldNum
                        ? 'bg-gradient-to-r from-teal-400 to-cyan-400 border-teal-600 text-teal-900'
                        : 'bg-white/20 dark:bg-white/10 border-white/30 dark:border-white/20 text-white/70'
                    }`}>
                      <Gem className="w-5 h-5" />
                      <span className="flex items-center gap-1">
                        {userProfile?.crystals >= worldNum ? (
                          <>
                            <span>படிகம் மீட்பு</span>
                            <Sparkles className="w-3.5 h-3.5 text-yellow-300 fill-yellow-300 animate-pulse" />
                          </>
                        ) : (
                          <>
                            <span>பூட்டு</span>
                            <Lock className="w-3.5 h-3.5" />
                          </>
                        )}
                      </span>
                    </div>
                  </div>

                  {/* Staggered Zigzag Winding Pathway (Absolute Map Layout) */}
                  <div className="relative w-full max-w-[420px] mx-auto h-[660px] my-4 overflow-visible shrink-0">
                    {/* SVG Connector */}
                    <svg className="absolute inset-0 w-full h-full pointer-events-none z-0 overflow-visible opacity-80 dark:opacity-60" viewBox="0 0 100 100" preserveAspectRatio="none">
                      <path 
                        d={getWorldMapPath(worldNum)} 
                        fill="none" 
                        stroke={getWorldStrokeColor(worldNum)} 
                        strokeWidth="3" 
                        strokeDasharray="4 5" 
                        className="level-connector"
                        strokeLinecap="round"
                      />
                    </svg>

                    {/* Nodes Loop */}
                    {(() => {
                      const activeLevelId = levels.find(l => l.is_unlocked && !l.completed)?.id || 1;
                      return worldLevels.map((lvl, idx) => {
                        const isLocked = !lvl.is_unlocked;
                        const isActive = lvl.id === activeLevelId;
                        const { x, y } = getWorldNodeCoords(worldNum, idx);
                        const mascot = getWorldMascot(worldNum, idx);
                        return (
                          <div 
                            key={lvl.id} 
                            onClick={() => {
                              if (isLocked) {
                                playErrorBuzzSynth();
                                alert("இந்த நிலை பூட்டப்பட்டுள்ளது! முந்தைய நிலையை முடிக்கவும்.");
                              } else {
                                playClickSynth();
                                fetchLevelDetails(lvl.id);
                              }
                            }}
                            style={{ left: `${x}%`, top: `${y}%`, transform: 'translate(-50%, -50%)' }}
                            className={`absolute z-10 w-[8.5rem] md:w-40 p-3 rounded-[1.4rem] flex flex-col items-center text-center cursor-pointer transition-all duration-300 border-[5px] ${
                              isLocked 
                                ? 'bg-slate-200/60 dark:bg-slate-800/60 border-slate-300 dark:border-slate-600 opacity-55 cursor-not-allowed grayscale-[40%]' 
                                : `${getWorldNodeBg(worldNum)} ${getWorldBorderColor(worldNum)} hover:scale-[1.12] hover:-translate-y-1 ${isActive ? 'animate-active-node' : ''}`
                            }`}
                          >
                            {/* Mascot Character — floats above card */}
                            {!isLocked && (
                              <div className="absolute -top-5 -right-3 text-3xl animate-bounce-slow drop-shadow-md z-20" style={{animationDelay: `${idx * 0.3}s`}}>
                                {mascot}
                              </div>
                            )}

                            {/* Stars Shelf */}
                            <div className="flex gap-1.5 mb-2 justify-center">
                              {[0, 1, 2].map((sIdx) => (
                                <span 
                                  key={sIdx} 
                                  className={`text-base transition-all duration-300 ${
                                    sIdx < lvl.stars 
                                      ? 'scale-110 drop-shadow-[0_2px_4px_rgba(250,204,21,0.6)]' 
                                      : 'opacity-25 scale-75'
                                  }`}
                                >
                                  {sIdx < lvl.stars ? '⭐' : '☆'}
                                </span>
                              ))}
                            </div>

                            {/* Node Icon Tile */}
                            <div className="relative mb-2">
                              {isActive && (
                                <span className="absolute -inset-1.5 rounded-2xl bg-yellow-400/40 animate-ping pointer-events-none" />
                              )}
                              {isActive && (
                                <span className="absolute -inset-2.5 rounded-3xl bg-amber-400/20 animate-pulse pointer-events-none" />
                              )}
                              <div className={`w-16 h-16 rounded-2xl flex items-center justify-center border-[3px] border-slate-900/80 dark:border-white/80 transition-transform ${
                                lvl.difficulty === 'Boss' 
                                  ? 'bg-gradient-to-tr from-amber-400 via-orange-400 to-red-400 text-slate-900 font-black animate-float shadow-[0_4px_20px_rgba(251,191,36,0.5)]' 
                                  : isLocked 
                                    ? 'bg-slate-300 dark:bg-slate-600 text-slate-400 dark:text-slate-500' 
                                    : `bg-gradient-to-br ${getWorldNodeColor(worldNum)} text-white font-black shadow-[0_4px_16px_rgba(0,0,0,0.25)]`
                              }`}>
                                {isLocked 
                                  ? <Lock className="w-6 h-6" /> 
                                  : lvl.difficulty === 'Boss' 
                                    ? <Trophy className="w-7 h-7 text-amber-900" /> 
                                    : <span className="text-2xl font-black">{lvl.id}</span>
                                }
                              </div>
                            </div>

                          {/* Level Title */}
                          <h4 className="w-full text-xs font-black text-slate-900 dark:text-white truncate leading-tight px-0.5">
                            {lvl.name}
                          </h4>

                          {/* Badge Pill */}
                          <span className={`text-[9px] uppercase tracking-wider font-black mt-1.5 px-3 py-1 rounded-full border-2 ${
                            lvl.difficulty === 'Boss' 
                              ? 'bg-gradient-to-r from-amber-400 to-orange-400 border-amber-600 text-amber-900' 
                              : isLocked 
                                ? 'bg-slate-200 dark:bg-slate-700 border-slate-300 dark:border-slate-600 text-slate-500 dark:text-slate-400' 
                                : 'bg-white/80 dark:bg-white/20 border-white/50 text-slate-700 dark:text-white/90'
                          }`}>
                            {lvl.difficulty === 'Boss' ? '🏆 பாஸ்!' : isLocked ? '🔒 பூட்டு' : '▶️ விளையாடு!'}
                          </span>
                        </div>
                      );
                    });
                  })()}

                    {/* World Quiz Node */}
                    {(() => {
                      const completed = userProfile?.crystals >= worldNum;
                      const unlocked = !completed && worldLevels.length > 0 && worldLevels.every(l => l.stars > 0);
                      const locked = !completed && !unlocked;
                      const { x, y } = getWorldNodeCoords(worldNum, 5); // Index 5 is World Quiz Node
                      return (
                        <div 
                          onClick={() => {
                            if (completed) {
                              playClickSynth();
                              alert("இந்த உலகத் தேர்வை நீங்கள் ஏற்கனவே வெற்றிகரமாக முடித்துவிட்டீர்கள்! 🏆");
                            } else if (unlocked) {
                              playClickSynth();
                              startWorldQuiz(worldNum);
                            } else {
                              playFailureSynth();
                              alert("இந்த உலகத்தின் அனைத்து 5 நிலைகளையும் முடித்த பின்னரே தேர்வை எழுத முடியும்! 🔒");
                            }
                          }}
                          style={{ left: `${x}%`, top: `${y}%`, transform: 'translate(-50%, -50%)' }}
                          className={`absolute z-10 w-32 md:w-36 p-3 rounded-3xl flex flex-col items-center text-center cursor-pointer transition-all duration-200 hover-wobble border-4 ${
                            locked 
                              ? 'bg-white/40 dark:bg-white/10 border-white/30 dark:border-white/20 opacity-50 cursor-not-allowed backdrop-blur-sm' 
                              : completed
                                ? 'bg-gradient-to-br from-teal-100 to-emerald-100 dark:from-teal-900/40 dark:to-emerald-900/40 border-teal-500 shadow-[4px_4px_0_0_#0f766e] hover:scale-110 backdrop-blur-sm'
                                : 'bg-gradient-to-br from-amber-100 to-yellow-100 dark:from-amber-900/40 dark:to-yellow-900/40 border-amber-500 shadow-[4px_4px_0_0_#d97706] hover:scale-110 backdrop-blur-sm'
                          }`}
                        >
                          <div className="flex items-center gap-1 mb-2">
                            <span className="text-lg animate-pulse">✨</span>
                            <span className="text-[9px] font-black uppercase tracking-wider text-amber-700 dark:text-amber-300">தேர்வு</span>
                            <span className="text-lg animate-pulse">✨</span>
                          </div>

                          {/* Node Icon */}
                          <div className={`w-14 h-14 rounded-2xl flex items-center justify-center mb-2 border-3 border-slate-900 dark:border-white shadow-[3px_3px_0_0_rgba(0,0,0,0.3)] ${
                            completed ? 'bg-gradient-to-tr from-teal-400 to-emerald-500 text-slate-900 font-black' :
                            unlocked ? 'bg-gradient-to-tr from-amber-400 to-orange-500 text-white font-black animate-float' :
                            'bg-slate-200 dark:bg-slate-700 text-slate-400'
                          }`}>
                            {completed ? (
                              <CheckCircle className="w-6 h-6 text-slate-900" />
                            ) : unlocked ? (
                              <Sparkles className="w-6 h-6 text-white animate-pulse" />
                            ) : (
                              <Lock className="w-5 h-5 text-slate-400" />
                            )}
                          </div>

                          <h4 className="w-full text-[11px] md:text-xs font-black text-slate-900 dark:text-white truncate leading-tight px-1">
                            {completed ? 'தேர்வு முடிந்தது!' : 'உலகத் தேர்வு'}
                          </h4>
                          <span className={`text-[8px] uppercase tracking-wider font-black mt-1 px-2 py-0.5 rounded-full ${
                            completed ? 'bg-teal-400 text-teal-900' : locked ? 'bg-slate-200 dark:bg-slate-700 text-slate-500' : 'bg-amber-400 text-amber-900'
                          }`}>
                            {completed ? '🏆 வெற்றி' : locked ? '🔒 பூட்டு' : '⚔️ சவால்'}
                          </span>
                        </div>
                      );
                    })()}
                  </div>
                </div>
              );
            })}
              </div>

              {/* Right Column: Sticky Sidebar containing Quests, Challenges, and Milestone info */}
              <div className="lg:col-span-1 space-y-6 lg:sticky lg:top-28">

                {/* Oli-Kutty Mascot Sidebar Card */}
                <div className="cartoon-card bg-gradient-to-br from-indigo-50 to-purple-50 dark:from-indigo-950/30 dark:to-purple-950/30 p-5 border-4 border-purple-500 shadow-md flex items-start gap-3 relative overflow-hidden group hover:scale-[1.02] transition-transform">
                  <div className="absolute top-0 right-0 w-24 h-24 bg-[radial-gradient(circle_at_50%_50%,rgba(147,51,234,0.1),transparent_70%)] pointer-events-none" />
                  
                  {/* Mascot character */}
                  <div className="text-4xl select-none animate-swing shrink-0 hover:animate-rubber cursor-pointer" title="ஒலி-குட்டி">
                    🦜
                  </div>

                  <div className="flex-1 space-y-1.5 z-10">
                    <h4 className="text-xs font-black text-purple-600 dark:text-purple-400 tracking-widest uppercase">ஒலி-குட்டி (Mascot)</h4>
                    
                    {/* Bubbly dialog */}
                    <div className="relative bg-white dark:bg-slate-900 border-2 border-slate-900 dark:border-white p-3 rounded-2xl shadow-sm">
                      <div className="absolute left-[-8px] top-4 w-0 h-0 border-t-8 border-t-transparent border-r-8 border-r-slate-900 dark:border-r-white border-b-8 border-b-transparent" />
                      <p className="text-[11px] font-black text-slate-850 dark:text-slate-200 leading-relaxed">
                        {(() => {
                          if (!userProfile) return "வணக்கம்! தமிழ் ஒலிப் பயணத்தைத் தொடங்குங்கள்! 🚀";
                          if (userProfile.streak > 0) return `வணக்கம், ${userProfile.username}! உங்கள் தொடர் நாட்கள் ${userProfile.streak}! நீங்கள் மிகச் சிறப்பாகச் செய்கிறீர்கள்! 🔥`;
                          if (userProfile.coins > 200) return `அடடா! உங்களிடம் ${userProfile.coins} நாணயங்கள் உள்ளன! அவதாரக் கடையில் புதிய அவதாரங்களை வாங்கலாம்! 🪙`;
                          if (userProfile.hearts < 3) return "இதயங்கள் குறைவாக உள்ளனவா? கவலைப்படாதீர்கள்! ஒலிப் பயிற்சிக்குச் சென்று எளிதாக இதயங்களை வெல்லலாம்! ❤️";
                          return "வணக்கம்! நான் தான் ஒலி-குட்டி. இன்று நாம் தமிழ் உச்சரிப்புகளைக் கற்று அசத்துவோமா? 🚀";
                        })()}
                      </p>
                    </div>
                  </div>
                </div>
                
                {/* Daily Quest Board Widget (Compact Sidebar version) */}
                <div className="cartoon-card bg-white dark:bg-slate-800 p-5 border-4 border-purple-500 shadow-lg relative overflow-hidden">
                  <div className="absolute top-0 right-0 p-2.5 bg-purple-500 text-white border-b-2 border-l-2 border-slate-900 dark:border-white rounded-bl-xl font-mono text-[8.5px] font-black tracking-widest uppercase animate-pulse">
                    Quest Board
                  </div>
                  <h3 className="text-base font-black text-slate-900 dark:text-white mb-4 flex items-center gap-1.5">
                    <span>🎯 தினசரி சவால்கள்</span>
                  </h3>
                  
                  <div className="space-y-4">
                    {quests.map((q) => {
                      const isComplete = q.current >= q.target;
                      return (
                        <div key={q.id} className="border-2 border-slate-900 dark:border-white p-3.5 rounded-xl flex flex-col justify-between bg-slate-50 dark:bg-slate-900/40 relative shadow-sm hover:scale-[1.03] transition-all duration-300 hover:border-purple-400">
                          <div>
                            <h4 className="text-xs font-black text-slate-800 dark:text-slate-200 leading-snug">{q.title}</h4>
                            <div className="flex items-center justify-between text-[9px] font-bold text-slate-500 dark:text-slate-400 mt-2">
                              <span>முன்னேற்றம் (Progress)</span>
                              <span className="font-mono">{q.current} / {q.target}</span>
                            </div>
                            {/* Progress Bar */}
                            <div className="w-full bg-slate-200 dark:bg-slate-700 h-2 rounded-full border border-slate-900 dark:border-white mt-1 overflow-hidden">
                              <div 
                                className="bg-purple-500 h-full transition-all duration-300"
                                style={{ width: `${(q.current / q.target) * 100}%` }}
                              />
                            </div>
                          </div>
                          
                          <div className="mt-3 flex items-center justify-between gap-1.5">
                            <div className="text-[9px] font-black text-purple-600 dark:text-purple-400 flex items-center gap-0.5 shrink-0">
                              <span>⚡ {q.rewardXp} XP</span>
                              <span>•</span>
                              <span>🪙 {q.rewardCoins}</span>
                            </div>
                            
                            {q.claimed ? (
                              <span className="text-[10px] text-teal-600 dark:text-teal-400 font-black flex items-center gap-0.5 animate-zoom-bounce">
                                <span>பெறப்பட்டது</span>
                                <span>✅</span>
                              </span>
                            ) : isComplete ? (
                              <button 
                                onClick={() => claimQuestReward(q.id)}
                                className="cartoon-btn bg-yellow-400 hover:bg-yellow-300 px-2 py-0.5 text-[9px] font-black text-slate-900 cursor-pointer animate-tada"
                              >
                                சவாலை முடி! 🪙
                              </button>
                            ) : (
                              <span className="text-[8.5px] text-slate-400 font-extrabold uppercase tracking-wider">
                                சவாலில்...
                              </span>
                            )}
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </div>

                {/* Daily Challenge Card (Compact Sidebar version) */}
                <div className="cartoon-card bg-white dark:bg-slate-800 p-5 border-4 border-teal-500 shadow-md flex flex-col gap-3.5 hover:scale-[1.02] transition-transform">
                  <div className="flex items-center gap-3">
                    <div className="p-2 bg-teal-500 text-slate-900 rounded-xl border-2 border-slate-900 shadow-[1.5px_1.5px_0px_0px_#000] shrink-0 h-10 w-10 flex items-center justify-center">
                      <Sparkles className="w-5 h-5 text-slate-900 fill-slate-900 animate-sparkle-rotate" />
                    </div>
                    <div>
                      <span className="bg-teal-100 border border-teal-400 text-teal-700 px-2 py-0.5 rounded-md text-[8px] font-black uppercase tracking-widest flex items-center gap-0.5 w-fit">
                        <span>தினசரி சவால்!</span>
                        <Flame className="w-3 h-3 text-orange-500 fill-orange-500 animate-heartbeat" />
                      </span>
                      <h3 className="text-sm font-black text-slate-900 dark:text-white mt-0.5">வார்த்தை: தமிழ்நாடு</h3>
                      <p className="text-[9.5px] dark:text-slate-400 text-slate-500 font-bold leading-normal mt-0.5">
                        இன்றைய சவாலை முடித்து +30 XP போனஸ் பெறுங்கள்.
                      </p>
                    </div>
                  </div>
                  <button 
                    onClick={() => { playClickSynth(); startCustomChallenge('தமிழ்நாடு', 'Tamil Nadu', 'த-மி-ழ்-நா-டு', 20); }}
                    className="w-full cartoon-btn bg-teal-500 hover:bg-teal-400 text-slate-900 font-black py-2 px-3 text-xs whitespace-nowrap active:scale-95 hover:scale-105 transition-all shadow cursor-pointer flex items-center gap-1.5 justify-center"
                  >
                    <span>தொடங்கு</span>
                    <Play className="w-3.5 h-3.5 fill-slate-900" />
                  </button>
                </div>

                {/* Project Milestone Card (Compact Sidebar version) */}
                <div className="cartoon-card bg-white dark:bg-slate-800 p-5 border-4 border-purple-500 shadow-md flex gap-3 hover:scale-[1.02] transition-transform">
                  <div className="p-2 bg-purple-500 text-white rounded-xl border-2 border-slate-900 shadow-[1.5px_1.5px_0px_0px_#000] shrink-0 h-10 w-10 flex items-center justify-center">
                    <Flame className="w-5 h-5 animate-heartbeat text-white fill-white" />
                  </div>
                  <div>
                    <span className="bg-purple-100 border border-purple-400 text-purple-700 px-2 py-0.5 rounded-md text-[8px] font-black uppercase tracking-widest">
                      ஒலி இலக்கு மைல்கல் 📅
                    </span>
                    <h3 className="text-xs font-black text-slate-900 dark:text-white mt-1">இலக்கு நாள்: ஜூன் 13, 2026</h3>
                    <p className="text-[9.5px] dark:text-slate-400 text-slate-500 font-bold mt-0.5 leading-normal">
                      ஒலிப் படிகங்களை மீட்பதற்கான இறுதி இலக்கு நாள். உங்களின் தினசரிப் பயிற்சியைத் தொடர்ந்து செய்து பதக்கங்களை வெல்லுங்கள்!
                    </p>
                  </div>
                </div>

              </div>
            </div>
          </motion.div>
        )}

        {/* ================= AVATAR SHOP SCREEN ================= */}
        {activeTab === 'shop' && (
          <motion.div
            key="shop"
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -15 }}
            transition={{ type: "spring", duration: 0.35, bounce: 0.1 }}
            className="space-y-8"
          >
            {/* Shop Section Banner */}
            <div className="relative rounded-3xl overflow-hidden bg-gradient-to-r from-green-400 via-teal-400 to-cyan-400 dark:from-green-900/70 dark:via-teal-900/70 dark:to-cyan-900/70 p-5 border-4 border-green-500 shadow-[6px_6px_0_0_#15803d]">
              <div className="balloon-decor" style={{top:'6px',right:'20px'}}>🛍️</div>
              <div className="balloon-decor" style={{top:'6px',right:'80px',animationDelay:'0.7s'}}>🎁</div>
              <div className="balloon-decor" style={{top:'6px',right:'140px',animationDelay:'1.3s'}}>✨</div>
              <div className="flex items-center gap-3">
                <span className="text-4xl animate-bounce-slow">🏪</span>
                <div>
                  <h2 className="text-2xl font-black text-white drop-shadow-sm">அவதாரக் கடை</h2>
                  <p className="text-xs text-green-100 font-bold">நாணயங்கள் செலவழித்து பரிசுகள் பெறுங்கள்! 🪙</p>
                </div>
              </div>
            </div>
            <div className="cartoon-card rainbow-stripe bg-white dark:bg-[#1e1040] p-6 flex flex-col sm:flex-row items-center justify-between gap-4 text-center sm:text-left">
              <div>
                <h2 className="text-2xl font-black text-slate-900 dark:text-white flex items-center gap-2">
                  <span>🎭</span> Avatar Shop
                </h2>
                <p className="text-xs text-green-600 dark:text-green-300 font-bold mt-1">
                  உங்களின் நாணயங்களைச் செலுத்தி புதிய அவதாரங்களை அன்லாக் செய்யுங்கள்.
                </p>
              </div>
              <div className="cartoon-card card-yellow bg-yellow-50 dark:bg-yellow-900/20 flex items-center gap-2 px-4 py-2 text-sm font-black">
                <img src="https://cdn.jsdelivr.net/gh/microsoft/fluentui-emoji@main/assets/Coin/3D/coin_3d.png" className="w-5 h-5 object-contain" alt="coins" />
                <span>{userProfile?.coins}</span>
              </div>
            </div>

            {/* Bubbly Booster Shop Section */}
            <div className="space-y-5 animate-pop-in">

              {/* Mystery Chest — Premium Full-Width Hero Card */}
              <div className="relative cartoon-card overflow-hidden border-4 border-amber-500 dark:border-amber-400 shadow-[6px_6px_0px_0px_#d97706]">
                {/* Animated gradient background */}
                <div className="absolute inset-0 bg-gradient-to-br from-amber-400/20 via-orange-300/10 to-purple-500/20 dark:from-amber-900/40 dark:via-orange-900/20 dark:to-purple-900/40 pointer-events-none" />
                <div className="absolute top-0 right-0 w-48 h-48 bg-[radial-gradient(circle_at_80%_20%,rgba(251,191,36,0.25),transparent_60%)] pointer-events-none" />

                {/* Badge */}
                <div className="absolute top-0 left-0 bg-amber-500 text-white text-[9px] font-black uppercase tracking-widest px-3 py-1 rounded-br-xl border-b-2 border-r-2 border-slate-900">
                  🎁 Mystery Chest
                </div>

                <div className="relative p-6 pt-8 flex flex-col md:flex-row items-center gap-6">
                  {/* Chest image with glow */}
                  <div className="flex-shrink-0 flex flex-col items-center gap-2">
                    <div className="relative w-28 h-28 flex items-center justify-center">
                      <div className="absolute inset-0 rounded-full bg-amber-400/30 animate-ping" style={{ animationDuration: '2s' }} />
                      <div className="absolute inset-2 rounded-full bg-amber-400/20 animate-pulse" />
                      <div className="relative z-10 animate-float">
                        <img
                          src="https://cdn.jsdelivr.net/gh/microsoft/fluentui-emoji@main/assets/Wrapped%20gift/3D/wrapped_gift_3d.png"
                          className="w-24 h-24 object-contain drop-shadow-2xl"
                          alt="mystery chest"
                        />
                      </div>
                    </div>
                    <span className="text-[9px] font-black uppercase tracking-widest text-amber-600 dark:text-amber-400 bg-amber-100 dark:bg-amber-900/40 px-2 py-0.5 rounded-full border border-amber-300 dark:border-amber-700">
                      ✨ Random Reward
                    </span>
                  </div>

                  {/* Info and rewards */}
                  <div className="flex-1 space-y-3 text-center md:text-left">
                    <div>
                      <h3 className="text-2xl font-black text-slate-900 dark:text-white leading-tight">
                        அதிசயப் புதிர் பெட்டி
                      </h3>
                      <p className="text-xs text-slate-500 dark:text-slate-400 font-semibold mt-1">
                        திற! உள்ளே என்ன இருக்கிறதோ அது உங்களுக்கே!
                      </p>
                    </div>

                    {/* Possible rewards preview */}
                    <div className="flex items-center justify-center md:justify-start gap-2 flex-wrap">
                      <span className="text-[10px] font-black text-slate-600 dark:text-slate-400 uppercase tracking-wide">சாத்தியமான பரிசுகள்:</span>
                      <div className="flex gap-2">
                        {/* XP pill */}
                        <div className="flex items-center gap-1.5 bg-purple-100 dark:bg-purple-900/40 border border-purple-300 dark:border-purple-700 px-2.5 py-1 rounded-full text-[11px] font-black text-purple-700 dark:text-purple-300">
                          <img src="https://cdn.jsdelivr.net/gh/microsoft/fluentui-emoji@main/assets/High%20voltage/3D/high_voltage_3d.png" className="w-4 h-4 object-contain" alt="xp" />
                          <span>+50–150 XP</span>
                        </div>
                        {/* Hearts pill */}
                        <div className="flex items-center gap-1.5 bg-red-100 dark:bg-red-900/40 border border-red-300 dark:border-red-700 px-2.5 py-1 rounded-full text-[11px] font-black text-red-600 dark:text-red-300">
                          <img src="https://cdn.jsdelivr.net/gh/microsoft/fluentui-emoji@main/assets/Red%20heart/3D/red_heart_3d.png" className="w-4 h-4 object-contain" alt="hearts" />
                          <span>+1–3 இதயம்</span>
                        </div>
                        {/* Crystals pill */}
                        <div className="flex items-center gap-1.5 bg-cyan-100 dark:bg-cyan-900/40 border border-cyan-300 dark:border-cyan-700 px-2.5 py-1 rounded-full text-[11px] font-black text-cyan-700 dark:text-cyan-300">
                          <img src="https://cdn.jsdelivr.net/gh/microsoft/fluentui-emoji@main/assets/Gem%20stone/3D/gem_stone_3d.png" className="w-4 h-4 object-contain" alt="crystals" />
                          <span>+1–2 படிகம்</span>
                        </div>
                      </div>
                    </div>

                    {/* Action row */}
                    <div className="flex flex-col sm:flex-row items-center gap-3 pt-1">
                      <button
                        onClick={() => {
                          if ((userProfile?.coins || 0) < 100) {
                            playErrorBuzzSynth();
                            alert("நாணயங்கள் போதுமான அளவு இல்லை.");
                            return;
                          }
                          playCoinSynth();
                          setOpeningChest(true);
                          
                          // Play rattle sequence during the shaking animation
                          playRattleSynth();
                          setTimeout(() => playRattleSynth(), 450);
                          setTimeout(() => playRattleSynth(), 900);
                          setTimeout(() => playRattleSynth(), 1350);

                          setTimeout(() => {
                            const res = store.buyMysteryChest(100);
                            if (res.success) {
                              setUserProfile(res.profile);
                              setOpenedChestReward(res.reward);
                              playSuccessSynth();
                              confetti({ particleCount: 120, spread: 80, origin: { y: 0.5 } });
                            } else {
                              playErrorBuzzSynth();
                              alert(res.message);
                            }
                            setOpeningChest(false);
                          }, 1800);
                        }}
                        disabled={openingChest || (userProfile?.coins || 0) < 100}
                        className={`cartoon-btn py-3 px-6 font-black text-sm flex items-center gap-2 cursor-pointer whitespace-nowrap transition-transform hover:scale-105 active:scale-95 ${
                          (userProfile?.coins || 0) < 100
                            ? 'bg-slate-200 dark:bg-slate-700 border-slate-400 text-slate-400 cursor-not-allowed shadow-none'
                            : 'bg-gradient-to-r from-amber-400 to-orange-400 text-slate-900 hover:from-amber-300 hover:to-orange-300 shadow-[3px_3px_0px_0px_#d97706]'
                        }`}
                      >
                        {openingChest ? (
                          <>
                            <RefreshCw className="w-4 h-4 animate-spin" />
                            <span>திறக்கிறது...</span>
                          </>
                        ) : (
                          <>
                            <img src="https://cdn.jsdelivr.net/gh/microsoft/fluentui-emoji@main/assets/Coin/3D/coin_3d.png" className="w-5 h-5 object-contain" alt="coins" />
                            <span>100 நாணயங்கள் செலுத்தி திற!</span>
                          </>
                        )}
                      </button>

                      {(userProfile?.coins || 0) < 100 && (
                        <p className="text-[10px] text-red-500 font-bold">
                          ⚠️ {100 - (userProfile?.coins || 0)} நாணயங்கள் குறைவாக உள்ளன
                        </p>
                      )}
                    </div>
                  </div>
                </div>
              </div>

              {/* Hearts Refill — Smaller horizontal card */}
              <div className="cartoon-card bg-white dark:bg-slate-800 border-4 border-red-400 dark:border-red-500 shadow-[4px_4px_0px_0px_#ef4444] p-5 flex flex-col sm:flex-row items-center justify-between gap-4">
                <div className="flex items-center gap-4">
                  <div className="w-14 h-14 rounded-2xl bg-red-100 dark:bg-red-950/30 flex items-center justify-center border-2 border-slate-900 dark:border-white shrink-0">
                    <img
                      src="https://cdn.jsdelivr.net/gh/microsoft/fluentui-emoji@main/assets/Red%20heart/3D/red_heart_3d.png"
                      className="w-10 h-10 object-contain animate-pulse"
                      alt="hearts refill"
                    />
                  </div>
                  <div>
                    <h4 className="font-black text-base text-slate-900 dark:text-white flex items-center gap-2">
                      இதயங்கள் முழு நிரப்புதல்
                      <span className="text-[9px] bg-red-500 text-white px-2 py-0.5 rounded-full font-bold uppercase tracking-wide">Booster</span>
                    </h4>
                    <p className="text-xs text-slate-500 dark:text-slate-400 font-semibold mt-0.5">
                      உங்கள் இதயங்களை உடனே <span className="text-red-500 font-black">5 ❤️</span> ஆக நிரப்பவும்
                    </p>
                    {/* Heart bars */}
                    <div className="flex gap-1 mt-1.5">
                      {[1,2,3,4,5].map(i => (
                        <span key={i} className={`text-sm ${i <= (userProfile?.hearts || 0) ? 'opacity-100' : 'opacity-20'}`}>❤️</span>
                      ))}
                    </div>
                  </div>
                </div>

                <button
                  onClick={() => {
                    if ((userProfile?.hearts || 0) >= 5) {
                      playErrorBuzzSynth();
                      alert("உங்கள் இதயங்கள் ஏற்கனவே முழுமையாக உள்ளன!");
                      return;
                    }
                    const res = store.refillHearts(50);
                    if (res.success) {
                      setUserProfile(res.profile);
                      playCoinSynth();
                      confetti({ particleCount: 60, spread: 70, origin: { y: 0.8 } });
                    } else {
                      playErrorBuzzSynth();
                      alert(res.message);
                    }
                  }}
                  disabled={(userProfile?.hearts || 0) >= 5}
                  className={`cartoon-btn px-5 py-2.5 text-xs font-black flex items-center gap-1.5 whitespace-nowrap shrink-0 ${
                    (userProfile?.hearts || 0) >= 5
                      ? 'bg-slate-200 dark:bg-slate-700 border-slate-400 text-slate-400 cursor-not-allowed shadow-none'
                      : 'bg-red-500 text-white hover:bg-red-400 cursor-pointer'
                  }`}
                >
                  <Coins className="w-3.5 h-3.5" />
                  <span>50 நாணயங்கள்</span>
                </button>
              </div>

            </div>


            {/* Shop Cards Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-6">
              {shopAvatars.map((av) => {
                const isEquipped = userProfile?.avatar_id === av.id;
                return (
                  <div key={av.id} className="cartoon-card p-6 text-center flex flex-col justify-between space-y-4">
                    <div className="w-20 h-20 mx-auto rounded-full bg-slate-100 dark:bg-slate-900 flex items-center justify-center p-1.5 border-4 border-slate-900 dark:border-white shadow-[2px_2px_0px_0px_#000] overflow-hidden">
                      <img 
                        src={
                          av.asset_name === 'student_boy' ? 'https://cdn.jsdelivr.net/gh/microsoft/fluentui-emoji@main/assets/Boy/Default/3D/boy_3d_default.png' :
                          av.asset_name === 'student_girl' ? 'https://cdn.jsdelivr.net/gh/microsoft/fluentui-emoji@main/assets/Girl/Default/3D/girl_3d_default.png' :
                          av.asset_name === 'explorer' ? 'https://cdn.jsdelivr.net/gh/microsoft/fluentui-emoji@main/assets/Detective/Default/3D/detective_3d_default.png' :
                          'https://cdn.jsdelivr.net/gh/microsoft/fluentui-emoji@main/assets/Ninja/Default/3D/ninja_3d_default.png'
                        }
                        className="w-full h-full object-contain"
                        alt={av.name}
                      />
                    </div>

                    <div>
                      <h3 className="font-black text-base text-slate-900 dark:text-white">{av.name}</h3>
                      <p className="text-xs text-slate-500 dark:text-slate-400 font-semibold mt-1 leading-snug">{av.description}</p>
                    </div>

                    <div className="pt-2">
                      {av.is_unlocked ? (
                        isEquipped ? (
                          <button disabled className="w-full bg-teal-100 border-2 border-teal-500 text-teal-700 text-xs py-2 rounded-xl font-bold flex items-center justify-center gap-1.5">
                            <span>அணிந்துள்ளார்</span>
                            <CheckCircle className="w-3.5 h-3.5 text-teal-600" />
                          </button>
                        ) : (
                          <button 
                            onClick={() => handleEquipAvatar(av.id)}
                            className="w-full cartoon-btn bg-slate-200 hover:bg-slate-300 text-xs py-2 rounded-xl font-black cursor-pointer text-slate-800 flex items-center justify-center gap-1.5"
                          >
                            <span>அணிந்துகொள்</span>
                            <User className="w-3.5 h-3.5 text-slate-800" />
                          </button>
                        )
                      ) : (
                        <button 
                          onClick={() => handleBuyAvatar(av.id)}
                          className="w-full cartoon-btn bg-amber-400 hover:bg-amber-300 text-slate-900 text-xs py-2 rounded-xl font-black flex items-center justify-center gap-1.5 cursor-pointer"
                        >
                          <Coins className="w-3.5 h-3.5" />
                          <span>வாங்க {av.cost_coins}</span>
                        </button>
                      )}
                    </div>
                  </div>
                );
              })}
            </div>
          </motion.div>
        )}



        {/* ================= ADMIN MANAGEMENT SCREEN ================= */}
        {activeTab === 'admin' && (
          <motion.div
            key="admin"
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -15 }}
            transition={{ type: "spring", duration: 0.35, bounce: 0.1 }}
            className="space-y-8"
          >
            <div className="cartoon-card bg-white dark:bg-slate-800 p-6 shadow-md">
              <h2 className="text-2xl font-black text-slate-900 dark:text-white">
                பாடத்திட்டம் & வகுப்பறை மேலாண்மை
              </h2>
              <p className="text-xs dark:text-slate-400 text-slate-600 font-bold mt-1">
                நிர்வாகிகள் புதிய சொற்களைச் சேர்க்க மற்றும் மாணவர்களின் விவரங்களைக் கண்காணிக்க.
              </p>
            </div>

            {/* Admin forms */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              
              {/* Form: Add Word */}
              <div className="cartoon-card bg-white dark:bg-slate-800 p-6 md:col-span-1 space-y-4">
                <h3 className="font-black text-sm text-slate-900 dark:text-white uppercase tracking-wider">புதிய சொல் சேர்</h3>
                <form onSubmit={handleAddWord} className="space-y-4">
                  <div>
                    <label className="block text-[10px] font-black text-slate-500 uppercase mb-1">நிலை (Level)</label>
                    <select 
                      value={newWordLevel} 
                      onChange={(e) => setNewWordLevel(e.target.value)}
                      className="w-full bg-white dark:bg-slate-900 border-2 border-slate-900 dark:border-white rounded-xl px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-purple-500"
                    >
                      {Array.from({ length: 25 }, (_, i) => i + 1).map(num => (
                        <option key={num} value={num}>நிலை {num}</option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label className="block text-[10px] font-black text-slate-500 uppercase mb-1">தமிழ் சொல்</label>
                    <input 
                      type="text" 
                      value={newWordTamil} 
                      onChange={(e) => setNewWordTamil(e.target.value)}
                      required
                      placeholder="E.g., குரங்கு"
                      className="w-full bg-white dark:bg-slate-900 border-2 border-slate-900 dark:border-white rounded-xl px-3 py-2 text-sm focus:outline-none"
                    />
                  </div>

                  <div>
                    <label className="block text-[10px] font-black text-slate-500 uppercase mb-1">பொருள் ஆங்கிலத்தில்</label>
                    <input 
                      type="text" 
                      value={newWordMeaning} 
                      onChange={(e) => setNewWordMeaning(e.target.value)}
                      required
                      placeholder="E.g., Monkey"
                      className="w-full bg-white dark:bg-slate-900 border-2 border-slate-900 dark:border-white rounded-xl px-3 py-2 text-sm focus:outline-none"
                    />
                  </div>

                  <div>
                    <label className="block text-[10px] font-black text-slate-500 uppercase mb-1">உச்சரிப்பு குறிப்பு</label>
                    <input 
                      type="text" 
                      value={newWordPhonetic} 
                      onChange={(e) => setNewWordPhonetic(e.target.value)}
                      placeholder="E.g., கு - ர - ங் - கு"
                      className="w-full bg-white dark:bg-slate-900 border-2 border-slate-900 dark:border-white rounded-xl px-3 py-2 text-sm focus:outline-none"
                    />
                  </div>

                  {adminMsg && (
                    <div className="bg-purple-100 border-2 border-purple-500 text-purple-700 p-2.5 rounded-lg text-xs font-bold text-center">
                      {adminMsg}
                    </div>
                  )}

                  <button type="submit" className="w-full cartoon-btn bg-purple-500 text-white font-black py-2.5 text-xs flex items-center justify-center gap-1 cursor-pointer">
                    <Plus className="w-4 h-4" />
                    சேமி 💾
                  </button>
                </form>
              </div>

              {/* Table: Words list */}
              <div className="cartoon-card bg-white dark:bg-slate-800 p-6 md:col-span-2 space-y-4">
                <h3 className="font-black text-sm text-slate-900 dark:text-white uppercase tracking-wider">பாடத்திட்ட சொற்கள்</h3>
                <div className="max-h-96 overflow-y-auto border-2 border-slate-900 rounded-2xl">
                  <table className="w-full text-left border-collapse text-xs">
                    <thead>
                      <tr className="bg-slate-900 border-b-2 border-slate-900 text-slate-100 uppercase">
                        <th className="p-3">நிலை</th>
                        <th className="p-3">தமிழ் சொல்</th>
                        <th className="p-3">பொருள்</th>
                        <th className="p-3 text-center">நீக்கு</th>
                      </tr>
                    </thead>
                    <tbody>
                      {adminCurriculum.map((w) => (
                        <tr key={w.id} className="border-b border-slate-200 dark:border-slate-900 hover:bg-yellow-50/50 dark:hover:bg-slate-900">
                          <td className="p-3 font-black text-purple-600">நிலை {w.level_id}</td>
                          <td className="p-3 font-black text-slate-900 dark:text-slate-100 text-sm">{w.tamil_word}</td>
                          <td className="p-3 text-slate-600 dark:text-slate-400 font-semibold">{w.meaning_en}</td>
                          <td className="p-3 text-center">
                            <button 
                              onClick={() => handleDeleteWord(w.id)}
                              className="text-red-500 hover:text-red-600 p-1 bg-red-500/10 hover:bg-red-500/20 rounded-lg border border-red-500"
                            >
                              <Trash2 className="w-4 h-4" />
                            </button>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            </div>

            {/* Students classroom grid */}
            <div className="cartoon-card bg-white dark:bg-slate-800 p-6 space-y-4">
              <h3 className="font-black text-sm text-slate-900 dark:text-white uppercase tracking-wider">மாணவர் மதிப்பீடுகள்</h3>
              <div className="overflow-x-auto rounded-2xl border-2 border-slate-900">
                <table className="w-full text-left border-collapse text-xs">
                  <thead>
                    <tr className="bg-slate-900 border-b-2 border-slate-900 text-slate-100 uppercase">
                      <th className="p-3">மாணவர் பெயர்</th>
                      <th className="p-3">மின்னஞ்சல்</th>
                      <th className="p-3 text-center">XP</th>
                      <th className="p-3 text-center">நாணயங்கள்</th>
                      <th className="p-3 text-center">தொடர் நாட்கள்</th>
                      <th className="p-3 text-center">சராசரி உச்சரிப்பு</th>
                      <th className="p-3 text-center">படிகங்கள்</th>
                    </tr>
                  </thead>
                  <tbody>
                    {adminStudents.map((s) => (
                      <tr key={s.id} className="border-b border-slate-200 dark:border-slate-900 hover:bg-yellow-50/50 dark:hover:bg-slate-900">
                        <td className="p-3 font-black text-slate-900 dark:text-slate-100 flex items-center gap-1">
                          <User className="w-4 h-4 text-purple-600" />
                          <span>{s.username}</span>
                        </td>
                        <td className="p-3 text-slate-500 dark:text-slate-400 font-semibold">{s.email}</td>
                        <td className="p-3 text-center font-black font-mono">{s.xp}</td>
                        <td className="p-3 text-center font-black text-amber-500 font-mono">{s.coins}</td>
                        <td className="p-3 text-center font-black font-mono text-orange-500">
                          <span className="flex items-center justify-center gap-1">
                            <Flame className="w-3.5 h-3.5 text-orange-500 fill-orange-500" />
                            <span>{s.streak}</span>
                          </span>
                        </td>
                        <td className="p-3 text-center font-black text-teal-600 font-mono">{s.average_score}%</td>
                        <td className="p-3 text-center font-mono text-cyan-500">
                          <span className="flex items-center justify-center gap-1">
                            <Sparkles className="w-3.5 h-3.5 text-cyan-500 fill-cyan-500" />
                            <span>{s.crystals}</span>
                          </span>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </motion.div>
        )}
        </AnimatePresence>

      </main>



      {/* FOOTER */}
      <footer className="py-8 text-center text-[10px] font-black tracking-wider text-slate-500 dark:text-slate-400 uppercase select-none space-y-1.5 border-t border-slate-900/10 dark:border-white/10 mt-12 pt-6">
        <div>© 2026 தமிழொலி - AI-Powered Tamil Pronunciation Adventure</div>
        <div className="text-[9px] text-purple-600 dark:text-purple-400 font-bold tracking-widest">
          Developed by Hare Prasath A P - AI Warriors
        </div>
      </footer>

      {activeQuizWorld !== null && (
        <WorldQuizView
          questions={QUIZ_DATA[`world${activeQuizWorld}`]}
          worldName={getWorldName(activeQuizWorld)}
          worldNum={activeQuizWorld}
          onCancel={() => setActiveQuizWorld(null)}
          onComplete={(score) => handleQuizComplete(activeQuizWorld, score)}
        />
      )}

      {/* Level Complete Celebration Modal */}
      {completedLevelCelebration !== null && (
        <div className="fixed inset-0 bg-slate-950/80 backdrop-blur-sm z-50 flex items-center justify-center p-4">
          <motion.div 
            initial={{ scale: 0.9, y: 20, opacity: 0 }}
            animate={{ scale: 1, y: 0, opacity: 1 }}
            exit={{ scale: 0.9, y: 20, opacity: 0 }}
            className="cartoon-card max-w-sm w-full p-8 text-center bg-white dark:bg-slate-800 space-y-6 shadow-2xl relative"
          >
            <div className="absolute -top-12 left-1/2 transform -translate-x-1/2 w-24 h-24 bg-gradient-to-tr from-yellow-400 to-amber-500 rounded-full flex items-center justify-center border-4 border-slate-900 dark:border-white shadow-lg animate-bounce">
              <Trophy className="w-12 h-12 text-slate-900 fill-slate-900" />
            </div>
            
            <div className="pt-6">
              <span className="bg-purple-100 border border-purple-400 text-purple-700 dark:bg-purple-950/30 dark:border-purple-600 dark:text-purple-300 px-3 py-1 rounded-full text-xs font-black uppercase tracking-widest">
                நிலை {completedLevelCelebration.levelId} முடிந்தது!
              </span>
              <h2 className="text-3xl font-black text-slate-900 dark:text-white mt-3 leading-snug">
                அருமையான உச்சரிப்பு!
              </h2>
              <p className="text-xs text-slate-500 dark:text-slate-400 font-bold mt-1.5">
                நீங்கள் இந்த நிலையின் அனைத்து சொற்களையும் வெற்றிகரமாகப் பழகி முடித்துவிட்டீர்கள்!
              </p>
            </div>

            {/* Stars Shelf */}
            <div className="flex justify-center gap-3 text-4xl py-2">
              {['⭐', '⭐', '⭐'].map((star, idx) => (
                <motion.span 
                  key={idx}
                  initial={{ scale: 0, rotate: -30 }}
                  animate={{ 
                    scale: idx < completedLevelCelebration.stars ? 1.3 : 0.5, 
                    rotate: 0,
                    opacity: idx < completedLevelCelebration.stars ? 1 : 0.2
                  }}
                  transition={{ type: "spring", stiffness: 200, delay: idx * 0.15 }}
                  className="inline-block"
                >
                  {star}
                </motion.span>
              ))}
            </div>

            <div className="bg-yellow-500/10 border-2 border-yellow-500/30 py-3 rounded-2xl">
              <span className="text-sm font-black text-slate-800 dark:text-slate-100 flex items-center justify-center gap-2">
                <span>வெகுமதி:</span>
                <span className="text-amber-500 font-bold flex items-center gap-0.5 animate-pulse">
                  <Flame className="w-4 h-4 fill-orange-500 text-orange-500" /> +50 XP
                </span>
                <span>|</span>
                <span className="text-amber-500 font-bold flex items-center gap-0.5 animate-pulse">
                  🪙 +15 Coins
                </span>
              </span>
            </div>

            <button 
              onClick={() => {
                playClickSynth();
                // Award XP + Coins
                const profile = store.getProfile();
                const updated = store.saveProfile({
                  xp: profile.xp + 50,
                  coins: profile.coins + 15
                });
                setUserProfile(updated);
                fetchLevels();
                setCompletedLevelCelebration(null);
                setActiveTab('journey');
              }}
              className="w-full cartoon-btn bg-purple-500 hover:bg-purple-400 text-white font-black py-3 text-xs flex items-center justify-center gap-2 cursor-pointer shadow active:scale-95"
            >
              <span>பயணத்தைத் தொடர்!</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </motion.div>
        </div>
      )}

      {/* Chest Opening Shaking Modal */}
      {openingChest && (
        <div className="fixed inset-0 bg-slate-950/80 backdrop-blur-sm z-50 flex items-center justify-center p-4">
          <div className="text-center space-y-6">
            <motion.div
              animate={{ 
                x: [0, -14, 14, -14, 14, -14, 14, 0],
                y: [0, -4, 4, -4, 4, -4, 4, 0],
                rotate: [0, -6, 6, -6, 6, -6, 6, 0],
                scale: [1, 1.12, 1.2, 1.2, 1.22, 1.22, 1.15, 1]
              }}
              transition={{ 
                repeat: Infinity, 
                duration: 0.6,
                ease: "easeInOut"
              }}
              className="w-40 h-40 mx-auto"
            >
              <img src="https://cdn.jsdelivr.net/gh/microsoft/fluentui-emoji@main/assets/Wrapped%20gift/3D/wrapped_gift_3d.png" className="w-full h-full object-contain" alt="shaking chest" />
            </motion.div>
            <h2 className="text-2xl font-black text-yellow-400 animate-pulse uppercase tracking-wider">
              புதிர் பெட்டி திறக்கப்படுகிறது...
            </h2>
            <p className="text-xs text-slate-300 font-bold uppercase tracking-widest">
              தங்களுடைய பரிசு தயாராகிறது! 🎁
            </p>
          </div>
        </div>
      )}

      {/* Chest Reward Opened Modal */}
      {openedChestReward !== null && (
        <div className="fixed inset-0 bg-slate-950/85 backdrop-blur-sm z-50 flex items-center justify-center p-4">
          <motion.div 
            initial={{ scale: 0.8, rotate: -5, opacity: 0 }}
            animate={{ scale: 1, rotate: 0, opacity: 1 }}
            className="cartoon-card max-w-sm w-full p-8 text-center bg-white dark:bg-slate-800 space-y-6 shadow-2xl relative animate-tada"
          >
            <div className="relative w-28 h-28 mx-auto flex items-center justify-center">
              {/* Rotating glowing sunburst background */}
              <div className="absolute inset-0 rounded-full bg-gradient-to-tr from-amber-400 to-yellow-300 opacity-30 animate-spin-slow blur-md" />
              <div className="absolute -inset-4 rounded-full bg-yellow-400/20 animate-pulse pointer-events-none" style={{ animationDuration: '2.5s' }} />
              <div className="relative z-10 w-24 h-24 bg-gradient-to-tr from-amber-400 to-orange-500 rounded-full flex items-center justify-center border-4 border-slate-900 dark:border-white shadow-lg animate-bounce">
                {openedChestReward.type === 'xp' ? (
                  <span className="text-4xl animate-bounce-slow">⚡</span>
                ) : openedChestReward.type === 'hearts' ? (
                  <span className="text-4xl animate-pulse">❤️</span>
                ) : (
                  <span className="text-4xl animate-float">💎</span>
                )}
              </div>
            </div>

            <div>
              <span className="bg-purple-100 border border-purple-400 text-purple-700 dark:bg-purple-950/30 dark:border-purple-600 dark:text-purple-300 px-3 py-1 rounded-full text-[10px] font-black uppercase tracking-widest">
                **பெட்டி திறக்கப்பட்டது!** 🎉
              </span>
              <h2 className="text-3xl font-black text-slate-900 dark:text-white mt-3 leading-snug">
                புதிர் பெட்டிப் பரிசு!
              </h2>
              <p className="text-xs text-slate-500 dark:text-slate-400 font-bold mt-1.5">
                உங்களுக்குக் கிடைத்துள்ள அற்புதமான வெகுமதி:
              </p>
            </div>

            <div className="bg-yellow-500/10 border-2 border-yellow-500/30 py-4 rounded-2xl">
              <span className="text-2xl font-black text-yellow-600 dark:text-yellow-400 flex items-center justify-center gap-2">
                {openedChestReward.type === 'xp' && (
                  <>
                    <span>⚡ +{openedChestReward.value} XP</span>
                  </>
                )}
                {openedChestReward.type === 'hearts' && (
                  <>
                    <span>❤️ +{openedChestReward.value} இதயங்கள்</span>
                  </>
                )}
                {openedChestReward.type === 'crystals' && (
                  <>
                    <span>💎 +{openedChestReward.value} படிகங்கள்</span>
                  </>
                )}
              </span>
            </div>

            <button 
              onClick={() => {
                playClickSynth();
                setOpenedChestReward(null);
                fetchProfile();
              }}
              className="w-full cartoon-btn bg-purple-500 hover:bg-purple-400 text-white font-black py-3 text-xs flex items-center justify-center gap-2 cursor-pointer shadow active:scale-95"
            >
              <span>பெற்றுக்கொள்! 👍</span>
            </button>
          </motion.div>
        </div>
      )}

      {/* No Hearts Left Guard Modal */}
      {showNoHeartsModal && (
        <div className="fixed inset-0 bg-slate-950/80 backdrop-blur-sm z-50 flex items-center justify-center p-4">
          <motion.div 
            initial={{ scale: 0.85, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ type: "spring", duration: 0.5 }}
            className="cartoon-card max-w-sm w-full p-8 text-center bg-white dark:bg-slate-800 space-y-6 shadow-2xl relative animate-shake"
          >
            <div className="absolute -top-12 left-1/2 transform -translate-x-1/2 w-24 h-24 bg-red-100 dark:bg-red-950/40 rounded-full flex items-center justify-center border-4 border-slate-900 dark:border-white shadow-lg animate-bounce-slow">
              <img src="https://cdn.jsdelivr.net/gh/microsoft/fluentui-emoji@main/assets/Broken%20heart/3D/broken_heart_3d.png" className="w-14 h-14 object-contain" alt="broken heart" />
            </div>

            <div className="pt-6">
              <span className="bg-red-100 border border-red-400 text-red-700 dark:bg-red-950/30 dark:border-red-600 dark:text-red-300 px-3 py-1 rounded-full text-xs font-black uppercase tracking-widest">
                இதயங்கள் இல்லை!
              </span>
              <h2 className="text-2xl font-black text-slate-900 dark:text-white mt-3 leading-snug">
                உச்சரிக்க இதயம் தேவை!
              </h2>
              <p className="text-xs text-slate-500 dark:text-slate-400 font-bold mt-1.5 leading-relaxed">
                பாடங்களை எழுத உங்களின் இதயங்கள் 0 ஆக உள்ளன. உடனே 'ஒலிப் பயிற்சி' தளம் சென்று சரியாகப் பேசி புதிய இதயங்களைப் பெறுங்கள் (இலவசம்) அல்லது நாணயங்கள் செலுத்தி இதயங்களை நிரப்புங்கள்!
              </p>
            </div>

            <div className="space-y-3 pt-2">
              <button 
                onClick={() => {
                  playClickSynth();
                  setShowNoHeartsModal(false);
                  setActiveTab('practice');
                }}
                className="w-full cartoon-btn bg-teal-500 hover:bg-teal-400 text-slate-955 font-black py-3 text-xs flex items-center justify-center gap-2 cursor-pointer shadow active:scale-95"
              >
                <span>ஒலிப் பயிற்சிக்குச் செல் (இலவசம்) 🔄</span>
              </button>

              <button 
                onClick={() => {
                  if ((userProfile?.coins || 0) < 50) {
                    playErrorBuzzSynth();
                    alert("நாணயங்கள் போதுமான அளவு இல்லை.");
                    return;
                  }
                  const res = store.refillHearts(50);
                  if (res.success) {
                    setUserProfile(res.profile);
                    playCoinSynth();
                    confetti({ particleCount: 50, spread: 60, origin: { y: 0.8 } });
                    setShowNoHeartsModal(false);
                  } else {
                    playErrorBuzzSynth();
                    alert(res.message);
                  }
                }}
                className="w-full cartoon-btn bg-amber-400 hover:bg-amber-300 text-slate-955 font-black py-3 text-xs flex items-center justify-center gap-2 cursor-pointer shadow active:scale-95"
              >
                <span>உடனே நிரப்பு (50 🪙 செலுத்து)</span>
              </button>

              <button 
                onClick={() => {
                  playClickSynth();
                  setShowNoHeartsModal(false);
                }}
                className="w-full text-xs font-black text-slate-500 hover:text-slate-700 dark:text-slate-400 hover:underline"
              >
                மூடு (Close)
              </button>
            </div>
          </motion.div>
        </div>
      )}
    </div>

    {/* ── Mascot Buddy (Fixed Chatbot Position) ── */}
    <div
      data-mascot-root
      className="z-50 select-none pointer-events-auto"
      style={{ position: 'fixed', right: '16px', bottom: '80px' }}
    >
        <div className="flex flex-col items-end gap-1.5">

          {/* Speech bubble */}
          {mascotTalk && (
            <div className="bg-white dark:bg-slate-800 border-2 border-slate-900 dark:border-white text-slate-900 dark:text-white px-3 py-1.5 rounded-2xl shadow-[3px_3px_0px_0px_#0f172a] dark:shadow-[3px_3px_0px_0px_rgba(255,255,255,0.3)] text-[10px] sm:text-xs font-black relative animate-rubber whitespace-nowrap text-center mr-1">
              <span>{mascotPhrase}</span>
              <div className="absolute -bottom-[7px] right-5 w-3 h-3 bg-white dark:bg-slate-800 border-r-2 border-b-2 border-slate-900 dark:border-white transform rotate-45" />
            </div>
          )}

          {/* Owl circle — click to talk */}
          <div
            onClick={handleMascotClick}
            className={`w-14 h-14 rounded-full border-[3px] border-slate-900 dark:border-white bg-amber-100 dark:bg-purple-950/60 shadow-[3px_3px_0px_0px_#0f172a] dark:shadow-[3px_3px_0px_0px_rgba(255,255,255,0.3)] flex items-center justify-center text-3xl cursor-pointer transition-transform duration-150 hover:scale-110 active:scale-95 ${
              mascotTalk ? 'animate-mascot-talk' : ''
            }`}
          >
            <span>
              {activeWorldNum === 1 ? '🦉' :
               activeWorldNum === 2 ? '🐢' :
               activeWorldNum === 3 ? '🐬' :
               activeWorldNum === 4 ? '🐯' :
               '🐉'}
            </span>
          </div>
        </div>
      </div>
    </>
  );
}
