// audioService.js — Client-side sound effects synthesizer using Web Audio API
// No assets/external files needed, low latency, fully responsive.

let audioCtx = null;

function getAudioContext() {
  if (!audioCtx) {
    audioCtx = new (window.AudioContext || window.webkitAudioContext)();
  }
  if (audioCtx.state === 'suspended') {
    audioCtx.resume();
  }
  return audioCtx;
}

export function playClickSynth() {
  try {
    const ctx = getAudioContext();
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();

    osc.connect(gain);
    gain.connect(ctx.destination);

    osc.type = 'sine';
    osc.frequency.setValueAtTime(400, ctx.currentTime);
    osc.frequency.exponentialRampToValueAtTime(150, ctx.currentTime + 0.1);

    gain.gain.setValueAtTime(0.15, ctx.currentTime);
    gain.gain.linearRampToValueAtTime(0.01, ctx.currentTime + 0.1);

    osc.start(ctx.currentTime);
    osc.stop(ctx.currentTime + 0.1);
  } catch (e) {
    console.warn("Audio synthesis failed:", e);
  }
}

export function playSuccessSynth() {
  try {
    const ctx = getAudioContext();
    const now = ctx.currentTime;
    
    // Ascending arpeggio notes (C4, E4, G4, C5)
    const notes = [261.63, 329.63, 392.00, 523.25];
    
    notes.forEach((freq, index) => {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      
      osc.connect(gain);
      gain.connect(ctx.destination);
      
      osc.type = 'triangle';
      osc.frequency.setValueAtTime(freq, now + index * 0.08);
      
      gain.gain.setValueAtTime(0, now + index * 0.08);
      gain.gain.linearRampToValueAtTime(0.2, now + index * 0.08 + 0.02);
      gain.gain.exponentialRampToValueAtTime(0.001, now + index * 0.08 + 0.25);
      
      osc.start(now + index * 0.08);
      osc.stop(now + index * 0.08 + 0.3);
    });
  } catch (e) {
    console.warn("Audio synthesis failed:", e);
  }
}

export function playFailureSynth() {
  try {
    const ctx = getAudioContext();
    const now = ctx.currentTime;

    const notes = [196.00, 146.83]; // G3 to D3 (dissonant descending)
    
    notes.forEach((freq, index) => {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      
      osc.connect(gain);
      gain.connect(ctx.destination);
      
      osc.type = 'sawtooth';
      osc.frequency.setValueAtTime(freq, now + index * 0.15);
      
      gain.gain.setValueAtTime(0, now + index * 0.15);
      gain.gain.linearRampToValueAtTime(0.12, now + index * 0.15 + 0.02);
      gain.gain.exponentialRampToValueAtTime(0.001, now + index * 0.15 + 0.35);
      
      osc.start(now + index * 0.15);
      osc.stop(now + index * 0.15 + 0.4);
    });
  } catch (e) {
    console.warn("Audio synthesis failed:", e);
  }
}

export function playLevelUpSynth() {
  try {
    const ctx = getAudioContext();
    const now = ctx.currentTime;
    
    // Triumphant Fanfare (C4 -> G4 -> C5 -> E5 -> G5)
    const notes = [261.63, 392.00, 523.25, 659.25, 783.99];
    
    notes.forEach((freq, index) => {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      
      osc.connect(gain);
      gain.connect(ctx.destination);
      
      osc.type = 'sine';
      osc.frequency.setValueAtTime(freq, now + index * 0.1);
      
      gain.gain.setValueAtTime(0, now + index * 0.1);
      gain.gain.linearRampToValueAtTime(0.15, now + index * 0.1 + 0.02);
      gain.gain.exponentialRampToValueAtTime(0.001, now + index * 0.1 + 0.4);
      
      osc.start(now + index * 0.1);
      osc.stop(now + index * 0.1 + 0.5);
    });
  } catch (e) {
    console.warn("Audio synthesis failed:", e);
  }
}

export function playCoinSynth() {
  try {
    const ctx = getAudioContext();
    const now = ctx.currentTime;
    const notes = [987.77, 1318.51]; // B5 then E6
    
    notes.forEach((freq, index) => {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      
      osc.connect(gain);
      gain.connect(ctx.destination);
      
      osc.type = 'sine';
      osc.frequency.setValueAtTime(freq, now + index * 0.07);
      
      gain.gain.setValueAtTime(0, now + index * 0.07);
      gain.gain.linearRampToValueAtTime(0.08, now + index * 0.07 + 0.015);
      gain.gain.exponentialRampToValueAtTime(0.001, now + index * 0.07 + 0.25);
      
      osc.start(now + index * 0.07);
      osc.stop(now + index * 0.07 + 0.3);
    });
  } catch (e) {
    console.warn("Coin sound synthesis failed:", e);
  }
}

export function playRattleSynth() {
  try {
    const ctx = getAudioContext();
    const now = ctx.currentTime;
    
    // Quick rattle noise crackle
    for (let i = 0; i < 4; i++) {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      
      osc.connect(gain);
      gain.connect(ctx.destination);
      
      osc.type = 'sawtooth';
      osc.frequency.setValueAtTime(100 + Math.random() * 60, now + i * 0.08);
      
      gain.gain.setValueAtTime(0.03, now + i * 0.08);
      gain.gain.linearRampToValueAtTime(0.001, now + i * 0.08 + 0.06);
      
      osc.start(now + i * 0.08);
      osc.stop(now + i * 0.08 + 0.07);
    }
  } catch (e) {
    console.warn("Rattle sound synthesis failed:", e);
  }
}

export function playPopSynth() {
  try {
    const ctx = getAudioContext();
    const now = ctx.currentTime;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    
    osc.connect(gain);
    gain.connect(ctx.destination);
    
    osc.type = 'sine';
    osc.frequency.setValueAtTime(350, now);
    osc.frequency.exponentialRampToValueAtTime(1100, now + 0.04);
    
    gain.gain.setValueAtTime(0.1, now);
    gain.gain.linearRampToValueAtTime(0.001, now + 0.05);
    
    osc.start(now);
    osc.stop(now + 0.05);
  } catch (e) {
    console.warn("Pop sound synthesis failed:", e);
  }
}

export function playErrorBuzzSynth() {
  try {
    const ctx = getAudioContext();
    const now = ctx.currentTime;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    
    osc.connect(gain);
    gain.connect(ctx.destination);
    
    osc.type = 'sawtooth';
    osc.frequency.setValueAtTime(130, now);
    osc.frequency.linearRampToValueAtTime(90, now + 0.25);
    
    gain.gain.setValueAtTime(0.12, now);
    gain.gain.linearRampToValueAtTime(0.001, now + 0.25);
    
    osc.start(now);
    osc.stop(now + 0.25);
  } catch (e) {
    console.warn("Buzz sound synthesis failed:", e);
  }
}

// Background Music Sequencer
let bgmInterval = null;
let bgmIndex = 0;
// Gentle child-friendly pentatonic melody progression
const bgmMelody = [
  261.63, 293.66, 329.63, 392.00, 440.00, 392.00, 329.63, 293.66,
  329.63, 392.00, 440.00, 523.25, 440.00, 392.00, 329.63, 293.66
];

export function startBGM() {
  if (bgmInterval) return;
  try {
    const ctx = getAudioContext();
    bgmInterval = setInterval(() => {
      const now = ctx.currentTime;
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      
      osc.connect(gain);
      gain.connect(ctx.destination);
      
      osc.type = 'sine';
      osc.frequency.setValueAtTime(bgmMelody[bgmIndex], now);
      
      // Extremely low gain (soft ambient music) so it remains in background
      gain.gain.setValueAtTime(0, now);
      gain.gain.linearRampToValueAtTime(0.012, now + 0.05);
      gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.45);
      
      osc.start(now);
      osc.stop(now + 0.5);
      
      bgmIndex = (bgmIndex + 1) % bgmMelody.length;
    }, 550);
  } catch (e) {
    console.warn("Failed to start BGM:", e);
  }
}

export function stopBGM() {
  if (bgmInterval) {
    clearInterval(bgmInterval);
    bgmInterval = null;
  }
}

