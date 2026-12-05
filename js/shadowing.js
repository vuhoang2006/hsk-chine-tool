import {
  createChineseRecognizer,
  isSpeechRecognitionSupported,
  speakChinese,
  stopSpeaking,
} from "./speech.js";
import { getLessonShadowingStats } from "./storage.js";

const PUNCT_REGEX = /[，。！？、,.!?；;：“”"'‘’（）()\s]/g;

export function normalizeChineseText(text) {
  return String(text || "").replace(PUNCT_REGEX, "").trim();
}

export function evaluatePronunciation(expectedHanzi, spokenHanzi) {
  const expectedClean = normalizeChineseText(expectedHanzi);
  const spokenClean = normalizeChineseText(spokenHanzi);
  const expChars = Array.from(expectedClean);
  const spkChars = Array.from(spokenClean);

  if (!expChars.length) {
    return { accuracy: 0, charResults: [], expectedClean, spokenClean };
  }

  const m = expChars.length;
  const n = spkChars.length;
  const dp = Array.from({ length: m + 1 }, () => new Array(n + 1).fill(0));

  for (let i = 1; i <= m; i += 1) {
    for (let j = 1; j <= n; j += 1) {
      if (expChars[i - 1] === spkChars[j - 1]) {
        dp[i][j] = dp[i - 1][j - 1] + 1;
      } else {
        dp[i][j] = Math.max(dp[i - 1][j], dp[i][j - 1]);
      }
    }
  }

  const matchedFlags = new Array(m).fill(false);
  let i = m;
  let j = n;
  while (i > 0 && j > 0) {
    if (expChars[i - 1] === spkChars[j - 1]) {
      matchedFlags[i - 1] = true;
      i -= 1;
      j -= 1;
    } else if (dp[i - 1][j] >= dp[i][j - 1]) {
      i -= 1;
    } else {
      j -= 1;
    }
  }

  const matchedCount = matchedFlags.filter(Boolean).length;
  const accuracy = Math.round((matchedCount / m) * 100);
  const charResults = expChars.map((char, idx) => ({
    char,
    matched: matchedFlags[idx],
  }));

  return { accuracy, charResults, expectedClean, spokenClean };
}

export function getShadowingSentences(lesson) {
  if (!lesson || !Array.isArray(lesson.words)) return [];
  return lesson.words
    .filter((w) => w.example && w.example.hanzi)
    .map((w, idx) => ({
      key: `${lesson.id}::${idx}`,
      hanzi: w.example.hanzi,
      pinyin: w.example.pinyin,
      vi: w.example.vi,
    }));
}

export function renderShadowingSession({
  container,
  lesson,
  getProgress,
  onSaveScore,
}) {
  const sentences = getShadowingSentences(lesson);
  if (!sentences.length) {
    container.innerHTML = `<p class="muted">Bài học này chưa có câu luyện nói nhại.</p>`;
    return () => {};
  }

  let currentIndex = 0;
  let showMeaning = true;
  let rate = 1.0;
  let isLooping = false;
  let loopTimerId = null;

  let isRecording = false;
  let disposed = false;
  let currentPlaybackAudio = null;
  let recognizer = null;
  let mediaRecorder = null;
  let mediaStream = null;
  let audioChunks = [];
  let recordedAudioUrl = null;
  let liveTranscript = "";
  let lastEvaluation = null;
  let statusMessage = "";

  function clearLoop() {
    isLooping = false;
    if (loopTimerId !== null) {
      window.clearTimeout(loopTimerId);
      loopTimerId = null;
    }
    stopSpeaking();
  }

  function stopMediaResources() {
    if (mediaRecorder && mediaRecorder.state !== "inactive") {
      try {
        mediaRecorder.stop();
      } catch {
        // Ignore stop errors
      }
    }
    if (mediaStream) {
      mediaStream.getTracks().forEach((track) => track.stop());
      mediaStream = null;
    }
  }

  function stopRecording({ abortRecognition = false } = {}) {
    isRecording = false;
    if (recognizer) {
      try {
        if (abortRecognition) recognizer.abort();
        else recognizer.stop();
      } catch {
        // Ignore recognition stop errors
      }
      recognizer = null;
    }
    stopMediaResources();
  }

  function stopPlaybackAudio() {
    if (currentPlaybackAudio) {
      try {
        currentPlaybackAudio.pause();
        currentPlaybackAudio.currentTime = 0;
      } catch {
        // Ignore playback stop errors
      }
      currentPlaybackAudio = null;
    }
  }

  function revokeAudioUrl() {
    stopPlaybackAudio();
    if (recordedAudioUrl) {
      URL.revokeObjectURL(recordedAudioUrl);
      recordedAudioUrl = null;
    }
  }

  function cleanup() {
    disposed = true;
    clearLoop();
    stopRecording({ abortRecognition: true });
    revokeAudioUrl();
  }

  function playSampleOnce() {
    if (disposed) return;
    const item = sentences[currentIndex];
    if (!item) return;
    speakChinese(item.hanzi, {
      rate,
      onEnd: () => {
        if (disposed || !isLooping) return;
        loopTimerId = window.setTimeout(() => {
          if (!disposed && isLooping) playSampleOnce();
        }, 2500);
      },
      onError: () => {
        if (disposed) return;
        if (isLooping) {
          clearLoop();
          statusMessage = "Không thể phát âm mẫu trên trình duyệt này.";
          render();
        }
      },
    });
  }

  async function startRecording() {
    clearLoop();
    revokeAudioUrl();
    liveTranscript = "";
    lastEvaluation = null;
    statusMessage = "Đang nghe... Hãy đọc to câu tiếng Trung trên màn hình.";
    isRecording = true;

    const item = sentences[currentIndex];

    // 1. MediaRecorder để người học nghe lại giọng của mình
    if (
      typeof navigator !== "undefined" &&
      navigator.mediaDevices &&
      typeof navigator.mediaDevices.getUserMedia === "function" &&
      typeof MediaRecorder !== "undefined"
    ) {
      try {
        const acquiredStream = await navigator.mediaDevices.getUserMedia({ audio: true });
        if (disposed || !isRecording) {
          acquiredStream.getTracks().forEach((track) => track.stop());
          return;
        }
        mediaStream = acquiredStream;
        audioChunks = [];
        mediaRecorder = new MediaRecorder(mediaStream);
        mediaRecorder.ondataavailable = (e) => {
          if (e.data && e.data.size > 0) audioChunks.push(e.data);
        };
        mediaRecorder.onstop = () => {
          if (disposed) return;
          if (audioChunks.length > 0) {
            const blobOptions = mediaRecorder?.mimeType
              ? { type: mediaRecorder.mimeType }
              : undefined;
            const blob = new Blob(audioChunks, blobOptions);
            revokeAudioUrl();
            recordedAudioUrl = URL.createObjectURL(blob);
          }
          render();
        };
        mediaRecorder.start();
      } catch {
        if (disposed) return;
        statusMessage =
          "Không truy cập được micro để ghi âm phát lại (vẫn thử nhận diện giọng nói nếu trình duyệt hỗ trợ).";
      }
    }

    if (disposed || !isRecording) {
      stopMediaResources();
      return;
    }

    // 2. Web Speech Recognition (zh-CN)
    if (!isSpeechRecognitionSupported()) {
      isRecording = false;
      stopMediaResources();
      statusMessage =
        "Trình duyệt của bạn chưa hỗ trợ Web Speech Recognition (hãy dùng Chrome hoặc Edge bản mới).";
      render();
      return;
    }

    recognizer = createChineseRecognizer();
    let finalText = "";

    recognizer.onresult = (event) => {
      if (disposed) return;
      let interim = "";
      for (let i = event.resultIndex; i < event.results.length; i += 1) {
        const res = event.results[i];
        if (res.isFinal) {
          finalText += res[0].transcript;
        } else {
          interim += res[0].transcript;
        }
      }
      liveTranscript = (finalText + interim).trim();
      const transcriptEl = container.querySelector("#shadowingTranscript");
      if (transcriptEl) {
        transcriptEl.textContent = liveTranscript || "Đang nhận diện...";
      }
    };

    recognizer.onerror = (event) => {
      if (disposed) return;
      isRecording = false;
      stopMediaResources();
      statusMessage =
        event.error === "not-allowed"
          ? "Bạn đã từ chối quyền sử dụng micro. Vui lòng cấp quyền để chấm điểm."
          : `Lỗi nhận diện giọng nói (${event.error}). Hãy thử lại.`;
      render();
    };

    recognizer.onend = () => {
      if (disposed) return;
      const spoken = (finalText || liveTranscript).trim();
      isRecording = false;
      stopMediaResources();
      recognizer = null;

      if (spoken) {
        lastEvaluation = evaluatePronunciation(item.hanzi, spoken);
        onSaveScore(item.key, lastEvaluation.accuracy);
        statusMessage = `Hoàn thành chấm điểm: ${lastEvaluation.accuracy}%`;
      } else if (!statusMessage.startsWith("Bạn đã từ chối")) {
        statusMessage = "Chưa nghe rõ giọng nói. Hãy bấm Micro và thử lại.";
      }
      render();
    };

    try {
      recognizer.start();
      render();
    } catch {
      isRecording = false;
      stopMediaResources();
      statusMessage = "Không thể khởi động nhận diện giọng nói.";
      render();
    }
  }

  function render() {
    const item = sentences[currentIndex];
    const progress = getProgress();
    const stats = getLessonShadowingStats(progress, lesson.id, sentences.length);
    const savedSentence = progress.shadowingScores?.[item.key];

    const speeds = [
      { value: 0.7, label: "0.7x Chậm" },
      { value: 1.0, label: "1.0x Chuẩn" },
      { value: 1.2, label: "1.2x Nhanh" },
    ];

    const diffHtml = lastEvaluation
      ? `
        <div class="shadowing-result-card">
          <div class="shadowing-score-row">
            <strong>Kết quả chấm điểm từng chữ:</strong>
            <span class="shadowing-score-badge ${
              lastEvaluation.accuracy >= 80
                ? "high"
                : lastEvaluation.accuracy >= 60
                ? "mid"
                : "low"
            }">${lastEvaluation.accuracy}% chính xác</span>
          </div>
          <div class="char-diff" aria-label="So sánh từng chữ Hán">
            ${lastEvaluation.charResults
              .map(
                (c) =>
                  `<span class="char-token ${c.matched ? "char-match" : "char-miss"}" title="${c.matched ? "Đọc đúng" : "Chưa khớp"}">${c.char}</span>`
              )
              .join("")}
          </div>
          <div class="char-legend">
            <span>🟢 Xanh: Đọc đúng</span>
            <span>🔴 Đỏ: Đọc thiếu / chưa khớp</span>
          </div>
          <p class="muted">Bạn đã đọc: <strong>${lastEvaluation.spokenClean || "(trống)"}</strong></p>
        </div>
      `
      : "";

    container.innerHTML = `
      <div class="shadowing-header">
        <div class="shadowing-nav-info">
          <strong>Câu ${currentIndex + 1} / ${sentences.length}</strong>
          <span class="stat-pill">Đã đạt bài này: <strong>${stats.completedCount}/${stats.totalSentences}</strong> câu</span>
          <span class="stat-pill">Điểm câu này: <strong>${
            savedSentence ? `${savedSentence.bestScore}%` : "Chưa có"
          }</strong></span>
        </div>
        <div class="shadowing-nav-btns">
          <button id="prevShadowBtn" class="secondary-btn" type="button">← Câu trước</button>
          <button id="nextShadowBtn" class="secondary-btn" type="button">Câu sau →</button>
        </div>
      </div>

      <div class="shadowing-card">
        <div class="shadowing-sentence-box">
          <div class="shadowing-hanzi">${item.hanzi}</div>
          <div class="shadowing-pinyin">${item.pinyin}</div>
          <div class="shadowing-meaning-row">
            <button id="toggleMeaningBtn" class="ghost-btn" type="button">
              ${showMeaning ? "🙈 Ẩn nghĩa tiếng Việt" : "👁️ Hiện nghĩa tiếng Việt"}
            </button>
            ${
              showMeaning
                ? `<p class="shadowing-vi">${item.vi}</p>`
                : `<p class="muted">Đã ẩn nghĩa tiếng Việt để tự kiểm tra.</p>`
            }
          </div>
        </div>

        <div class="shadowing-controls-group">
          <div class="speed-control-wrap">
            <span class="speed-label">Tốc độ đọc:</span>
            <div class="speed-pills" role="group" aria-label="Tốc độ đọc mẫu">
              ${speeds
                .map(
                  (s) =>
                    `<button class="speed-pill ${rate === s.value ? "active" : ""}" data-rate="${s.value}" type="button" aria-pressed="${rate === s.value}">${s.label}</button>`
                )
                .join("")}
            </div>
          </div>
          <div class="audio-group">
            <button id="shadowPlayBtn" class="audio-btn" type="button">🔊 Nghe mẫu</button>
            <button id="shadowLoopBtn" class="loop-btn ${isLooping ? "active" : ""}" type="button" aria-pressed="${isLooping}">
              ${isLooping ? "⏹️ Dừng lặp (Loop)" : "🔁 Lặp lại câu (2.5s nghỉ)"}
            </button>
          </div>
        </div>

        <div class="shadowing-record-box">
          <div class="recording-banner">
            <div class="recording-indicator ${isRecording ? "active" : ""}" aria-live="polite">
              <span class="recording-dot" aria-hidden="true"></span>
              <span>${isRecording ? "Đang ghi âm & nhận diện..." : "Sẵn sàng ghi âm"}</span>
            </div>
            <div class="audio-group">
              <button id="shadowMicBtn" class="mic-btn ${isRecording ? "recording" : ""}" type="button">
                ${isRecording ? "⏹️ Dừng ghi âm" : "🎤 Bấm để nói nhại"}
              </button>
              <button id="shadowPlaybackBtn" class="secondary-btn" type="button" ${
                recordedAudioUrl ? "" : "disabled"
              }>
                ▶️ Nghe lại giọng của mình
              </button>
            </div>
          </div>

          <div class="shadowing-live-box">
            <span class="muted">Nhận diện thời gian thực:</span>
            <strong id="shadowingTranscript">${
              liveTranscript || (isRecording ? "Đang lắng nghe..." : "Chưa có dữ liệu")
            }</strong>
          </div>

          ${statusMessage ? `<p class="shadowing-status">${statusMessage}</p>` : ""}
          ${diffHtml}
        </div>
      </div>
    `;

    container.querySelector("#prevShadowBtn")?.addEventListener("click", () => {
      clearLoop();
      stopRecording({ abortRecognition: true });
      revokeAudioUrl();
      liveTranscript = "";
      lastEvaluation = null;
      statusMessage = "";
      currentIndex = (currentIndex - 1 + sentences.length) % sentences.length;
      render();
    });

    container.querySelector("#nextShadowBtn")?.addEventListener("click", () => {
      clearLoop();
      stopRecording({ abortRecognition: true });
      revokeAudioUrl();
      liveTranscript = "";
      lastEvaluation = null;
      statusMessage = "";
      currentIndex = (currentIndex + 1) % sentences.length;
      render();
    });

    container
      .querySelector("#toggleMeaningBtn")
      ?.addEventListener("click", () => {
        showMeaning = !showMeaning;
        render();
      });

    container.querySelectorAll("[data-rate]").forEach((btn) => {
      btn.addEventListener("click", () => {
        rate = Number(btn.getAttribute("data-rate"));
        render();
      });
    });

    container.querySelector("#shadowPlayBtn")?.addEventListener("click", () => {
      clearLoop();
      playSampleOnce();
      render();
    });

    container.querySelector("#shadowLoopBtn")?.addEventListener("click", () => {
      if (isLooping) {
        clearLoop();
      } else {
        isLooping = true;
        playSampleOnce();
      }
      render();
    });

    container.querySelector("#shadowMicBtn")?.addEventListener("click", () => {
      if (isRecording) {
        statusMessage = "Đang xử lý kết quả ghi âm...";
        stopRecording({ abortRecognition: false });
        render();
      } else {
        startRecording();
      }
    });

    container
      .querySelector("#shadowPlaybackBtn")
      ?.addEventListener("click", () => {
        if (!recordedAudioUrl) return;
        stopPlaybackAudio();
        currentPlaybackAudio = new Audio(recordedAudioUrl);
        currentPlaybackAudio.play().catch(() => {
          if (disposed) return;
          statusMessage = "Không thể phát lại bản ghi âm.";
          render();
        });
      });
  }

  render();
  return cleanup;
}
