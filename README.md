# 汉语 Học Tiếng Trung HSK 1–4

Ứng dụng web tĩnh học tiếng Trung từ **HSK 1 đến HSK 4** viết bằng **HTML, CSS, JavaScript thuần (ES Modules)**, chạy trực tiếp không cần backend hay bước build, sẵn sàng triển khai trên **GitHub Pages**.

## Tính năng chính

- **Lộ trình 40 bài · 400 từ vựng (HSK 1–4)**: Mỗi cấp độ gồm 10 bài học × 10 từ vựng kèm Pinyin, nghĩa tiếng Việt và câu ví dụ thực tế.
- **📐 Ngữ pháp (80 điểm ngữ pháp)**: Mỗi bài học có 2 điểm ngữ pháp trọng tâm kèm cấu trúc, giải thích tiếng Việt và ví dụ phát âm.
- **🃏 Flashcard 3D**: Lật thẻ học từ vựng, lọc thẻ chưa thuộc, xáo trộn thẻ và đọc mẫu chuẩn/chậm.
- **✍️ Trắc nghiệm**: Kiểm tra nghe chọn nghĩa, nhìn chữ Hán chọn Pinyin và sắp xếp từ thành câu hoàn chỉnh.
- **🎮 Trò chơi tương tác**:
  - **Điền từ vào câu**: Chọn từ đúng điền vào chỗ trống `____` để hoàn chỉnh nghĩa câu.
  - **Chọn 1 trong 4 đáp án**: Trả lời đúng để cộng combo và tự động chuyển câu tiếp theo.
  - **Ghép cặp Từ – Nghĩa**: Ghép nhanh 5 cặp chữ Hán – Pinyin với nghĩa tiếng Việt.
- **🗣️ Shadowing (Luyện nói nhại)**: Nghe mẫu với tốc độ `0.7x / 1.0x / 1.2x`, lặp lại tự động (nghỉ 2.5s), ghi âm giọng nói (`MediaRecorder`), nhận diện giọng nói `zh-CN` (Web Speech Recognition) và chấm điểm từng chữ Hán xanh/đỏ.
- **Giao diện Light / Dark Mode & LocalStorage**: Tối ưu độ tương phản trên desktop/mobile và tự động lưu tiến độ học tập trên trình duyệt.

## Chạy cục bộ (Local)

```bash
python -m http.server 8000
```

Sau đó mở trình duyệt tại `http://localhost:8000`.
