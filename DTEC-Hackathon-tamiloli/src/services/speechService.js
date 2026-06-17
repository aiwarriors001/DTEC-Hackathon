// speechService.js — Browser Web Speech API wrapper for Tamil pronunciation recognition
// Replaces backend/app/services/ai_evaluator.py (transcribe_audio)

const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;

/**
 * Check if the browser supports speech recognition.
 */
export function isSpeechSupported() {
  return !!SpeechRecognition;
}

/**
 * Transcribe audio using the browser's Web Speech API.
 * Returns the Tamil transcript or throws on error.
 *
 * @returns {Promise<string>} — Tamil transcript
 */
export function transcribeWithWebSpeech() {
  return new Promise((resolve, reject) => {
    if (!SpeechRecognition) {
      reject(new Error('இந்த உலாவியில் குரல் அங்கீகாரம் ஆதரிக்கப்படவில்லை. Chrome பயன்படுத்தவும்.'));
      return;
    }

    const recognition = new SpeechRecognition();
    recognition.lang = 'ta-IN';           // Tamil (India)
    recognition.continuous = false;
    recognition.interimResults = false;
    recognition.maxAlternatives = 3;

    let resolved = false;

    recognition.onresult = (event) => {
      if (resolved) return;
      resolved = true;
      // Pick the best alternative
      const transcript = event.results[0][0].transcript.trim();
      resolve(transcript);
    };

    recognition.onerror = (event) => {
      if (resolved) return;
      resolved = true;
      if (event.error === 'no-speech') {
        resolve(''); // Return empty string → scoring engine returns 0%
      } else if (event.error === 'not-allowed') {
        reject(new Error('மைக்ரோஃபோன் அனுமதி மறுக்கப்பட்டது. அமைப்புகளில் அனுமதி வழங்கவும்.'));
      } else {
        reject(new Error(`குரல் அங்கீகாரப் பிழை: ${event.error}`));
      }
    };

    recognition.onnomatch = () => {
      if (resolved) return;
      resolved = true;
      resolve('');
    };

    // Auto-stop after 8 seconds
    setTimeout(() => {
      if (!resolved) {
        resolved = true;
        try { recognition.stop(); } catch { /* ignore stop error */ }
        resolve('');
      }
    }, 8000);

    recognition.start();
  });
}

/**
 * MediaRecorder-based recording (for playback preview).
 * Returns { startRecording, stopRecording } controls.
 * onStop receives the audio Blob for playback.
 */
export function createMediaRecorder({ onStop, onError }) {
  let mediaRecorder = null;
  let chunks = [];
  let stream = null;

  const startRecording = async () => {
    chunks = [];
    try {
      stream = await navigator.mediaDevices.getUserMedia({ audio: true });
      const mimeType = MediaRecorder.isTypeSupported('audio/webm') ? 'audio/webm' : 'audio/ogg';
      mediaRecorder = new MediaRecorder(stream, { mimeType });
      mediaRecorder.ondataavailable = (e) => { if (e.data.size > 0) chunks.push(e.data); };
      mediaRecorder.onstop = () => {
        const blob = new Blob(chunks, { type: 'audio/wav' });
        const url = URL.createObjectURL(blob);
        if (onStop) onStop(url, blob);
      };
      mediaRecorder.start();
      return true;
    } catch (e) {
      if (onError) onError(e);
      return false;
    }
  };

  const stopRecording = () => {
    if (mediaRecorder && mediaRecorder.state !== 'inactive') {
      mediaRecorder.stop();
      stream?.getTracks().forEach(t => t.stop());
    }
  };

  return { startRecording, stopRecording };
}

// Preloaded voices cache for Web Speech Synthesis
let voices = [];
if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
  voices = window.speechSynthesis.getVoices();
  window.speechSynthesis.onvoiceschanged = () => {
    voices = window.speechSynthesis.getVoices();
  };
}

/**
 * Pronounce a Tamil word using browser Text-to-Speech (TTS).
 * If a native Tamil voice is not available, falls back to Google Translate TTS audio.
 *
 * @param {string} word — the Tamil word to speak
 */
export function speakTamilWord(word) {
  if (typeof window === 'undefined') return;

  const playFallbackAudio = () => {
    try {
      const url = `https://translate.google.com/translate_tts?ie=UTF-8&tl=ta&client=tw-ob&q=${encodeURIComponent(word)}`;
      const audio = new Audio(url);
      audio.play().catch(err => {
        console.error("Fallback audio playback failed, trying basic TTS:", err);
        speakBasicTTS();
      });
    } catch {
      speakBasicTTS();
    }
  };

  const speakBasicTTS = () => {
    if (!('speechSynthesis' in window)) {
      alert("இந்த உலாவியில் ஒலி கேட்கும் வசதி இல்லை.");
      return;
    }
    const utterance = new SpeechSynthesisUtterance(word);
    utterance.lang = 'ta-IN';
    utterance.rate = 0.85;
    window.speechSynthesis.speak(utterance);
  };

  if (!('speechSynthesis' in window)) {
    playFallbackAudio();
    return;
  }

  try {
    // Unstick speechSynthesis if it is in a frozen/paused state
    window.speechSynthesis.cancel();
    window.speechSynthesis.resume();

    const currentVoices = window.speechSynthesis.getVoices();
    const list = currentVoices.length > 0 ? currentVoices : voices;
    
    // Case-insensitive matching, handling underscores and hyphens (e.g. ta_in, ta-in, ta-lk, ta)
    const taVoice = list.find(v => {
      const lang = (v.lang || '').toLowerCase().replace('_', '-');
      return lang.startsWith('ta-') || lang === 'ta';
    });
    
    if (taVoice) {
      const utterance = new SpeechSynthesisUtterance(word);
      utterance.lang = 'ta-IN';
      utterance.voice = taVoice;
      utterance.rate = 0.85;
      window.speechSynthesis.speak(utterance);
    } else {
      // No native Tamil voice loaded/found, use Google TTS
      playFallbackAudio();
    }
  } catch {
    playFallbackAudio();
  }
}

