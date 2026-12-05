import { CURRICULUM } from "./data/index.js";
import { renderGamesHub } from "./games.js";
import { renderQuizSession } from "./quiz.js";
import { renderShadowingSession } from "./shadowing.js";
import { initSpeechVoices, speakChinese, stopSpeaking } from "./speech.js";
import {
  loadProgress,
  resetAllProgress,
  saveGameBestScore,
  saveLessonScore,
  saveProgress,
  saveShadowingResult,
  toggleMasteredWord,
} from "./storage.js";

let progress = loadProgress();
let activeMode = "vocab";
let searchQuery = "";
let cleanupShadowing = null;
let cleanupGames = null;
let flashcardState = {
  cards: [],
  index: 0,
  flipped: false,
  onlyUnmastered: false,
};

const els = {
  themeToggle: document.getElementById("themeToggle"),
  themeIcon: document.getElementById("themeIcon"),
  resetProgressBtn: document.getElementById("resetProgressBtn"),
  totalMasteredCount: document.getElementById("totalMasteredCount"),
  totalVocabCount: document.getElementById("totalVocabCount"),
  totalLessonsPassed: document.getElementById("totalLessonsPassed"),
  levelTabs: document.getElementById("levelTabs"),
  levelHeading: document.getElementById("levelHeading"),
  levelDescription: document.getElementById("levelDescription"),
  levelProgressBar: document.getElementById("levelProgressBar"),
  levelProgressText: document.getElementById("levelProgressText"),
  lessonList: document.getElementById("lessonList"),
  lessonBadge: document.getElementById("lessonBadge"),
  lessonTitle: document.getElementById("lessonTitle"),
  lessonSubtitle: document.getElementById("lessonSubtitle"),
  lessonScoreChip: document.getElementById("lessonScoreChip"),
  speechStatus: document.getElementById("speechStatus"),
  modeTabs: document.querySelectorAll(".mode-tab"),
  vocabPanel: document.getElementById("vocabPanel"),
  grammarPanel: document.getElementById("grammarPanel"),
  flashcardPanel: document.getElementById("flashcardPanel"),
  quizPanel: document.getElementById("quizPanel"),
  gamesPanel: document.getElementById("gamesPanel"),
  shadowingPanel: document.getElementById("shadowingPanel"),
  vocabSearch: document.getElementById("vocabSearch"),
  vocabCountLabel: document.getElementById("vocabCountLabel"),
  vocabGrid: document.getElementById("vocabGrid"),
  grammarCountLabel: document.getElementById("grammarCountLabel"),
  grammarGrid: document.getElementById("grammarGrid"),
  flashcardCounter: document.getElementById("flashcardCounter"),
  shuffleCardsBtn: document.getElementById("shuffleCardsBtn"),
  onlyUnmasteredBtn: document.getElementById("onlyUnmasteredBtn"),
  flashcard: document.getElementById("flashcard"),
  cardHanzi: document.getElementById("cardHanzi"),
  cardHanziBack: document.getElementById("cardHanziBack"),
  cardPinyin: document.getElementById("cardPinyin"),
  cardMeaning: document.getElementById("cardMeaning"),
  cardExample: document.getElementById("cardExample"),
  cardSpeakNormal: document.getElementById("cardSpeakNormal"),
  cardSpeakSlow: document.getElementById("cardSpeakSlow"),
  prevCardBtn: document.getElementById("prevCardBtn"),
  toggleMasteredCardBtn: document.getElementById("toggleMasteredCardBtn"),
  nextCardBtn: document.getElementById("nextCardBtn"),
  quizContainer: document.getElementById("quizContainer"),
  gamesContainer: document.getElementById("gamesContainer"),
  shadowingContainer: document.getElementById("shadowingContainer"),
};

function getActiveLevel() {
  return (
    CURRICULUM.find((lvl) => lvl.id === progress.activeLevel) || CURRICULUM[0]
  );
}

function getActiveLesson(level) {
  if (!level.lessons.length) return null;
  return (
    level.lessons.find((l) => l.id === progress.activeLessonId) ||
    level.lessons[0]
  );
}

function applyTheme() {
  const isDark = progress.theme === "dark";
  document.documentElement.setAttribute("data-theme", isDark ? "dark" : "light");
  els.themeIcon.textContent = isDark ? "☀️" : "🌙";
}

function renderGlobalStats() {
  const allWords = CURRICULUM.flatMap((lvl) =>
    lvl.lessons.flatMap((l) => l.words)
  );
  const masteredSet = new Set(progress.masteredIds);
  const masteredCount = allWords.filter((w) => masteredSet.has(w.id)).length;
  const passedCount = Object.values(progress.lessonScores).filter(
    (s) => s.percent >= 60
  ).length;

  els.totalMasteredCount.textContent = String(masteredCount);
  els.totalVocabCount.textContent = String(allWords.length);
  els.totalLessonsPassed.textContent = String(passedCount);
}

function renderLevelTabs() {
  const masteredSet = new Set(progress.masteredIds);
  els.levelTabs.innerHTML = CURRICULUM.map((lvl) => {
    const words = lvl.lessons.flatMap((l) => l.words);
    const done = words.filter((w) => masteredSet.has(w.id)).length;
    const isActive = lvl.id === getActiveLevel().id;
    return `
      <button class="level-tab ${isActive ? "active" : ""}" data-level-id="${lvl.id}" type="button">
        <span class="level-tab-title">${lvl.title}</span>
        <span class="level-tab-meta">${lvl.lessons.length} bài · ${done}/${words.length} từ</span>
      </button>
    `;
  }).join("");
}

function renderSidebar(level, activeLesson) {
  const words = level.lessons.flatMap((l) => l.words);
  const masteredSet = new Set(progress.masteredIds);
  const masteredCount = words.filter((w) => masteredSet.has(w.id)).length;
  const pct = words.length ? Math.round((masteredCount / words.length) * 100) : 0;

  els.levelHeading.textContent = level.title;
  els.levelDescription.textContent = level.description;
  els.levelProgressBar.style.width = `${pct}%`;
  els.levelProgressText.textContent = `${pct}%`;

  if (!level.lessons.length) {
    els.lessonList.innerHTML = `<li class="muted">Nội dung ${level.title} đang được bổ sung.</li>`;
    return;
  }

  els.lessonList.innerHTML = level.lessons
    .map((lesson, idx) => {
      const done = lesson.words.filter((w) => masteredSet.has(w.id)).length;
      const scoreInfo = progress.lessonScores[lesson.id];
      const isActive = activeLesson && lesson.id === activeLesson.id;
      return `
        <li>
          <button class="lesson-item-btn ${isActive ? "active" : ""}" data-lesson-id="${lesson.id}" type="button">
            <span class="lesson-item-top">
              <span>${lesson.title}</span>
              <span>${done}/${lesson.words.length}</span>
            </span>
            <span class="lesson-item-sub">
              ${scoreInfo ? `Điểm cao nhất: ${scoreInfo.percent}%` : `Bài ${idx + 1} · Chưa kiểm tra`}
            </span>
          </button>
        </li>
      `;
    })
    .join("");
}

function renderLessonBanner(level, lesson) {
  if (!lesson) {
    els.lessonBadge.textContent = level.title;
    els.lessonTitle.textContent = "Chưa có bài học";
    els.lessonSubtitle.textContent = level.description;
    els.lessonScoreChip.textContent = "Điểm cao nhất: Chưa có";
    return;
  }

  const lessonIdx = level.lessons.findIndex((l) => l.id === lesson.id) + 1;
  const scoreInfo = progress.lessonScores[lesson.id];

  els.lessonBadge.textContent = `${level.title} · Bài ${lessonIdx}`;
  els.lessonTitle.textContent = lesson.title;
  els.lessonSubtitle.textContent = lesson.subtitle;
  els.lessonScoreChip.textContent = scoreInfo
    ? `Điểm cao nhất: ${scoreInfo.score}/${scoreInfo.total} (${scoreInfo.percent}%)`
    : "Điểm cao nhất: Chưa có";
}

function renderVocabList(lesson) {
  if (!lesson) {
    els.vocabGrid.innerHTML = `<p class="muted">Hãy chọn cấp độ có bài học.</p>`;
    els.vocabCountLabel.textContent = "0 từ";
    return;
  }

  const q = searchQuery.trim().toLowerCase();
  const filtered = lesson.words.filter(
    (w) =>
      !q ||
      w.hanzi.toLowerCase().includes(q) ||
      w.pinyin.toLowerCase().includes(q) ||
      w.meaning.toLowerCase().includes(q)
  );

  els.vocabCountLabel.textContent = `${filtered.length} / ${lesson.words.length} từ`;
  const masteredSet = new Set(progress.masteredIds);

  if (!filtered.length) {
    els.vocabGrid.innerHTML = `<p class="muted">Không tìm thấy từ vựng phù hợp.</p>`;
    return;
  }

  els.vocabGrid.innerHTML = filtered
    .map((word) => {
      const isMastered = masteredSet.has(word.id);
      return `
        <article class="vocab-card ${isMastered ? "mastered" : ""}">
          <div class="vocab-top">
            <div>
              <div class="hanzi-large">${word.hanzi}</div>
              <div class="pinyin-text">${word.pinyin}</div>
              <div class="meaning-text">${word.meaning}</div>
            </div>
            <button class="master-toggle ${isMastered ? "active" : ""}" data-master-id="${word.id}" type="button">
              ${isMastered ? "✓ Đã thuộc" : "Đánh dấu thuộc"}
            </button>
          </div>
          <div class="audio-group">
            <button class="audio-btn" data-speak="${word.hanzi}" data-slow="false" type="button">🔊 Đọc chuẩn</button>
            <button class="audio-btn slow" data-speak="${word.hanzi}" data-slow="true" type="button">🐢 Đọc chậm</button>
          </div>
          <div class="example-box">
            <div class="example-hanzi">${word.example.hanzi}</div>
            <div class="example-pinyin">${word.example.pinyin}</div>
            <div class="example-vi">${word.example.vi}</div>
            <div class="audio-group" style="margin-top: 0.45rem;">
              <button class="audio-btn" data-speak="${word.example.hanzi}" data-slow="false" type="button">🔊 Nghe câu ví dụ</button>
            </div>
          </div>
        </article>
      `;
    })
    .join("");
}

function renderGrammarList(lesson) {
  const items = lesson?.grammar || [];
  els.grammarCountLabel.textContent = `${items.length} điểm ngữ pháp`;
  if (!items.length) {
    els.grammarGrid.innerHTML = `<p class="muted">Bài học này chưa có ghi chú ngữ pháp.</p>`;
    return;
  }

  els.grammarGrid.innerHTML = items
    .map(
      (g, idx) => `
        <article class="grammar-card">
          <div class="grammar-card-head">
            <span class="lesson-badge">Ngữ pháp ${idx + 1}</span>
            <h4>${g.title}</h4>
          </div>
          <div class="grammar-pattern">${g.pattern}</div>
          <p class="grammar-explanation">${g.explanation}</p>
          <div class="grammar-examples">
            ${g.examples
              .map(
                (ex) => `
                  <div class="example-box">
                    <div class="example-hanzi">${ex.hanzi}</div>
                    <div class="example-pinyin">${ex.pinyin}</div>
                    <div class="example-vi">${ex.vi}</div>
                    <div class="audio-group" style="margin-top: 0.45rem;">
                      <button class="audio-btn" data-speak="${ex.hanzi}" data-slow="false" type="button">🔊 Đọc chuẩn</button>
                      <button class="audio-btn slow" data-speak="${ex.hanzi}" data-slow="true" type="button">🐢 Đọc chậm</button>
                    </div>
                  </div>
                `
              )
              .join("")}
          </div>
        </article>
      `
    )
    .join("");
}

function syncFlashcardPool(lesson) {
  if (!lesson) {
    flashcardState.cards = [];
    flashcardState.index = 0;
    return;
  }
  const masteredSet = new Set(progress.masteredIds);
  const base = flashcardState.onlyUnmastered
    ? lesson.words.filter((w) => !masteredSet.has(w.id))
    : [...lesson.words];
  flashcardState.cards = base;
  if (flashcardState.index >= base.length) {
    flashcardState.index = 0;
  }
  flashcardState.flipped = false;
}

function renderFlashcard() {
  const { cards, index, flipped } = flashcardState;
  els.onlyUnmasteredBtn.textContent = flashcardState.onlyUnmastered
    ? "Hiện tất cả thẻ"
    : "Chỉ thẻ chưa thuộc";

  if (!cards.length) {
    els.flashcardCounter.textContent = "0 / 0";
    els.flashcard.classList.remove("flipped");
    els.cardHanzi.textContent = "🎉";
    els.cardHanziBack.textContent = "🎉";
    els.cardPinyin.textContent = "Hoàn thành!";
    els.cardMeaning.textContent = "Bạn đã thuộc hết các từ trong bài này.";
    els.cardExample.textContent = "";
    els.cardSpeakNormal.disabled = true;
    els.cardSpeakSlow.disabled = true;
    els.prevCardBtn.disabled = true;
    els.nextCardBtn.disabled = true;
    els.shuffleCardsBtn.disabled = true;
    els.toggleMasteredCardBtn.disabled = true;
    els.toggleMasteredCardBtn.classList.remove("mastered");
    return;
  }

  els.cardSpeakNormal.disabled = false;
  els.cardSpeakSlow.disabled = false;
  els.prevCardBtn.disabled = cards.length <= 1;
  els.nextCardBtn.disabled = cards.length <= 1;
  els.shuffleCardsBtn.disabled = cards.length <= 1;
  els.toggleMasteredCardBtn.disabled = false;
  const card = cards[index];
  const isMastered = progress.masteredIds.includes(card.id);

  els.flashcardCounter.textContent = `Thẻ ${index + 1} / ${cards.length}`;
  els.flashcard.classList.toggle("flipped", flipped);
  els.cardHanzi.textContent = card.hanzi;
  els.cardHanziBack.textContent = card.hanzi;
  els.cardPinyin.textContent = card.pinyin;
  els.cardMeaning.textContent = card.meaning;
  els.cardExample.innerHTML = `<strong>${card.example.hanzi}</strong><br>${card.example.pinyin}<br>${card.example.vi}`;

  els.toggleMasteredCardBtn.textContent = isMastered
    ? "✓ Đã thuộc (Nhấn để bỏ)"
    : "✓ Đánh dấu đã thuộc";
  els.toggleMasteredCardBtn.classList.toggle("mastered", isMastered);
}

function renderQuiz(level, lesson) {
  if (!lesson) {
    els.quizContainer.innerHTML = `<p class="muted">Chưa có bài tập cho cấp độ này.</p>`;
    return;
  }
  const levelWords = level.lessons.flatMap((l) => l.words);
  renderQuizSession({
    container: els.quizContainer,
    lesson,
    levelWords,
    onComplete: (score, total) => {
      progress = saveLessonScore(progress, lesson.id, score, total);
      renderAll({ keepQuiz: true });
    },
  });
}

function renderGames(level, lesson) {
  if (cleanupGames) {
    cleanupGames();
    cleanupGames = null;
  }
  if (!lesson) {
    els.gamesContainer.innerHTML = `<p class="muted">Chưa có trò chơi cho cấp độ này.</p>`;
    return;
  }
  const levelWords = level.lessons.flatMap((l) => l.words);
  cleanupGames = renderGamesHub({
    container: els.gamesContainer,
    lesson,
    levelWords,
    getProgress: () => progress,
    onSaveBest: (lessonId, gameType, score) => {
      progress = saveGameBestScore(progress, lessonId, gameType, score);
    },
  });
}

function renderShadowing(lesson) {
  if (cleanupShadowing) {
    cleanupShadowing();
    cleanupShadowing = null;
  }
  if (!lesson) {
    els.shadowingContainer.innerHTML = `<p class="muted">Chưa có bài luyện nói nhại cho cấp độ này.</p>`;
    return;
  }
  cleanupShadowing = renderShadowingSession({
    container: els.shadowingContainer,
    lesson,
    getProgress: () => progress,
    onSaveScore: (sentenceKey, accuracy) => {
      progress = saveShadowingResult(progress, sentenceKey, accuracy);
    },
  });
}

function setMode(mode) {
  stopSpeaking();
  if (activeMode === "shadowing" && mode !== "shadowing" && cleanupShadowing) {
    cleanupShadowing();
    cleanupShadowing = null;
  }
  if (activeMode === "games" && mode !== "games" && cleanupGames) {
    cleanupGames();
    cleanupGames = null;
  }

  activeMode = mode;
  els.modeTabs.forEach((tab) => {
    const isMatch = tab.dataset.mode === mode;
    tab.classList.toggle("active", isMatch);
    tab.setAttribute("aria-selected", String(isMatch));
  });

  els.vocabPanel.hidden = mode !== "vocab";
  els.grammarPanel.hidden = mode !== "grammar";
  els.flashcardPanel.hidden = mode !== "flashcard";
  els.quizPanel.hidden = mode !== "quiz";
  els.gamesPanel.hidden = mode !== "games";
  els.shadowingPanel.hidden = mode !== "shadowing";

  const level = getActiveLevel();
  const lesson = getActiveLesson(level);
  if (mode === "grammar") {
    renderGrammarList(lesson);
  } else if (mode === "flashcard") {
    syncFlashcardPool(lesson);
    renderFlashcard();
  } else if (mode === "quiz") {
    renderQuiz(level, lesson);
  } else if (mode === "games") {
    renderGames(level, lesson);
  } else if (mode === "shadowing") {
    renderShadowing(lesson);
  }
}

function renderAll({ keepQuiz = false } = {}) {
  const level = getActiveLevel();
  const lesson = getActiveLesson(level);
  if (lesson && progress.activeLessonId !== lesson.id) {
    progress = { ...progress, activeLessonId: lesson.id };
    saveProgress(progress);
  }

  applyTheme();
  renderGlobalStats();
  renderLevelTabs();
  renderSidebar(level, lesson);
  renderLessonBanner(level, lesson);
  renderVocabList(lesson);
  renderGrammarList(lesson);

  if (activeMode === "flashcard") {
    renderFlashcard();
  } else if (activeMode === "quiz" && !keepQuiz) {
    renderQuiz(level, lesson);
  } else if (activeMode === "games") {
    renderGames(level, lesson);
  } else if (activeMode === "shadowing") {
    renderShadowing(lesson);
  }
}

function bindEvents() {
  els.themeToggle.addEventListener("click", () => {
    progress = {
      ...progress,
      theme: progress.theme === "dark" ? "light" : "dark",
    };
    saveProgress(progress);
    applyTheme();
  });

  els.resetProgressBtn.addEventListener("click", () => {
    if (window.confirm("Bạn có chắc muốn xóa toàn bộ tiến độ học tập đã lưu?")) {
      stopSpeaking();
      progress = resetAllProgress();
      searchQuery = "";
      els.vocabSearch.value = "";
      syncFlashcardPool(getActiveLesson(getActiveLevel()));
      renderAll();
    }
  });

  els.levelTabs.addEventListener("click", (e) => {
    const btn = e.target.closest("[data-level-id]");
    if (!btn) return;
    stopSpeaking();
    const levelId = btn.getAttribute("data-level-id");
    const targetLevel = CURRICULUM.find((l) => l.id === levelId);
    progress = {
      ...progress,
      activeLevel: levelId,
      activeLessonId: targetLevel?.lessons[0]?.id || null,
    };
    saveProgress(progress);
    syncFlashcardPool(getActiveLesson(targetLevel));
    renderAll();
  });

  els.lessonList.addEventListener("click", (e) => {
    const btn = e.target.closest("[data-lesson-id]");
    if (!btn) return;
    stopSpeaking();
    const lessonId = btn.getAttribute("data-lesson-id");
    progress = { ...progress, activeLessonId: lessonId };
    saveProgress(progress);
    syncFlashcardPool(getActiveLesson(getActiveLevel()));
    renderAll();
  });

  els.modeTabs.forEach((tab) => {
    tab.addEventListener("click", () => setMode(tab.dataset.mode));
  });

  els.vocabSearch.addEventListener("input", (e) => {
    searchQuery = e.target.value;
    renderVocabList(getActiveLesson(getActiveLevel()));
  });

  els.vocabGrid.addEventListener("click", (e) => {
    const speakBtn = e.target.closest("[data-speak]");
    if (speakBtn) {
      const text = speakBtn.getAttribute("data-speak");
      const slow = speakBtn.getAttribute("data-slow") === "true";
      speakChinese(text, slow);
      return;
    }

    const masterBtn = e.target.closest("[data-master-id]");
    if (masterBtn) {
      const wordId = masterBtn.getAttribute("data-master-id");
      progress = toggleMasteredWord(progress, wordId);
      renderAll({ keepQuiz: true });
    }
  });

  els.grammarGrid.addEventListener("click", (e) => {
    const speakBtn = e.target.closest("[data-speak]");
    if (speakBtn) {
      const text = speakBtn.getAttribute("data-speak");
      const slow = speakBtn.getAttribute("data-slow") === "true";
      speakChinese(text, slow);
    }
  });

  els.flashcard.addEventListener("click", (e) => {
    if (e.target.closest("button")) return;
    flashcardState.flipped = !flashcardState.flipped;
    renderFlashcard();
  });

  els.flashcard.addEventListener("keydown", (e) => {
    if (e.code === "Space" || e.code === "Enter") {
      e.preventDefault();
      flashcardState.flipped = !flashcardState.flipped;
      renderFlashcard();
    }
  });

  els.cardSpeakNormal.addEventListener("click", (e) => {
    e.stopPropagation();
    const card = flashcardState.cards[flashcardState.index];
    if (card) speakChinese(card.hanzi, false);
  });

  els.cardSpeakSlow.addEventListener("click", (e) => {
    e.stopPropagation();
    const card = flashcardState.cards[flashcardState.index];
    if (card) speakChinese(card.hanzi, true);
  });

  els.prevCardBtn.addEventListener("click", () => {
    if (!flashcardState.cards.length) return;
    flashcardState.index =
      (flashcardState.index - 1 + flashcardState.cards.length) %
      flashcardState.cards.length;
    flashcardState.flipped = false;
    renderFlashcard();
  });

  els.nextCardBtn.addEventListener("click", () => {
    if (!flashcardState.cards.length) return;
    flashcardState.index =
      (flashcardState.index + 1) % flashcardState.cards.length;
    flashcardState.flipped = false;
    renderFlashcard();
  });

  els.shuffleCardsBtn.addEventListener("click", () => {
    const cards = [...flashcardState.cards];
    for (let i = cards.length - 1; i > 0; i -= 1) {
      const j = Math.floor(Math.random() * (i + 1));
      [cards[i], cards[j]] = [cards[j], cards[i]];
    }
    flashcardState.cards = cards;
    flashcardState.index = 0;
    flashcardState.flipped = false;
    renderFlashcard();
  });

  els.onlyUnmasteredBtn.addEventListener("click", () => {
    flashcardState.onlyUnmastered = !flashcardState.onlyUnmastered;
    syncFlashcardPool(getActiveLesson(getActiveLevel()));
    renderFlashcard();
  });

  els.toggleMasteredCardBtn.addEventListener("click", () => {
    const card = flashcardState.cards[flashcardState.index];
    if (!card) return;
    progress = toggleMasteredWord(progress, card.id);
    if (flashcardState.onlyUnmastered) {
      syncFlashcardPool(getActiveLesson(getActiveLevel()));
    }
    renderAll({ keepQuiz: true });
  });
}

initSpeechVoices((msg) => {
  els.speechStatus.textContent = msg;
});
syncFlashcardPool(getActiveLesson(getActiveLevel()));
bindEvents();
renderAll();
