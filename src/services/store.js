import { CURRICULUM } from '../data/curriculum';

const KEYS = {
  PROFILE:   'tamiloli_profile',
  LEVELS:    'tamiloli_levels',
  ATTEMPTS:  'tamiloli_attempts',
  QUIZ:      'tamiloli_quiz',
  ADMIN:     'tamiloli_admin_words',
};

// ─── Default State ────────────────────────────────────────────────
const DEFAULT_PROFILE = {
  username:     'தமிழ் கற்பவர்',
  xp:           0,
  coins:        50,
  streak:       0,
  crystals:     0,
  avatar_id:    1,
  avatar_asset: 'student_boy',
  current_level: 1,
  unlocked_levels: [1],
  owned_avatar_ids: [1, 2],  // free avatars owned by default
  badges: [],
  hearts:       5,           // Duolingo-style hearts
  last_active_date: null,
};

// ─── Helpers ──────────────────────────────────────────────────────
function load(key, fallback) {
  try {
    const raw = localStorage.getItem(key);
    return raw ? JSON.parse(raw) : fallback;
  } catch {
    return fallback;
  }
}

function save(key, value) {
  localStorage.setItem(key, JSON.stringify(value));
}

// ─── Profile ──────────────────────────────────────────────────────
export function getProfile() {
  const profile = load(KEYS.PROFILE, null);
  if (!profile) {
    // First visit — initialize defaults
    save(KEYS.PROFILE, DEFAULT_PROFILE);
    return { ...DEFAULT_PROFILE };
  }
  // Upgrade profile to include hearts if missing
  if (profile.hearts === undefined) {
    profile.hearts = 5;
    save(KEYS.PROFILE, profile);
  }
  // Streak update: if last active was yesterday, streak++; else reset if >1 day gap
  const today = new Date().toDateString();
  if (profile.last_active_date !== today) {
    const yesterday = new Date(Date.now() - 86400000).toDateString();
    if (profile.last_active_date === yesterday) {
      profile.streak = (profile.streak || 0) + 1;
    } else if (profile.last_active_date && profile.last_active_date !== yesterday) {
      profile.streak = 0;
    }
    profile.last_active_date = today;
    save(KEYS.PROFILE, profile);
  }
  return profile;
}

export function saveProfile(updates) {
  const profile = getProfile();
  const updated = { ...profile, ...updates };
  save(KEYS.PROFILE, updated);
  return updated;
}

// ─── Level Progress ───────────────────────────────────────────────
export function getLevelProgress() {
  return load(KEYS.LEVELS, {});
}

export function saveLevelProgress(levelId, data) {
  const levels = getLevelProgress();
  levels[levelId] = { ...levels[levelId], ...data };
  save(KEYS.LEVELS, levels);
  return levels;
}

// ─── Attempts / Analytics ─────────────────────────────────────────
export function getAttempts() {
  return load(KEYS.ATTEMPTS, []);
}

export function saveAttempt(attempt) {
  const attempts = getAttempts();
  attempts.push({ ...attempt, timestamp: new Date().toISOString() });
  // Keep last 500 attempts
  if (attempts.length > 500) attempts.shift();
  save(KEYS.ATTEMPTS, attempts);
}

export function getAnalytics() {
  const attempts = getAttempts();
  const profile  = getProfile();
  const levelProg = getLevelProgress();

  // Score trend (last 10 attempts)
  const scoreTrend = attempts.slice(-10).map((a, i) => ({
    name: `#${i + 1}`,
    score: a.accuracy_score || 0,
  }));

  // Difficult sounds: count errors per phoneme
  const soundErrors = {};
  attempts.forEach(a => {
    (a.errors || []).forEach(e => {
      soundErrors[e] = (soundErrors[e] || 0) + 1;
    });
  });
  const difficultSounds = Object.entries(soundErrors)
    .map(([char, count]) => ({ sound: char, errorCount: count }))
    .sort((a, b) => b.errorCount - a.errorCount)
    .slice(0, 5);

  // Sound accuracy bar chart
  const soundStats = {};
  attempts.forEach(a => {
    (a.expected_tokens || []).forEach(t => {
      if (!soundStats[t]) soundStats[t] = { total: 0, correct: 0 };
      soundStats[t].total++;
      if (a.is_correct) soundStats[t].correct++;
    });
  });

  const correctAttempts = attempts.filter(a => a.is_correct).length;

  return {
    profile: {
      username: profile.username,
      xp:       profile.xp,
      coins:    profile.coins,
      streak:   profile.streak,
      crystals: profile.crystals,
      current_level: profile.current_level,
    },
    score_trend:     scoreTrend,
    total_attempts:  attempts.length,
    correct_attempts: correctAttempts,
    average_score:   attempts.length
      ? Math.round(attempts.reduce((s, a) => s + (a.accuracy_score || 0), 0) / attempts.length)
      : 0,
    difficult_sounds: difficultSounds,
    levels_completed: Object.values(levelProg).filter(l => l.completed).length,
    badges:          profile.badges || [],
  };
}

// ─── Quiz ─────────────────────────────────────────────────────────
export function getQuizProgress() {
  return load(KEYS.QUIZ, {});
}

export function saveQuizResult(worldNum, score) {
  const passed = score >= 6;
  const quiz = getQuizProgress();
  quiz[worldNum] = { passed, score, date: new Date().toISOString() };
  save(KEYS.QUIZ, quiz);

  if (passed) {
    const profile = getProfile();
    const xpGained    = 100 + score * 10;
    const coinsGained = 20  + score * 5;
    const unlocked = [...new Set([...profile.unlocked_levels])];

    // Unlock next world's first level (levels are groups of 5)
    const nextLevel = worldNum * 5 + 1;
    if (nextLevel <= 25 && !unlocked.includes(nextLevel)) {
      unlocked.push(nextLevel);
    }
    const newCrystals = Math.min(5, profile.crystals + 1);
    const updated = saveProfile({
      xp:               profile.xp + xpGained,
      coins:            profile.coins + coinsGained,
      crystals:         newCrystals,
      unlocked_levels:  unlocked,
    });

    return { passed, xp_gained: xpGained, coins_gained: coinsGained, profile: updated };
  }
  return { passed, xp_gained: 0, coins_gained: 0 };
}

// ─── Speech Evaluation Result Persistence ────────────────────────
export function applyEvaluationResult(evalResult, wordId, levelId, isPractice = false) {
  const profile = getProfile();

  // Save attempt to analytics
  saveAttempt({
    word_id:        wordId,
    level_id:       levelId,
    accuracy_score: evalResult.accuracy_score,
    is_correct:     evalResult.is_correct,
    errors:         evalResult.errors,
    expected_tokens: evalResult.expected_tokens,
  });

  // Update profile XP + coins
  const newXp    = profile.xp + (evalResult.xp_gained || 0);
  const newCoins = profile.coins + (evalResult.coins_gained || 0);

  // Manage hearts/lives system
  let hearts = profile.hearts !== undefined ? profile.hearts : 5;
  if (isPractice) {
    if (evalResult.accuracy_score >= 60 && hearts < 5) {
      hearts += 1;
    }
  } else {
    if (evalResult.accuracy_score < 60 && hearts > 0) {
      hearts -= 1;
    }
  }

  // Badge checks
  const badges = [...(profile.badges || [])];
  const attempts = getAttempts();
  const correct = attempts.filter(a => a.is_correct);

  if (attempts.length === 1 && !badges.includes('first_word'))        badges.push('first_word');
  if (correct.length >= 100 && !badges.includes('hundred_correct'))   badges.push('hundred_correct');
  if (profile.streak >= 7 && !badges.includes('seven_day_streak'))    badges.push('seven_day_streak');
  if (profile.unlocked_levels?.includes(16) && !badges.includes('tamil_researcher'))   badges.push('tamil_researcher');
  if (profile.unlocked_levels?.includes(19) && !badges.includes('pronunciation_expert')) badges.push('pronunciation_expert');

  // Level progress tracking
  const levelProgress = getLevelProgress();
  if (!levelProgress[levelId]) {
    levelProgress[levelId] = { completed: false, stars: 0, words_done: {} };
  }
  if (!levelProgress[levelId].words_done) {
    levelProgress[levelId].words_done = {};
  }

  if (evalResult.is_correct) {
    const wordKey = `word_${wordId}_done`;
    levelProgress[levelId].words_done[wordKey] = true;
  }

  // Check if all words in this level are completed
  const levelData = CURRICULUM.find(l => l.id === levelId);
  let levelJustCompleted = false;
  let starsEarned = 0;
  const unlockedLevels = [...(profile.unlocked_levels || [1])];

  if (levelData) {
    const totalWords = levelData.words.length;
    const completedWordsCount = Object.keys(levelProgress[levelId].words_done).length;

    if (completedWordsCount === totalWords && !levelProgress[levelId].completed) {
      levelJustCompleted = true;
      levelProgress[levelId].completed = true;

      // Calculate average accuracy of the best attempt for each word in this level
      let totalAccuracy = 0;
      levelData.words.forEach(word => {
        const wordAttempts = attempts.filter(a => a.word_id === word.id);
        const maxAccuracy = wordAttempts.length > 0 
          ? Math.max(...wordAttempts.map(a => a.accuracy_score || 0))
          : 0;
        // Include the current attempt if it was for this word
        const currentAccuracy = word.id === wordId ? evalResult.accuracy_score : 0;
        totalAccuracy += Math.max(maxAccuracy, currentAccuracy);
      });
      
      const avgAccuracy = Math.round(totalAccuracy / totalWords);
      if (avgAccuracy >= 90) starsEarned = 3;
      else if (avgAccuracy >= 75) starsEarned = 2;
      else if (avgAccuracy >= 60) starsEarned = 1;
      else starsEarned = 1; // Default minimum 1 star for completing

      levelProgress[levelId].stars = starsEarned;

      // Unlock next level (within curriculum limit)
      const nextLevelId = levelId + 1;
      if (nextLevelId <= 25 && !unlockedLevels.includes(nextLevelId)) {
        unlockedLevels.push(nextLevelId);
      }
    }
  }
  save(KEYS.LEVELS, levelProgress);

  const updated = saveProfile({ xp: newXp, coins: newCoins, badges, unlocked_levels: unlockedLevels, hearts });
  return { 
    ...evalResult, 
    profile: updated,
    level_just_completed: levelJustCompleted,
    stars_earned: starsEarned
  };
}

// ─── Avatar Shop ──────────────────────────────────────────────────
export function buyAvatar(avatarId, cost) {
  const profile = getProfile();
  if (profile.coins < cost) {
    return { success: false, message: 'நாணயங்கள் போதுமான அளவு இல்லை.' };
  }
  const owned = [...(profile.owned_avatar_ids || [1, 2])];
  if (owned.includes(avatarId)) {
    return { success: false, message: 'இந்த அவதாரம் ஏற்கனவே வாங்கப்பட்டது.' };
  }
  owned.push(avatarId);
  saveProfile({ coins: profile.coins - cost, owned_avatar_ids: owned });
  return { success: true };
}

export function equipAvatar(avatarId, assetName) {
  saveProfile({ avatar_id: avatarId, avatar_asset: assetName });
  return { success: true };
}

// ─── Admin (localStorage words) ───────────────────────────────────
export function getAdminWords() {
  return load(KEYS.ADMIN, []);
}

export function addAdminWord(word) {
  const words = getAdminWords();
  const newWord = { ...word, id: Date.now(), source: 'admin' };
  words.push(newWord);
  save(KEYS.ADMIN, words);
  return newWord;
}

export function deleteAdminWord(id) {
  const words = getAdminWords().filter(w => w.id !== id);
  save(KEYS.ADMIN, words);
}

// ─── Build levels list (curriculum + user progress) ──────────────
export function buildLevelsList(curriculum) {
  const profile  = getProfile();
  const progress = getLevelProgress();
  const unlocked = profile.unlocked_levels || [1];

  return curriculum.map(level => ({
    ...level,
    is_unlocked: unlocked.includes(level.id),
    stars:       progress[level.id]?.stars || 0,
    completed:   progress[level.id]?.completed || false,
  }));
}

// ─── Refill Hearts (Boosters) ────────────────────────────────────
export function refillHearts(cost = 50) {
  const profile = getProfile();
  if (profile.coins < cost) {
    return { success: false, message: 'நாணயங்கள் போதுமான அளவு இல்லை.' };
  }
  if ((profile.hearts || 0) >= 5) {
    return { success: false, message: 'உங்கள் இதயம் ஏற்கனவே முழுமையாக உள்ளது!' };
  }
  const updated = saveProfile({
    coins: profile.coins - cost,
    hearts: 5
  });
  return { success: true, profile: updated };
}

// ─── Buy Mystery Chest ───────────────────────────────────────────
export function buyMysteryChest(cost = 100) {
  const profile = getProfile();
  if (profile.coins < cost) {
    return { success: false, message: 'நாணயங்கள் போதுமான அளவு இல்லை.' };
  }

  // Generate random reward
  const rand = Math.random();
  let rewardType;
  let rewardVal;

  if (rand < 0.4) {
    rewardType = 'xp';
    rewardVal = Math.floor(Math.random() * 11) * 10 + 50; // 50 to 150
  } else if (rand < 0.7) {
    rewardType = 'hearts';
    rewardVal = Math.floor(Math.random() * 3) + 1; // 1 to 3
  } else {
    rewardType = 'crystals';
    rewardVal = Math.floor(Math.random() * 2) + 1; // 1 to 2
  }

  const updates = {
    coins: profile.coins - cost
  };

  if (rewardType === 'xp') {
    updates.xp = profile.xp + rewardVal;
  } else if (rewardType === 'hearts') {
    updates.hearts = Math.min(5, (profile.hearts || 0) + rewardVal);
  } else if (rewardType === 'crystals') {
    updates.crystals = Math.min(5, (profile.crystals || 0) + rewardVal);
  }

  const updated = saveProfile(updates);
  return {
    success: true,
    reward: { type: rewardType, value: rewardVal },
    profile: updated
  };
}
