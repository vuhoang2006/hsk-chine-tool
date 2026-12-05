let cachedVoice = null;

export function isSpeechSupported() {
  return typeof window !== "undefined" && "speechSynthesis" in window;
}

function resolveChineseVoice() {
  if (!isSpeechSupported()) return null;
  if (cachedVoice) return cachedVoice;
  const voices = window.speechSynthesis.getVoices();
  cachedVoice =
    voices.find((v) => v.lang.toLowerCase() === "zh-cn") ||
    voices.find((v) => v.lang.toLowerCase().startsWith("zh")) ||
    null;
  return cachedVoice;
}

export function initSpeechVoices(onStatusChange) {
  if (!isSpeechSupported()) {
    onStatusChange?.("Trình duyệt chưa hỗ trợ Web Speech API");
    return;
  }

  const update = () => {
    cachedVoice = null;
    const voice = resolveChineseVoice();
    onStatusChange?.(
      voice
        ? `Giọng đọc: ${voice.name} (${voice.lang})`
        : "Đang dùng phát âm mặc định zh-CN"
    );
  };

  update();
  if (typeof window.speechSynthesis.onvoiceschanged !== "undefined") {
    window.speechSynthesis.onvoiceschanged = update;
  }
}

export function speakChinese(text, slowOrOptions = false) {
  if (!isSpeechSupported() || !text) return false;
  window.speechSynthesis.cancel();
  const options =
    typeof slowOrOptions === "object" && slowOrOptions !== null
      ? slowOrOptions
      : { rate: slowOrOptions ? 0.6 : 0.95 };

  const utterance = new SpeechSynthesisUtterance(text);
  utterance.lang = "zh-CN";
  utterance.rate = typeof options.rate === "number" ? options.rate : 0.95;
  utterance.pitch = 1.0;

  const voice = resolveChineseVoice();
  if (voice) {
    utterance.voice = voice;
  }

  if (typeof options.onEnd === "function") {
    utterance.onend = options.onEnd;
  }
  if (typeof options.onError === "function") {
    utterance.onerror = options.onError;
  }

  window.speechSynthesis.speak(utterance);
  return true;
}

export function stopSpeaking() {
  if (isSpeechSupported()) {
    window.speechSynthesis.cancel();
  }
}

export function isSpeechRecognitionSupported() {
  return (
    typeof window !== "undefined" &&
    Boolean(window.SpeechRecognition || window.webkitSpeechRecognition)
  );
}

export function createChineseRecognizer() {
  if (!isSpeechRecognitionSupported()) return null;
  const RecognitionCtor =
    window.SpeechRecognition || window.webkitSpeechRecognition;
  const recognition = new RecognitionCtor();
  recognition.lang = "zh-CN";
  recognition.interimResults = true;
  recognition.continuous = false;
  recognition.maxAlternatives = 1;
  return recognition;
}
