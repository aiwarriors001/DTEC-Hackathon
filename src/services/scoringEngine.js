// scoringEngine.js — JavaScript port of backend/app/services/scoring_engine.py
// Logic is identical to the Python backend — same Levenshtein distance, same scoring formula,
// same phoneme-specific feedback in Tamil.

/**
 * Tokenize a Tamil string into grapheme clusters (base char + optional vowel sign/pulli).
 * Mirrors Python's: re.compile(r'[\u0b80-\u0bff][\u0bbe-\u0bcd]*').findall(text)
 */
export function tokenizeTamil(text) {
  if (!text) return [];
  const matches = text.matchAll(/[\u0B80-\u0BFF][\u0BBE-\u0BCD]*/g);
  return [...matches].map(m => m[0]);
}

/**
 * Levenshtein distance between two token arrays.
 * Mirrors Python's levenshtein_tokens().
 */
export function levenshteinTokens(seq1, seq2) {
  const m = seq1.length;
  const n = seq2.length;
  const dp = Array.from({ length: m + 1 }, (_, i) =>
    Array.from({ length: n + 1 }, (_, j) => (i === 0 ? j : j === 0 ? i : 0))
  );
  for (let i = 1; i <= m; i++) {
    for (let j = 1; j <= n; j++) {
      if (seq1[i - 1] === seq2[j - 1]) {
        dp[i][j] = dp[i - 1][j - 1];
      } else {
        dp[i][j] = 1 + Math.min(dp[i - 1][j], dp[i][j - 1], dp[i - 1][j - 1]);
      }
    }
  }
  return dp[m][n];
}

/**
 * Evaluate pronunciation accuracy and generate Tamil feedback.
 * Mirrors Python's evaluate_pronunciation().
 *
 * @param {string} expectedWord   — the correct Tamil word
 * @param {string} transcribedWord — what the user said (from Speech API)
 * @returns {{ accuracy_score, errors, feedback, expected_tokens, user_tokens }}
 */
export function evaluatePronunciation(expectedWord, transcribedWord) {
  const expectedClean = (expectedWord || '').replace(/[^\w\s]/g, '').trim();
  const transcribedClean = (transcribedWord || '').replace(/[^\w\s]/g, '').trim();

  const expectedTokens = tokenizeTamil(expectedClean);
  const transcribedTokens = tokenizeTamil(transcribedClean);

  // Edge case: nothing heard
  if (!transcribedTokens.length) {
    return {
      accuracy_score: 0,
      errors: expectedTokens,
      feedback: 'ஒலி எதுவும் கேட்கவில்லை. மீண்டும் முயற்சி செய் 🔄',
      expected_tokens: expectedTokens,
      user_tokens: [],
    };
  }

  const dist = levenshteinTokens(expectedTokens, transcribedTokens);
  const maxLen = Math.max(expectedTokens.length, transcribedTokens.length, 1);
  const accuracy = Math.max(0, Math.round((1 - dist / maxLen) * 100));

  // Detect missing special phonemes
  const targetPhonemes = ['ழ', 'ள', 'ல', 'ற', 'ர', 'ண', 'ன', 'ந'];
  const errors = targetPhonemes.filter(base => {
    const expectedHas = expectedTokens.some(t => t.includes(base));
    const transcribedHas = transcribedTokens.some(t => t.includes(base));
    return expectedHas && !transcribedHas;
  });

  // Tamil feedback — same logic as Python
  let feedback = 'மிகச் சிறப்பு! உங்களின் உச்சரிப்பு அருமையாக உள்ளது. ⭐⭐⭐';
  if (accuracy < 60) {
    feedback = 'திரும்ப முயற்சிக்கவும்! ஒலிகளைக் கவனித்துப் பேசவும். 🔄';
  } else if (accuracy < 75) {
    feedback = 'நல்ல முயற்சி! இன்னும் கொஞ்சம் பயிற்சி செய்தால் நன்றாக வரும். ⭐';
  } else if (accuracy < 90) {
    if (errors.includes('ழ'))      feedback = "'ழ' ஒலியை இன்னும் தெளிவாக, நாக்கை மடித்துச் சொல்ல முயற்சிக்கவும். ⭐⭐";
    else if (errors.includes('ள')) feedback = "'ள' ஒலியை இன்னும் தெளிவாக உச்சரிக்கவும். ⭐⭐";
    else if (errors.includes('ல')) feedback = "'ல' ஒலியை இன்னும் தெளிவாக உச்சரிக்கவும். ⭐⭐";
    else if (errors.includes('ற')) feedback = "'ற' வல்லின ஒலியை இன்னும் தெளிவாகச் சொல்ல முயற்சிக்கவும். ⭐⭐";
    else if (errors.includes('ண')) feedback = "'ண' (டண்ணகரம்) ஒலியை இன்னும் தெளிவாகச் சொல்லவும். ⭐⭐";
    else if (errors.includes('ன') || errors.includes('ந')) feedback = "'ன' / 'ந' ஒலியைச் சரியாக உச்சரிக்கவும். ⭐⭐";
    else feedback = 'நல்ல முயற்சி! இன்னும் கொஞ்சம் தெளிவாகச் சொல்லவும். ⭐⭐';
  }

  // Determine stars + rewards (mirrors speech.py)
  let stars = 0, xp_gained = 2, coins_gained = 0, is_correct = false, avatar_reaction = 'sad';
  if (accuracy >= 90)      { stars = 3; xp_gained = 15; coins_gained = 5;  is_correct = true; avatar_reaction = 'happy'; }
  else if (accuracy >= 75) { stars = 2; xp_gained = 10; coins_gained = 3;  is_correct = true; avatar_reaction = 'happy'; }
  else if (accuracy >= 60) { stars = 1; xp_gained = 5;  coins_gained = 1;  is_correct = true; avatar_reaction = 'happy'; }

  return {
    accuracy_score: accuracy,
    errors,
    feedback,
    expected_tokens: expectedTokens,
    user_tokens: transcribedTokens,
    stars_earned: stars,
    xp_gained,
    coins_gained,
    is_correct,
    avatar_reaction,
  };
}
