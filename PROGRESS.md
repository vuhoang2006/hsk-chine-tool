# PROGRESS.md

## Mục tiêu dự án
Xây dựng ứng dụng web học tiếng Trung hoàn chỉnh từ **HSK 1 đến HSK 4** bằng **HTML, CSS, JavaScript thuần**, chạy trực tiếp qua static server (không cần backend phức tạp), hỗ trợ Dark Mode, Web Speech API (`zh-CN`), **400 từ vựng**, **Ngữ pháp**, **Flashcard**, **Trắc nghiệm**, **Trò chơi tương tác**, **Luyện nói nhại (Shadowing)** và lưu tiến độ vào `localStorage`.

---

## 1. Danh sách các việc cần làm
- [x] Giai đoạn 1–6: Hoàn thiện khung giao diện, HSK 1–4, Từ vựng, Flashcard, Trắc nghiệm và kiểm thử.
- [x] Giai đoạn 7 — Tích hợp tính năng **Shadowing (Luyện nói nhại)**:
  - [x] Mở rộng `js/storage.js`, `js/speech.js`, tạo `js/shadowing.js`, tích hợp vào `index.html`, `styles.css`, `js/app.js`.
- [x] Giai đoạn 8 — Rà soát toàn diện, nâng cấp giao diện (`ui-styling`) & kiểm thử (`systematic-debugging`, `verification-before-completion`):
  - [x] Lập kế hoạch tại `docs/superpowers/plans/2026-12-05-hsk-ui-and-debugging-upgrade.md`.
  - [x] Sửa lỗi lifecycle & async state trong `js/app.js`, `js/quiz.js`, `js/shadowing.js`; nâng cấp `styles.css` (Light/Dark Mode, chữ Hán to rõ, Shadowing trực quan).
- [x] Giai đoạn 9 — Mở rộng **400 từ vựng (100 từ/HSK)**, **Ngữ pháp** & **Trò chơi tương tác**:
  - [x] Lập kế hoạch tại `docs/superpowers/plans/2026-12-05-hsk-expansion-grammar-games.md`.
  - [x] Mở rộng `js/data/hsk1.js`, `js/data/hsk2.js`, `js/data/hsk3.js`, `js/data/hsk4.js`: mỗi cấp độ **10 bài × 10 từ = 100 từ** (tổng **400 từ** duy nhất) + **20 điểm ngữ pháp/cấp độ** (tổng **80 điểm ngữ pháp**) + câu luyện tập.
  - [x] Thêm tab `📐 Ngữ pháp` (`#grammarPanel`, `renderGrammarList()`) hiển thị cấu trúc, giải thích tiếng Việt và ví dụ có phát âm `zh-CN`.
  - [x] Tạo `js/games.js` và mở rộng `js/storage.js` (`gameBestScores`, `saveGameBestScore()`): tích hợp tab `🎮 Trò chơi` với 3 chế độ (**Điền từ vào câu cho đúng nghĩa**, **Chọn 1 trong 4 đáp án đúng qua câu tiếp theo**, **Ghép cặp Từ – Nghĩa**).
  - [x] Kiểm tra cú pháp toàn bộ JS (`node --check`), kiểm thử toàn diện 400 từ/80 ngữ pháp/games/shadowing và xác minh HTTP `200` trên local static server.

## 2. Những file vừa được tạo hoặc chỉnh sửa
- `docs/superpowers/plans/2026-12-05-hsk-expansion-grammar-games.md`: Kế hoạch mở rộng 400 từ, ngữ pháp và trò chơi.
- `js/data/hsk1.js`, `js/data/hsk2.js`, `js/data/hsk3.js`, `js/data/hsk4.js`: Mở rộng lên 10 bài × 10 từ = 100 từ mỗi cấp độ (400 từ) kèm 80 điểm ngữ pháp.
- `js/games.js` (mới tạo): Module 3 trò chơi tương tác (`fill_blank`, `speed_choice`, `match_pairs`) kèm `cleanup()`.
- `js/storage.js`: Thêm `gameBestScores` và `saveGameBestScore()`.
- `index.html`, `js/app.js`, `styles.css`: Tích hợp tab `📐 Ngữ pháp` và `🎮 Trò chơi` đồng bộ Light/Dark Mode.
- `PROGRESS.md`: Cập nhật hoàn tất Giai đoạn 9 và kết quả kiểm thử.

## 3. Lệnh vừa chạy và lỗi (nếu có)
- `Get-ChildItem -Path js -Recurse -Filter *.js | ForEach-Object { node --check $_.FullName }` → Thành công (exit code 0, toàn bộ 11 file JS hợp lệ, không lỗi cú pháp).
- `node ...\scratch\verify.mjs` → Thành công (`VERIFY_ALL_OK levels=4 lessons=40 words=400 grammar=80 shadowing=400 fillBlanks=320`).
- Khởi chạy `python -m http.server 8792 --bind 127.0.0.1` và kiểm tra 13 file (`/index.html`, `/styles.css`, `/js/app.js`, `/js/storage.js`, `/js/speech.js`, `/js/quiz.js`, `/js/games.js`, `/js/shadowing.js`, `/js/data/index.js`, `/js/data/hsk1.js`, `/js/data/hsk2.js`, `/js/data/hsk3.js`, `/js/data/hsk4.js`) → Tất cả trả về HTTP `200`.
- Lỗi: Không có.
