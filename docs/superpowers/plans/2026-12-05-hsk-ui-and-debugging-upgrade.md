# HSK 1–4 Web App UI Upgrade & Systematic Debugging Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Nâng cấp toàn diện giao diện (Light/Dark Mode, chữ Hán to rõ, Shadowing trực quan) và rà soát, sửa triệt để các lỗi logic/trạng thái trên toàn bộ ứng dụng học tiếng Trung HSK 1–4.

**Architecture:** Ứng dụng chạy thuần HTML/CSS/ES Modules không build step. Ta giữ nguyên kiến trúc module hiện tại (`index.html`, `styles.css`, `js/app.js`, `js/quiz.js`, `js/shadowing.js`, `js/speech.js`, `js/storage.js`, `js/data/*.js`), bổ sung CSS design tokens hiện đại trong `styles.css` và gia cố lifecycle/async state trong các module JS.

**Tech Stack:** HTML5, CSS3 (Custom Properties, Grid/Flexbox, 3D Transform, Keyframes), Vanilla JavaScript (ES Modules), Web Speech API (`speechSynthesis` & `SpeechRecognition`), MediaRecorder API, Node.js (kiểm thử cú pháp & logic).

## Global Constraints
- Không thêm framework hoặc build step; ứng dụng phải chạy trực tiếp qua static HTTP server (`python -m http.server`).
- Giữ nguyên toàn bộ dữ liệu HSK 1–4 (16 bài học, 96 từ vựng, 96 câu Shadowing) và cấu trúc `localStorage` (`hsk_learning_progress_v1`).
- Tương thích cả Light Mode và Dark Mode với độ tương phản rõ ràng, dễ đọc chữ Hán trên desktop và mobile.
- Cập nhật `PROGRESS.md` sau khi hoàn thành theo `.antigravityrules`.

## Review Focus
- Chuyển cấp độ HSK, chuyển bài học hoặc chuyển tab chế độ học khi audio TTS đang phát → phải dừng phát âm ngay (`stopSpeaking()`).
- Người dùng chuyển bài/tab hoặc bấm nút điều hướng trong lúc `navigator.mediaDevices.getUserMedia()` đang chờ cấp quyền → không được rò rỉ `MediaStream` hay render đè lên phiên mới (`disposed` guard).
- Ghi âm Shadowing trên các trình duyệt khác nhau (Chrome/Edge/Safari) → dùng `mediaRecorder.mimeType` thay vì hardcode `audio/webm`, và dọn dẹp `Audio` playback cũ khi bấm nghe lại nhiều lần.
- Flashcard khi bật "Chỉ thẻ chưa thuộc" và đã thuộc hết từ → các nút điều khiển (`cardSpeakNormal`, `cardSpeakSlow`, `prevCardBtn`, `nextCardBtn`, `shuffleCardsBtn`, `toggleMasteredCardBtn`) phải phản ánh đúng trạng thái disabled, không gây lỗi.
- Chuỗi đáp án trong Trắc nghiệm có ký tự đặc biệt HTML → phải escape an toàn trước khi đưa vào `data-value` hoặc HTML.

---

### Task 1: Rà soát & sửa lỗi lifecycle, async state và edge cases trong JS (`systematic-debugging`)

**Files:**
- Modify: `g:\test\js\app.js`
- Modify: `g:\test\js\quiz.js`
- Modify: `g:\test\js\shadowing.js`

**Interfaces:**
- `js/speech.js`: `stopSpeaking()`, `speakChinese(text, slowOrOptions)`, `createChineseRecognizer()`
- `js/shadowing.js`: `renderShadowingSession({ container, lesson, getProgress, onSaveScore }) => cleanupFn`
- `js/quiz.js`: `renderQuizSession({ container, lesson, levelWords, onComplete })`

- [ ] **Step 1: Sửa lỗi `js/app.js` khi chuyển cấp độ, bài học, chế độ và trạng thái rỗng Flashcard**
  - Gọi `stopSpeaking()` trong `setMode()`, khi đổi `levelTabs`, đổi `lessonList`, và `resetProgressBtn`.
  - Trong `renderFlashcard()`, khi `cards.length === 0`: reset class `flipped`, disable các nút `cardSpeakNormal`, `cardSpeakSlow`, `prevCardBtn`, `nextCardBtn`, `shuffleCardsBtn`, `toggleMasteredCardBtn`; bật lại khi `cards.length > 0`.

- [ ] **Step 2: Sửa lỗi escape HTML trong `js/quiz.js`**
  - Thêm helper `escapeHtml(str)` và dùng cho `data-value` và nội dung hiển thị option để tránh lỗi khi chuỗi có ký tự đặc biệt.

- [ ] **Step 3: Sửa lỗi async race condition & resource cleanup trong `js/shadowing.js`**
  - Thêm cờ `disposed = false` và `currentPlaybackAudio = null`.
  - Trong `cleanup()`: đặt `disposed = true`, dừng `currentPlaybackAudio`, gọi `clearLoop()`, `stopRecording({ abortRecognition: true })`, `revokeAudioUrl()`.
  - Trong `startRecording()`: kiểm tra `if (disposed || !isRecording)` sau `await navigator.mediaDevices.getUserMedia(...)`; nếu đã disposed hoặc user đã bấm dừng trong lúc chờ quyền, lập tức stop toàn bộ tracks của stream mới nhận được và return.
  - Dùng `mediaRecorder.mimeType ? { type: mediaRecorder.mimeType } : undefined` khi tạo `Blob`.
  - Trong `mediaRecorder.onstop`, `recognizer.onresult`, `recognizer.onerror`, `recognizer.onend`, `speakChinese` `onEnd`/`onError`: kiểm tra `if (disposed) return;` trước khi thao tác DOM hoặc gọi `render()`.
  - Khi bấm dừng ghi âm (`stopRecording({ abortRecognition: false })`), cập nhật trạng thái UI ngay (`Đang xử lý kết quả...`) và gọi `render()` nếu chưa chờ `onend`.
  - Khi bấm `shadowPlaybackBtn`, dừng `currentPlaybackAudio` cũ trước khi phát bản mới.

- [ ] **Step 4: Chạy `node --check` trên toàn bộ `js/**/*.js`**
  - Run: `Get-ChildItem -Path js -Recurse -Filter *.js | ForEach-Object { node --check $_.FullName }`
  - Expected: Exit code 0, không lỗi cú pháp.

---

### Task 2: Nâng cấp toàn diện giao diện Light/Dark Mode, typography chữ Hán & hiệu ứng chuyển cảnh (`ui-styling`)

**Files:**
- Modify: `g:\test\index.html`
- Modify: `g:\test\styles.css`

- [ ] **Step 1: Tinh chỉnh `index.html` cho ngữ nghĩa và hiển thị trực quan**
  - Đảm bảo `subtitle` phản ánh đủ 4 chế độ (`Từ vựng · Flashcard · Trắc nghiệm · Shadowing`).
  - Giữ nguyên toàn bộ ID và `data-*` attributes để không phá vỡ event binding trong `js/app.js`.

- [ ] **Step 2: Nâng cấp hệ thống Design Tokens & Light/Dark Mode trong `styles.css`**
  - Tinh chỉnh bảng màu `--bg`, `--surface`, `--surface-alt`, `--surface-elevated`, `--text`, `--text-muted`, `--border`, `--primary`, `--success`, `--warning`, `--danger` cho độ tương phản cao, sắc nét ở cả Light Mode và Dark Mode.
  - Bổ sung `:focus-visible` ring rõ ràng cho accessibility.
  - Bổ sung hiệu ứng chuyển cảnh mượt mà (`panelFadeIn`) cho `.mode-panel:not([hidden])`, hover/active states cho `.vocab-card`, `.level-tab`, `.lesson-item-btn`, `.quiz-option`, `.mode-tab`.

- [ ] **Step 3: Tối ưu kích thước & độ rõ nét chữ Hán trên Desktop & Mobile**
  - Nâng cấp `.hanzi-large`, `.card-hanzi`, `.quiz-prompt-hanzi`, `.shadowing-hanzi`, `.example-hanzi`, `.word-chip` với `clamp(...)` hợp lý, `line-height` thoáng, dễ đọc trên cả màn hình nhỏ (`<= 640px`) và màn hình lớn.
  - Tinh chỉnh 3D flip `.flashcard` với `cubic-bezier(0.22, 1, 0.36, 1)` và shadow sắc nét.
  - Tối ưu responsive breakpoints (`@media (max-width: 900px)` và `@media (max-width: 600px)`) cho topbar, level tabs, sidebar, flashcard, quiz và shadowing.

---

### Task 3: Nâng cấp giao diện khu vực Shadowing trực quan (`ui-styling`)

**Files:**
- Modify: `g:\test\js\shadowing.js`
- Modify: `g:\test\styles.css`

- [ ] **Step 1: Cải tiến cấu trúc hiển thị trạng thái ghi âm & kết quả trong `js/shadowing.js`**
  - Thêm badge trạng thái trực quan (`.recording-indicator` với chấm tròn nhấp nháy khi `isRecording === true`, hoặc trạng thái sẵn sàng/hoàn thành).
  - Hiển thị rõ ràng cụm nút tốc độ đọc `0.7x Chậm`, `1.0x Chuẩn`, `1.2x Nhanh` dạng segmented pills.
  - Hiển thị từng chữ Hán chấm điểm (`.char-token.char-match` xanh lá / `.char-token.char-miss` đỏ) kèm viền, kích thước lớn, dễ phân biệt ngay cả với người mù màu nhẹ (kết hợp icon/gạch chân hoặc badge rõ ràng).

- [ ] **Step 2: Bổ sung CSS cho khu vực Shadowing trong `styles.css`**
  - Style cho `.recording-indicator`, `.recording-dot` animation, `.speed-pills` segmented look, `.char-token` với border + contrast chuẩn cả Light Mode và Dark Mode.

---

### Task 4: Kiểm thử toàn diện, xác minh local server & cập nhật `PROGRESS.md` (`verification-before-completion`)

**Files:**
- Modify: `g:\test\PROGRESS.md`

- [ ] **Step 1: Chạy kiểm tra cú pháp toàn bộ JS và kiểm thử unit/integration qua Node.js**
  - Kiểm tra `node --check` trên tất cả file `.js`.
  - Chạy script Node kiểm tra toàn bộ dữ liệu `CURRICULUM` (HSK 1–4: 4 cấp độ, số bài, số từ, đầy đủ field `hanzi`, `pinyin`, `meaning`, `example`), `buildQuizQuestions`, `getShadowingSentences`, và `evaluatePronunciation`.

- [ ] **Step 2: Khởi chạy static local server và kiểm tra HTTP 200 cho tất cả tài nguyên**
  - Chạy `python -m http.server` và verify `index.html`, `styles.css`, và toàn bộ `js/**/*.js` đều trả về `200`.
  - Nếu người dùng cần truy cập trình duyệt, giữ server hoặc thông báo rõ URL/trạng thái theo đúng kết quả chạy thực tế.

- [ ] **Step 3: Cập nhật `PROGRESS.md`**
  - Ghi rõ các việc đã làm, file đã sửa, lệnh đã chạy và kết quả thực tế.
