import { speakChinese, stopSpeaking } from "./speech.js";

function escapeHtml(str) {
  return String(str)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

function shuffle(items) {
  const copy = [...items];
  for (let i = copy.length - 1; i > 0; i -= 1) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

function pickUniqueDistractors(pool, target, field, count = 3) {
  const seen = new Set([target[field]]);
  const results = [];
  for (const item of shuffle(pool)) {
    const val = item[field];
    if (val && !seen.has(val)) {
      seen.add(val);
      results.push(val);
      if (results.length >= count) break;
    }
  }
  return results;
}

export function buildFillBlankQuestions(lesson, levelWords) {
  if (!lesson || !Array.isArray(lesson.words)) return [];
  const pool = levelWords.length >= 4 ? levelWords : lesson.words;
  const candidates = shuffle(lesson.words).filter(
    (w) => w.example?.hanzi && w.example.hanzi.includes(w.hanzi)
  );

  return candidates.slice(0, 8).map((word) => {
    const blankedSentence = word.example.hanzi.replace(word.hanzi, "____");
    const distractors = pickUniqueDistractors(pool, word, "hanzi", 3);
    const options = shuffle([word.hanzi, ...distractors]);
    return {
      word,
      blankedSentence,
      fullSentence: word.example.hanzi,
      pinyin: word.example.pinyin,
      vi: word.example.vi,
      answer: word.hanzi,
      options,
    };
  });
}

export function buildChoiceAdvanceQuestions(lesson, levelWords) {
  if (!lesson || !Array.isArray(lesson.words)) return [];
  const pool = levelWords.length >= 4 ? levelWords : lesson.words;
  return shuffle(lesson.words)
    .slice(0, 8)
    .map((word, idx) => {
      const askMeaning = idx % 2 === 0;
      if (askMeaning) {
        const distractors = pickUniqueDistractors(pool, word, "meaning", 3);
        return {
          mode: "hanzi_to_meaning",
          prompt: word.hanzi,
          subPrompt: word.pinyin,
          speakText: word.hanzi,
          answer: word.meaning,
          options: shuffle([word.meaning, ...distractors]),
          word,
        };
      }
      const distractors = pickUniqueDistractors(pool, word, "hanzi", 3);
      return {
        mode: "meaning_to_hanzi",
        prompt: word.meaning,
        subPrompt: "Chọn chữ Hán tương ứng",
        speakText: word.hanzi,
        answer: word.hanzi,
        options: shuffle([word.hanzi, ...distractors]),
        word,
      };
    });
}

export function buildMatchPairsRound(lesson) {
  if (!lesson || !Array.isArray(lesson.words)) return { left: [], right: [] };
  const picked = shuffle(lesson.words).slice(0, Math.min(5, lesson.words.length));
  return {
    left: shuffle(picked.map((w) => ({ id: w.id, text: w.hanzi, pinyin: w.pinyin }))),
    right: shuffle(picked.map((w) => ({ id: w.id, text: w.meaning }))),
  };
}

export function renderGamesHub({
  container,
  lesson,
  levelWords,
  getProgress,
  onSaveBest,
}) {
  if (!lesson || !lesson.words?.length) {
    container.innerHTML = `<p class="muted">Bài học này chưa có dữ liệu trò chơi.</p>`;
    return () => {};
  }

  let disposed = false;
  let activeTimer = null;
  let activeGame = "fill_blank";

  // State chung & riêng cho từng trò chơi
  let fillState = null;
  let choiceState = null;
  let matchState = null;

  function clearTimer() {
    if (activeTimer !== null) {
      window.clearTimeout(activeTimer);
      activeTimer = null;
    }
  }

  function cleanup() {
    disposed = true;
    clearTimer();
    stopSpeaking();
  }

  function initFillGame() {
    clearTimer();
    fillState = {
      questions: buildFillBlankQuestions(lesson, levelWords),
      index: 0,
      score: 0,
      streak: 0,
      solved: false,
      wrongSet: new Set(),
      feedback: "",
    };
  }

  function initChoiceGame() {
    clearTimer();
    choiceState = {
      questions: buildChoiceAdvanceQuestions(lesson, levelWords),
      index: 0,
      score: 0,
      streak: 0,
      solved: false,
      wrongSet: new Set(),
      feedback: "",
    };
  }

  function initMatchGame() {
    clearTimer();
    const round = buildMatchPairsRound(lesson);
    matchState = {
      left: round.left,
      right: round.right,
      selectedLeft: null,
      selectedRight: null,
      matchedIds: new Set(),
      mismatchIds: null,
      mistakes: 0,
      score: 0,
    };
  }

  initFillGame();
  initChoiceGame();
  initMatchGame();

  function renderHeaderTabs() {
    const prog = getProgress();
    const bestFill = prog.gameBestScores?.[`${lesson.id}::fill_blank`] || 0;
    const bestChoice = prog.gameBestScores?.[`${lesson.id}::speed_choice`] || 0;
    const bestMatch = prog.gameBestScores?.[`${lesson.id}::match_pairs`] || 0;

    return `
      <div class="games-selector" role="tablist" aria-label="Chọn trò chơi">
        <button class="game-pill ${activeGame === "fill_blank" ? "active" : ""}" data-game="fill_blank" type="button">
          <span>🧩 Điền từ vào câu</span>
          <small>Kỷ lục: ${bestFill}đ</small>
        </button>
        <button class="game-pill ${activeGame === "speed_choice" ? "active" : ""}" data-game="speed_choice" type="button">
          <span>⚡ Chọn 1/4 đúng qua câu</span>
          <small>Kỷ lục: ${bestChoice}đ</small>
        </button>
        <button class="game-pill ${activeGame === "match_pairs" ? "active" : ""}" data-game="match_pairs" type="button">
          <span>🔗 Ghép cặp Từ – Nghĩa</span>
          <small>Kỷ lục: ${bestMatch}đ</small>
        </button>
      </div>
    `;
  }

  function renderFillGameBody() {
    const { questions, index, score, streak, solved, wrongSet, feedback } = fillState;
    if (!questions.length) {
      return `<p class="muted">Chưa có câu điền từ cho bài học này.</p>`;
    }
    if (index >= questions.length) {
      return `
        <div class="game-card game-finish">
          <h3>🎉 Hoàn thành Điền từ vào câu!</h3>
          <p class="game-final-score">${score} điểm</p>
          <p class="muted">Bạn đã hoàn thành toàn bộ ${questions.length} câu ghép nghĩa.</p>
          <button id="restartGameBtn" class="primary-btn" type="button">🔄 Chơi lại lượt mới</button>
        </div>
      `;
    }

    const q = questions[index];
    const sentenceDisplay = solved
      ? escapeHtml(q.fullSentence).replace(
          escapeHtml(q.answer),
          `<span class="blank-filled">${escapeHtml(q.answer)}</span>`
        )
      : escapeHtml(q.blankedSentence).replace(
          "____",
          `<span class="blank-slot">____</span>`
        );

    return `
      <div class="game-status-bar">
        <span>Câu <strong>${index + 1} / ${questions.length}</strong></span>
        <div class="game-badges">
          <span class="stat-pill">🔥 Chuỗi đúng: <strong>${streak}</strong></span>
          <span class="stat-pill">🏆 Điểm: <strong>${score}</strong></span>
        </div>
      </div>

      <div class="game-card">
        <p class="muted">Chọn từ thích hợp điền vào chỗ trống để câu đúng nghĩa:</p>
        <div class="game-sentence-hanzi">${sentenceDisplay}</div>
        <div class="game-sentence-vi">Nghĩa: <strong>${escapeHtml(q.vi)}</strong></div>
        ${
          solved
            ? `<div class="game-pinyin-reveal">${escapeHtml(q.pinyin)}</div>`
            : ""
        }

        <div class="quiz-options">
          ${q.options
            .map((opt) => {
              const isWrong = wrongSet.has(opt);
              const isCorrect = solved && opt === q.answer;
              return `
                <button
                  class="quiz-option game-hanzi-opt ${isCorrect ? "correct" : ""} ${isWrong ? "wrong" : ""}"
                  data-fill-opt="${escapeHtml(opt)}"
                  type="button"
                  ${solved || isWrong ? "disabled" : ""}
                >${escapeHtml(opt)}</button>
              `;
            })
            .join("")}
        </div>

        ${
          feedback
            ? `<div class="quiz-feedback ${solved ? "ok" : "err"}">${escapeHtml(feedback)}</div>`
            : ""
        }
        ${
          solved
            ? `<div class="audio-group">
                <button id="gameSpeakSentenceBtn" class="audio-btn" type="button">🔊 Nghe cả câu</button>
                <button id="gameNextBtn" class="primary-btn" type="button">${
                  index + 1 < questions.length ? "Câu tiếp theo →" : "Xem tổng kết"
                }</button>
              </div>`
            : ""
        }
      </div>
    `;
  }

  function renderChoiceGameBody() {
    const { questions, index, score, streak, solved, wrongSet, feedback } = choiceState;
    if (!questions.length) {
      return `<p class="muted">Chưa có câu hỏi cho bài học này.</p>`;
    }
    if (index >= questions.length) {
      return `
        <div class="game-card game-finish">
          <h3>⚡ Tuyệt vời! Bạn đã vượt qua ${questions.length} câu!</h3>
          <p class="game-final-score">${score} điểm</p>
          <p class="muted">Chọn đúng đáp án giúp nâng chuỗi combo và ghi điểm cao hơn.</p>
          <button id="restartGameBtn" class="primary-btn" type="button">🔄 Chơi lại lượt mới</button>
        </div>
      `;
    }

    const q = questions[index];
    return `
      <div class="game-status-bar">
        <span>Câu <strong>${index + 1} / ${questions.length}</strong></span>
        <div class="game-badges">
          <span class="stat-pill">🔥 Combo: <strong>${streak}</strong></span>
          <span class="stat-pill">🏆 Điểm: <strong>${score}</strong></span>
        </div>
      </div>

      <div class="game-card">
        <div class="game-prompt-row">
          <div>
            <p class="muted">${
              q.mode === "hanzi_to_meaning"
                ? "Chọn nghĩa tiếng Việt đúng (chọn đúng để qua câu tiếp theo):"
                : "Chọn chữ Hán đúng (chọn đúng để qua câu tiếp theo):"
            }</p>
            <div class="${
              q.mode === "hanzi_to_meaning" ? "quiz-prompt-hanzi" : "game-prompt-vi"
            }">${escapeHtml(q.prompt)}</div>
            <p class="muted">${escapeHtml(q.subPrompt)}</p>
          </div>
          <button id="choiceSpeakBtn" class="audio-btn" type="button">🔊 Nghe</button>
        </div>

        <div class="quiz-options">
          ${q.options
            .map((opt) => {
              const isWrong = wrongSet.has(opt);
              const isCorrect = solved && opt === q.answer;
              return `
                <button
                  class="quiz-option ${q.mode === "meaning_to_hanzi" ? "game-hanzi-opt" : ""} ${isCorrect ? "correct" : ""} ${isWrong ? "wrong" : ""}"
                  data-choice-opt="${escapeHtml(opt)}"
                  type="button"
                  ${solved || isWrong ? "disabled" : ""}
                >${escapeHtml(opt)}</button>
              `;
            })
            .join("")}
        </div>

        ${
          feedback
            ? `<div class="quiz-feedback ${solved ? "ok" : "err"}">${escapeHtml(feedback)}</div>`
            : ""
        }
      </div>
    `;
  }

  function renderMatchGameBody() {
    const { left, right, selectedLeft, selectedRight, matchedIds, mismatchIds, mistakes, score } =
      matchState;
    const allMatched = left.length > 0 && matchedIds.size === left.length;

    if (allMatched) {
      return `
        <div class="game-card game-finish">
          <h3>🔗 Ghép cặp hoàn tất!</h3>
          <p class="game-final-score">${score} điểm</p>
          <p class="muted">Số lần chọn nhầm: ${mistakes}</p>
          <button id="restartGameBtn" class="primary-btn" type="button">🔄 Chơi ván mới</button>
        </div>
      `;
    }

    return `
      <div class="game-status-bar">
        <span>Đã ghép: <strong>${matchedIds.size} / ${left.length}</strong> cặp</span>
        <div class="game-badges">
          <span class="stat-pill">❌ Nhầm: <strong>${mistakes}</strong></span>
          <span class="stat-pill">🏆 Điểm: <strong>${score}</strong></span>
        </div>
      </div>

      <div class="game-card">
        <p class="muted">Chọn 1 thẻ chữ Hán bên trái và 1 nghĩa tiếng Việt tương ứng bên phải:</p>
        <div class="match-columns">
          <div class="match-col">
            ${left
              .map((item) => {
                const isMatched = matchedIds.has(item.id);
                const isSelected = selectedLeft === item.id;
                const isMismatch = mismatchIds?.left === item.id;
                return `
                  <button
                    class="match-tile match-hanzi ${isMatched ? "matched" : ""} ${isSelected ? "selected" : ""} ${isMismatch ? "mismatch" : ""}"
                    data-match-left="${escapeHtml(item.id)}"
                    type="button"
                    ${isMatched ? "disabled" : ""}
                  >
                    <span>${escapeHtml(item.text)}</span>
                    <small>${escapeHtml(item.pinyin)}</small>
                  </button>
                `;
              })
              .join("")}
          </div>
          <div class="match-col">
            ${right
              .map((item) => {
                const isMatched = matchedIds.has(item.id);
                const isSelected = selectedRight === item.id;
                const isMismatch = mismatchIds?.right === item.id;
                return `
                  <button
                    class="match-tile ${isMatched ? "matched" : ""} ${isSelected ? "selected" : ""} ${isMismatch ? "mismatch" : ""}"
                    data-match-right="${escapeHtml(item.id)}"
                    type="button"
                    ${isMatched ? "disabled" : ""}
                  >${escapeHtml(item.text)}</button>
                `;
              })
              .join("")}
          </div>
        </div>
      </div>
    `;
  }

  function render() {
    if (disposed) return;
    let bodyHtml = "";
    if (activeGame === "fill_blank") bodyHtml = renderFillGameBody();
    else if (activeGame === "speed_choice") bodyHtml = renderChoiceGameBody();
    else bodyHtml = renderMatchGameBody();

    container.innerHTML = `${renderHeaderTabs()}${bodyHtml}`;
    bindEvents();
  }

  function bindEvents() {
    container.querySelectorAll("[data-game]").forEach((btn) => {
      btn.addEventListener("click", () => {
        clearTimer();
        stopSpeaking();
        activeGame = btn.getAttribute("data-game");
        render();
      });
    });

    container.querySelector("#restartGameBtn")?.addEventListener("click", () => {
      if (activeGame === "fill_blank") initFillGame();
      else if (activeGame === "speed_choice") initChoiceGame();
      else initMatchGame();
      render();
    });

    // 1. Fill-in-the-blank events
    container.querySelectorAll("[data-fill-opt]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const q = fillState.questions[fillState.index];
        if (!q || fillState.solved) return;
        const picked = btn.getAttribute("data-fill-opt");
        if (picked === q.answer) {
          fillState.solved = true;
          fillState.streak += 1;
          const bonus = fillState.wrongSet.size === 0 ? 10 + fillState.streak * 2 : 5;
          fillState.score += bonus;
          fillState.feedback = `Chính xác! (+${bonus} điểm) — ${q.fullSentence}`;
          speakChinese(q.fullSentence, false);
          if (fillState.index + 1 >= fillState.questions.length) {
            onSaveBest(lesson.id, "fill_blank", fillState.score);
          }
        } else {
          fillState.wrongSet.add(picked);
          fillState.streak = 0;
          fillState.feedback = "Chưa khớp nghĩa câu, hãy chọn từ khác!";
        }
        render();
      });
    });

    container.querySelector("#gameSpeakSentenceBtn")?.addEventListener("click", () => {
      const q = fillState.questions[fillState.index];
      if (q) speakChinese(q.fullSentence, false);
    });

    container.querySelector("#gameNextBtn")?.addEventListener("click", () => {
      fillState.index += 1;
      fillState.solved = false;
      fillState.wrongSet = new Set();
      fillState.feedback = "";
      if (fillState.index >= fillState.questions.length) {
        onSaveBest(lesson.id, "fill_blank", fillState.score);
      }
      render();
    });

    // 2. Speed 1-of-4 choice (correct -> auto advance)
    container.querySelector("#choiceSpeakBtn")?.addEventListener("click", () => {
      const q = choiceState.questions[choiceState.index];
      if (q) speakChinese(q.speakText, false);
    });

    container.querySelectorAll("[data-choice-opt]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const q = choiceState.questions[choiceState.index];
        if (!q || choiceState.solved) return;
        const picked = btn.getAttribute("data-choice-opt");
        if (picked === q.answer) {
          choiceState.solved = true;
          choiceState.streak += 1;
          const gained = choiceState.wrongSet.size === 0 ? 10 + choiceState.streak * 2 : 5;
          choiceState.score += gained;
          choiceState.feedback = `Đúng rồi! (+${gained} điểm) Đang chuyển câu tiếp theo...`;
          speakChinese(q.speakText, false);
          render();

          clearTimer();
          activeTimer = window.setTimeout(() => {
            if (disposed) return;
            choiceState.index += 1;
            choiceState.solved = false;
            choiceState.wrongSet = new Set();
            choiceState.feedback = "";
            if (choiceState.index >= choiceState.questions.length) {
              onSaveBest(lesson.id, "speed_choice", choiceState.score);
            }
            render();
          }, 750);
        } else {
          choiceState.wrongSet.add(picked);
          choiceState.streak = 0;
          choiceState.feedback = "Chưa đúng! Hãy chọn đáp án đúng để qua câu tiếp theo.";
          render();
        }
      });
    });

    // 3. Match pairs events
    const evaluateMatchAttempt = () => {
      if (!matchState.selectedLeft || !matchState.selectedRight) {
        render();
        return;
      }
      if (matchState.selectedLeft === matchState.selectedRight) {
        matchState.matchedIds.add(matchState.selectedLeft);
        matchState.score += 20;
        const matchedWord = lesson.words.find((w) => w.id === matchState.selectedLeft);
        if (matchedWord) speakChinese(matchedWord.hanzi, false);
        matchState.selectedLeft = null;
        matchState.selectedRight = null;
        if (matchState.matchedIds.size === matchState.left.length) {
          onSaveBest(lesson.id, "match_pairs", matchState.score);
        }
        render();
      } else {
        matchState.mistakes += 1;
        matchState.score = Math.max(0, matchState.score - 5);
        matchState.mismatchIds = {
          left: matchState.selectedLeft,
          right: matchState.selectedRight,
        };
        matchState.selectedLeft = null;
        matchState.selectedRight = null;
        render();

        clearTimer();
        activeTimer = window.setTimeout(() => {
          if (disposed) return;
          matchState.mismatchIds = null;
          render();
        }, 450);
      }
    };

    container.querySelectorAll("[data-match-left]").forEach((btn) => {
      btn.addEventListener("click", () => {
        if (matchState.mismatchIds) return;
        matchState.selectedLeft = btn.getAttribute("data-match-left");
        evaluateMatchAttempt();
      });
    });

    container.querySelectorAll("[data-match-right]").forEach((btn) => {
      btn.addEventListener("click", () => {
        if (matchState.mismatchIds) return;
        matchState.selectedRight = btn.getAttribute("data-match-right");
        evaluateMatchAttempt();
      });
    });
  }

  render();
  return cleanup;
}
