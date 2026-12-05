const STORAGE_KEY = "hsk_learning_progress_v1";

const DEFAULT_PROGRESS = {
  masteredIds: [],
  lessonScores: {},
  shadowingScores: {},
  gameBestScores: {},
  theme: "light",
  activeLevel: "hsk1",
  activeLessonId: null,
};

export function loadProgress() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return { ...DEFAULT_PROGRESS };
    const parsed = JSON.parse(raw);
    return {
      ...DEFAULT_PROGRESS,
      ...parsed,
      masteredIds: Array.isArray(parsed.masteredIds) ? parsed.masteredIds : [],
      lessonScores:
        parsed.lessonScores && typeof parsed.lessonScores === "object"
          ? parsed.lessonScores
          : {},
      shadowingScores:
        parsed.shadowingScores && typeof parsed.shadowingScores === "object"
          ? parsed.shadowingScores
          : {},
      gameBestScores:
        parsed.gameBestScores && typeof parsed.gameBestScores === "object"
          ? parsed.gameBestScores
          : {},
    };
  } catch {
    return { ...DEFAULT_PROGRESS };
  }
}

export function saveProgress(progress) {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(progress));
  } catch {
    // Bỏ qua nếu trình duyệt chặn localStorage
  }
}

export function toggleMasteredWord(progress, wordId) {
  const set = new Set(progress.masteredIds);
  if (set.has(wordId)) {
    set.delete(wordId);
  } else {
    set.add(wordId);
  }
  const updated = { ...progress, masteredIds: Array.from(set) };
  saveProgress(updated);
  return updated;
}

export function saveLessonScore(progress, lessonId, score, total) {
  const prev = progress.lessonScores[lessonId];
  const percent = total > 0 ? Math.round((score / total) * 100) : 0;
  const best =
    prev && prev.percent > percent
      ? prev
      : { score, total, percent, updatedAt: new Date().toISOString() };

  const updated = {
    ...progress,
    lessonScores: {
      ...progress.lessonScores,
      [lessonId]: best,
    },
  };
  saveProgress(updated);
  return updated;
}

export function saveShadowingResult(progress, sentenceKey, accuracy) {
  const prev = progress.shadowingScores[sentenceKey];
  const bestScore = prev ? Math.max(prev.bestScore, accuracy) : accuracy;
  const attempts = prev ? prev.attempts + 1 : 1;
  const updated = {
    ...progress,
    shadowingScores: {
      ...progress.shadowingScores,
      [sentenceKey]: {
        bestScore,
        attempts,
        completed: bestScore >= 60,
        updatedAt: new Date().toISOString(),
      },
    },
  };
  saveProgress(updated);
  return updated;
}

export function getLessonShadowingStats(progress, lessonId, totalSentences) {
  const prefix = `${lessonId}::`;
  let completedCount = 0;
  let bestScore = 0;

  Object.entries(progress.shadowingScores || {}).forEach(([key, val]) => {
    if (key.startsWith(prefix) && val) {
      if (val.completed) completedCount += 1;
      if (val.bestScore > bestScore) bestScore = val.bestScore;
    }
  });

  return {
    completedCount: Math.min(completedCount, totalSentences),
    totalSentences,
    bestScore,
  };
}

export function saveGameBestScore(progress, lessonId, gameType, score) {
  const key = `${lessonId}::${gameType}`;
  const prev = progress.gameBestScores?.[key] || 0;
  const best = Math.max(prev, score);
  const updated = {
    ...progress,
    gameBestScores: {
      ...(progress.gameBestScores || {}),
      [key]: best,
    },
  };
  saveProgress(updated);
  return updated;
}

export function resetAllProgress() {
  const fresh = { ...DEFAULT_PROGRESS };
  saveProgress(fresh);
  return fresh;
}
