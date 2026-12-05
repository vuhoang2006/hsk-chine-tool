# HSK 1–4 Expansion (400 Words), Grammar & Mini-Games Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Mở rộng kho từ vựng lên **100 từ cho mỗi cấp độ HSK 1–4 (tổng 400 từ)**, bổ sung chuyên mục **Ngữ pháp (`📐 Ngữ pháp`)** theo từng bài học và thêm khu vực **Trò chơi (`🎮 Trò chơi`)** gồm điền từ vào câu cho đúng nghĩa, chọn 1 trong 4 đáp án đúng để qua câu tiếp theo, và ghép cặp từ–nghĩa.

**Architecture:** Giữ nguyên kiến trúc Vanilla JS ES Modules không build step. Mở rộng dữ liệu trong `js/data/hsk1.js`..`hsk4.js` (mỗi cấp độ 10 bài × 10 từ = 100 từ, kèm `grammar[]` và `sentences[]`), thêm module `js/games.js` và `renderGrammarList` trong `js/app.js`, đồng thời cập nhật `index.html`, `styles.css`, `js/storage.js` và `PROGRESS.md`.

**Tech Stack:** HTML5, CSS3, Vanilla JavaScript (ES Modules), Web Speech API (`zh-CN`), LocalStorage, Node.js (kiểm thử).

## Global Constraints
- Mỗi cấp độ HSK 1, HSK 2, HSK 3, HSK 4 phải có **đúng 100 từ vựng** (tổng 400 từ vựng duy nhất, không trùng ID).
- Mỗi bài học đều có đầy đủ `words`, `grammar`, `sentences`.
- Giao diện hỗ trợ đầy đủ Light Mode và Dark Mode, chữ Hán to rõ nét trên cả desktop và mobile.
- Dữ liệu cũ trong `localStorage` (`hsk_learning_progress_v1`) vẫn tương thích ngược, không lỗi khi nâng cấp.

## Review Focus
- `fillBlanks` / trò chơi điền từ vào câu: Nếu ví dụ có từ khóa xuất hiện nhiều lần hoặc không khớp chính xác, thay thế đúng cụm từ thành `____` và luôn đảm bảo có đủ 4 lựa chọn khác nhau.
- Trò chơi chọn 1 trong 4 đáp án đúng mới qua câu: Khi chọn đúng, hiển thị phản hồi xanh + tự động/nút chuyển câu tiếp theo mượt mà; khi chọn sai, báo lỗi rõ ràng để người chơi chọn lại hoặc trừ tim/combo hợp lý mà không kẹt trạng thái.
- Khi chuyển bài học hoặc chuyển tab chế độ khi đang chơi game hoặc đang nghe phát âm Ngữ pháp, phải gọi `stopSpeaking()` và dọn timer (nếu có).
- `js/data/hsk1.js`..`hsk4.js` dung lượng lớn (~400 từ): phải kiểm tra toàn bộ cú pháp JS và tính hợp lệ của 400 từ bằng script tự động.

---

### Task 1: Mở rộng dữ liệu HSK 1–4 lên 100 từ mỗi cấp độ + Ngữ pháp (`js/data/hsk1.js` .. `hsk4.js`)

**Files:**
- Modify: `g:\test\js\data\hsk1.js` (10 bài × 10 từ = 100 từ + 20 điểm ngữ pháp)
- Modify: `g:\test\js\data\hsk2.js` (10 bài × 10 từ = 100 từ + 20 điểm ngữ pháp)
- Modify: `g:\test\js\data\hsk3.js` (10 bài × 10 từ = 100 từ + 20 điểm ngữ pháp)
- Modify: `g:\test\js\data\hsk4.js` (10 bài × 10 từ = 100 từ + 20 điểm ngữ pháp)

- [ ] **Step 1:** Cập nhật `hsk1.js` đủ 10 bài học (mỗi bài 10 từ = 100 từ chuẩn HSK 1, mỗi bài có `grammar` 2 điểm ngữ pháp & `sentences` 2-3 câu).
- [ ] **Step 2:** Cập nhật `hsk2.js` đủ 10 bài học (mỗi bài 10 từ = 100 từ chuẩn HSK 2, kèm `grammar` & `sentences`).
- [ ] **Step 3:** Cập nhật `hsk3.js` đủ 10 bài học (mỗi bài 10 từ = 100 từ chuẩn HSK 3, kèm `grammar` & `sentences`).
- [ ] **Step 4:** Cập nhật `hsk4.js` đủ 10 bài học (mỗi bài 10 từ = 100 từ chuẩn HSK 4, kèm `grammar` & `sentences`).
- [ ] **Step 5:** Chạy script Node.js kiểm tra đủ 100 từ/cấp độ, không trùng `id`, đủ `hanzi`, `pinyin`, `meaning`, `example`, `grammar`.

---

### Task 2: Thêm tab `📐 Ngữ pháp` & kết nối giao diện (`index.html`, `js/app.js`, `styles.css`)

**Files:**
- Modify: `g:\test\index.html`
- Modify: `g:\test\js\app.js`
- Modify: `g:\test\styles.css`

- [ ] **Step 1:** Thêm nút tab `📐 Ngữ pháp` (`data-mode="grammar"`) và `#grammarPanel` vào `index.html`.
- [ ] **Step 2:** Thêm `renderGrammarList(lesson)` trong `js/app.js` hiển thị cấu trúc ngữ pháp (`pattern`), giải thích tiếng Việt (`explanation`), và các câu ví dụ có nút nghe `🔊 Đọc chuẩn` / `🐢 Đọc chậm`.
- [ ] **Step 3:** Thêm style cho `.grammar-grid`, `.grammar-card`, `.grammar-pattern` hỗ trợ cả Light Mode và Dark Mode trong `styles.css`.

---

### Task 3: Tạo khu vực `🎮 Trò chơi` tương tác (`js/games.js`, `index.html`, `js/app.js`, `js/storage.js`, `styles.css`)

**Files:**
- Create: `g:\test\js\games.js`
- Modify: `g:\test\js\storage.js`
- Modify: `g:\test\index.html`
- Modify: `g:\test\js\app.js`
- Modify: `g:\test\styles.css`

**Interfaces:**
- `js/games.js`: `renderGamesHub({ container, lesson, levelWords, onSaveBest }) => cleanupFn`
  - Chế độ 1: **Điền từ vào câu (`fill_blank`)** — Hiện câu tiếng Trung khuyết chỗ `____` kèm nghĩa tiếng Việt, người chơi chọn 1 trong 4 từ để điền vào cho đúng nghĩa; đúng thì hiện câu hoàn chỉnh + nút/tự động sang câu tiếp theo.
  - Chế độ 2: **Chọn 1 trong 4 đáp án (`speed_choice`)** — Hiện chữ Hán hoặc nghĩa tiếng Việt + phát âm, chọn 1 trong 4 đáp án; đúng thì cộng điểm combo & chuyển sang câu tiếp theo, sai thì báo đỏ để chọn lại hoặc xem gợi ý.
  - Chế độ 3: **Ghép cặp Từ – Nghĩa (`match_pairs`)** — Ghép nhanh 5 cặp chữ Hán với nghĩa tiếng Việt tương ứng.

- [ ] **Step 1:** Mở rộng `js/storage.js` thêm `gameBestScores` và `saveGameBestScore(progress, lessonId, gameType, score)` (tương thích ngược với dữ liệu cũ).
- [ ] **Step 2:** Tạo `js/games.js` cài đặt 3 trò chơi trên, hỗ trợ `cleanup()` để hủy timer khi chuyển bài/tab.
- [ ] **Step 3:** Tích hợp tab `🎮 Trò chơi` (`data-mode="games"`) và `#gamesPanel` vào `index.html`, `js/app.js`, `styles.css`.

---

### Task 4: Kiểm thử toàn diện, chạy server local & cập nhật `PROGRESS.md`

- [ ] **Step 1:** Chạy `node --check` trên tất cả file JS.
- [ ] **Step 2:** Chạy script Node kiểm tra 400 từ vựng (100 từ/HSK), ~80 điểm ngữ pháp, `buildQuizQuestions`, `getShadowingSentences`, và logic sinh câu hỏi của `js/games.js`.
- [ ] **Step 3:** Khởi chạy `python -m http.server` và kiểm tra HTTP 200 cho tất cả file HTML/CSS/JS.
- [ ] **Step 4:** Cập nhật `PROGRESS.md`.
