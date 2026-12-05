import { speakChinese } from "./speech.js";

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

function pickDistractors(pool, target, field, count = 3) {
  const candidates = shuffle(
    pool.filter((item) => item.id !== target.id && item[field] !== target[field])
  );
  return candidates.slice(0, count).map((item) => item[field]);
}

export function buildQuizQuestions(lesson, allLevelWords) {
  const pool = allLevelWords.length >= 4 ? allLevelWords : lesson.words;
  const words = shuffle(lesson.words);
  const questions = [];

  // 1. Nghe chọn nghĩa (2 câu)
  words.slice(0, Math.min(2, words.length)).forEach((word) => {
    const options = shuffle([
      word.meaning,
      ...pickDistractors(pool, word, "meaning", 3),
    ]);
    questions.push({
      type: "listen_meaning",
      label: "Nghe phát âm và chọn nghĩa tiếng Việt đúng",
      word,
      options,
      answer: word.meaning,
    });
  });

  // 2. Nhìn chữ Hán chọn Pinyin (2 câu)
  words.slice(2, Math.min(4, words.length)).forEach((word) => {
    const options = shuffle([
      word.pinyin,
      ...pickDistractors(pool, word, "pinyin", 3),
    ]);
    questions.push({
      type: "hanzi_pinyin",
      label: "Nhìn chữ Hán và chọn phiên âm Pinyin đúng",
      word,
      options,
      answer: word.pinyin,
    });
  });

  // 3. Sắp xếp câu (tối đa 2 câu)
  const sentences = shuffle(lesson.sentences || []).slice(0, 2);
  sentences.forEach((sentence) => {
    questions.push({
      type: "sentence_order",
      label: "Sắp xếp các từ sau thành câu tiếng Trung đúng",
      sentence,
      shuffledTokens: shuffle(
        sentence.tokens.map((token, idx) => ({ id: `${idx}-${token}`, text: token }))
      ),
      answerText: sentence.tokens.join(""),
    });
  });

  return questions;
}

export function renderQuizSession({ container, lesson, levelWords, onComplete }) {
  const questions = buildQuizQuestions(lesson, levelWords);
  let currentIndex = 0;
  let score = 0;
  let answered = false;
  let selectedTokens = [];

  function renderResult() {
    const percent = questions.length
      ? Math.round((score / questions.length) * 100)
      : 0;
    onComplete(score, questions.length);

    container.innerHTML = `
      <div class="quiz-question-card">
        <h3>Hoàn thành bài luyện tập!</h3>
        <p class="quiz-prompt-hanzi">${score} / ${questions.length} câu đúng (${percent}%)</p>
        <p class="muted">${
          percent >= 80
            ? "Tuyệt vời! Bạn đã nắm vững bài học này."
            : "Hãy ôn lại Flashcard thêm một lượt rồi thử lại nhé."
        }</p>
        <div>
          <button id="retryQuizBtn" class="primary-btn" type="button">Làm lại bài tập</button>
        </div>
      </div>
    `;

    container.querySelector("#retryQuizBtn")?.addEventListener("click", () => {
      renderQuizSession({ container, lesson, levelWords, onComplete });
    });
  }

  function renderQuestion() {
    if (currentIndex >= questions.length) {
      renderResult();
      return;
    }

    answered = false;
    selectedTokens = [];
    const q = questions[currentIndex];

    const headerHtml = `
      <div class="quiz-header">
        <strong>Câu ${currentIndex + 1} / ${questions.length}</strong>
        <span class="muted">Điểm hiện tại: ${score}</span>
      </div>
    `;

    if (q.type === "listen_meaning") {
      container.innerHTML = `
        ${headerHtml}
        <div class="quiz-question-card">
          <div>${q.label}</div>
          <div class="audio-group">
            <button id="quizSpeakNormal" class="audio-btn" type="button">🔊 Nghe chuẩn</button>
            <button id="quizSpeakSlow" class="audio-btn slow" type="button">🐢 Nghe chậm</button>
          </div>
          <div class="quiz-options">
            ${q.options
              .map(
                (opt) =>
                  `<button class="quiz-option" data-value="${escapeHtml(opt)}" type="button">${escapeHtml(opt)}</button>`
              )
              .join("")}
          </div>
          <div id="quizFeedback"></div>
          <div id="quizNextWrap"></div>
        </div>
      `;

      speakChinese(q.word.hanzi, false);
      container
        .querySelector("#quizSpeakNormal")
        ?.addEventListener("click", () => speakChinese(q.word.hanzi, false));
      container
        .querySelector("#quizSpeakSlow")
        ?.addEventListener("click", () => speakChinese(q.word.hanzi, true));

      bindChoiceEvents(q, `${q.word.hanzi} (${q.word.pinyin}) — ${q.word.meaning}`);
    } else if (q.type === "hanzi_pinyin") {
      container.innerHTML = `
        ${headerHtml}
        <div class="quiz-question-card">
          <div>${q.label}</div>
          <div class="quiz-prompt-hanzi">${q.word.hanzi}</div>
          <div class="quiz-options">
            ${q.options
              .map(
                (opt) =>
                  `<button class="quiz-option" data-value="${escapeHtml(opt)}" type="button">${escapeHtml(opt)}</button>`
              )
              .join("")}
          </div>
          <div id="quizFeedback"></div>
          <div id="quizNextWrap"></div>
        </div>
      `;

      bindChoiceEvents(q, `${q.word.hanzi} (${q.word.pinyin}) — ${q.word.meaning}`);
    } else {
      container.innerHTML = `
        ${headerHtml}
        <div class="quiz-question-card">
          <div>${q.label}</div>
          <p class="muted">Nghĩa tiếng Việt: <strong>${q.sentence.meaning}</strong></p>
          <div class="sentence-dropzone" id="sentenceDropzone">
            <span class="muted">Nhấn vào các từ bên dưới để ghép câu...</span>
          </div>
          <div class="chip-pool" id="chipPool">
            ${q.shuffledTokens
              .map(
                (tok) =>
                  `<button class="word-chip" data-chip-id="${escapeHtml(tok.id)}" type="button">${escapeHtml(tok.text)}</button>`
              )
              .join("")}
          </div>
          <div class="audio-group">
            <button id="checkSentenceBtn" class="primary-btn" type="button">Kiểm tra câu</button>
            <button id="clearSentenceBtn" class="ghost-btn" type="button">Xóa chọn lại</button>
          </div>
          <div id="quizFeedback"></div>
          <div id="quizNextWrap"></div>
        </div>
      `;

      const dropzone = container.querySelector("#sentenceDropzone");
      const chipPool = container.querySelector("#chipPool");

      const syncSentenceUI = () => {
        if (selectedTokens.length === 0) {
          dropzone.innerHTML =
            '<span class="muted">Nhấn vào các từ bên dưới để ghép câu...</span>';
        } else {
          dropzone.innerHTML = selectedTokens
            .map(
              (tok) =>
                `<button class="word-chip selected" data-selected-id="${escapeHtml(tok.id)}" type="button">${escapeHtml(tok.text)}</button>`
            )
            .join("");
        }

        chipPool.querySelectorAll(".word-chip").forEach((btn) => {
          const id = btn.getAttribute("data-chip-id");
          const isUsed = selectedTokens.some((t) => t.id === id);
          btn.disabled = isUsed || answered;
          btn.style.opacity = isUsed ? "0.4" : "1";
        });
      };

      chipPool.addEventListener("click", (e) => {
        if (answered) return;
        const btn = e.target.closest(".word-chip");
        if (!btn) return;
        const id = btn.getAttribute("data-chip-id");
        const found = q.shuffledTokens.find((t) => t.id === id);
        if (found && !selectedTokens.some((t) => t.id === id)) {
          selectedTokens.push(found);
          syncSentenceUI();
        }
      });

      dropzone.addEventListener("click", (e) => {
        if (answered) return;
        const btn = e.target.closest("[data-selected-id]");
        if (!btn) return;
        const id = btn.getAttribute("data-selected-id");
        selectedTokens = selectedTokens.filter((t) => t.id !== id);
        syncSentenceUI();
      });

      container
        .querySelector("#clearSentenceBtn")
        ?.addEventListener("click", () => {
          if (answered) return;
          selectedTokens = [];
          syncSentenceUI();
        });

      container
        .querySelector("#checkSentenceBtn")
        ?.addEventListener("click", () => {
          if (answered || selectedTokens.length === 0) return;
          answered = true;
          const userAnswer = selectedTokens.map((t) => t.text).join("");
          const isCorrect = userAnswer === q.answerText;
          if (isCorrect) score += 1;
          speakChinese(q.answerText, false);
          showFeedback(
            isCorrect,
            `Đáp án đúng: ${q.answerText} (${q.sentence.pinyin})`
          );
          syncSentenceUI();
        });
    }
  }

  function bindChoiceEvents(q, detailText) {
    const optionButtons = container.querySelectorAll(".quiz-option");
    optionButtons.forEach((btn) => {
      btn.addEventListener("click", () => {
        if (answered) return;
        answered = true;
        const picked = btn.getAttribute("data-value");
        const isCorrect = picked === q.answer;
        if (isCorrect) score += 1;

        optionButtons.forEach((optBtn) => {
          const val = optBtn.getAttribute("data-value");
          if (val === q.answer) optBtn.classList.add("correct");
          else if (val === picked && !isCorrect) optBtn.classList.add("wrong");
          optBtn.disabled = true;
        });

        showFeedback(isCorrect, detailText);
      });
    });
  }

  function showFeedback(isCorrect, detailText) {
    const feedbackEl = container.querySelector("#quizFeedback");
    const nextWrap = container.querySelector("#quizNextWrap");
    feedbackEl.className = `quiz-feedback ${isCorrect ? "ok" : "err"}`;
    feedbackEl.textContent = `${isCorrect ? "Chính xác!" : "Chưa đúng."} ${detailText}`;

    nextWrap.innerHTML = `<button id="nextQuestionBtn" class="primary-btn" type="button">${
      currentIndex + 1 < questions.length ? "Câu tiếp theo →" : "Xem kết quả"
    }</button>`;
    nextWrap.querySelector("#nextQuestionBtn")?.addEventListener("click", () => {
      currentIndex += 1;
      renderQuestion();
    });
  }

  renderQuestion();
}
