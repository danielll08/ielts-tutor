# IELTS Tutor AI - Hệ thống Đưa Đề & Chấm Bài IELTS bằng Claude Sonnet 5.5 (xhigh)

Ứng dụng web toàn diện hỗ trợ người học luyện thi IELTS Writing (Task 1 & Task 2) với khả năng sinh đề thông minh và chấm bài chi tiết theo chuẩn **IELTS Band Descriptors** (IDP & British Council) sử dụng mô hình tối tân **Claude Sonnet 5.5** với cơ chế suy luận sâu **Adaptive Thinking (Effort: xhigh)** của Anthropic.

---

## 🌟 Tính Năng Nổi Bật

1. **Kho Đề & AI Tự Động Sinh Đề Mới (Claude AI Topic Generator):**
   - Bộ sưu tập đề thi chuẩn Cambridge IELTS cho Task 1 (Academic & General) và Task 2 (Essay).
   - Tích hợp tính năng AI sinh đề mới lạ theo các chủ đề thời sự (Công nghệ, Môi trường, Giáo dục, v.v.).
   - Hướng dẫn dàn ý (Sample Outline) và từ vựng band cao (Suggested Collocations) đi kèm mỗi đề.

2. **Phòng Luyện Viết Chuyên Nghiệp (Exam Simulation):**
   - Đồng hồ đếm ngược thời gian thi thật (40 phút cho Task 2, 20 phút cho Task 1).
   - Bộ đếm từ thời gian thực (Real-time Word & Paragraph Counter) cảnh báo nếu viết chưa đủ độ dài quy định (dưới 150/250 từ).

3. **Chấm Điểm Chuẩn Thước Đo Giám Khảo (Official IELTS Rubric Scoring):**
   - Đánh giá toàn diện theo 4 tiêu chí cốt lõi:
     - **Task Achievement / Task Response**: Đánh giá mức độ trả lời trọng tâm câu hỏi.
     - **Coherence and Cohesion**: Đánh giá bố cục đoạn văn, mạch lạc và liên từ nối.
     - **Lexical Resource**: Đánh giá độ phong phú và tự nhiên của từ vựng học thuật.
     - **Grammatical Range and Accuracy**: Đánh giá độ đa dạng của cấu trúc câu phức và tỉ lệ câu không mắc lỗi.
   - Điểm tổng (Overall Band) kèm phân loại trình độ CEFR (B2, C1, C2).

4. **Sửa Lỗi Chi Tiết & Bài Viết Mẫu Nâng Cấp Band 8.5+:**
   - Phân loại lỗi trực quan: Ngữ pháp, Từ vựng, Liên kết câu, Dấu câu, Phong cách.
   - So sánh trực quan câu gốc (gạch bỏ màu đỏ) và câu gợi ý sửa (màu xanh).
   - **Bản viết lại Band 8.5+ (Model Rewrite)**: Viết lại toàn bộ bài luận dựa trên chính luận điểm của học viên bằng văn phong học thuật xuất sắc.
   - Phân tích chiến lược cải thiện ưu tiên để tăng điểm trong bài thi tiếp theo.

5. **Lưu Trữ Lịch Sử Làm Bài (Submission History):**
   - Lưu trữ bài viết và bảng điểm trực tiếp trên trình duyệt (LocalStorage).
   - Xem lại bất cứ lúc nào để theo dõi tiến độ tiến bộ.

---

## 🚀 Hướng Dẫn Cài Đặt & Chạy Ứng Dụng

### 1. Yêu Cầu Môi Trường
- Đã cài đặt **Node.js** (v18 trở lên).

### 2. Cài Đặt Thư Viện
Nếu chưa cài, mở Terminal tại thư mục này và chạy:
```bash
npm install
```

### 3. Cấu Hình API Key Claude (Anthropic)
Bạn có thể cấu hình theo 1 trong 2 cách:
- **Cách 1 (Khuyên dùng khi chạy local):** Tạo file `.env.local` tại thư mục gốc với nội dung:
  ```env
  ANTHROPIC_API_KEY=sk-ant-api03-...
  ```
- **Cách 2 (Trực tiếp trên giao diện web):** Bấm vào nút **"Cài Đặt API"** ở góc phải thanh menu và dán API key của bạn vào. Khóa này sẽ được lưu an toàn trên LocalStorage của trình duyệt.

### 4. Khởi Động Website
Chạy lệnh sau để bật chế độ phát triển:
```bash
npm run dev
```
Sau đó mở trình duyệt và truy cập: [http://localhost:3000](http://localhost:3000)

---

## 🛠️ Cấu Trúc Dự Án

```
├── src/
│   ├── app/
│   │   ├── api/
│   │   │   ├── grade/route.ts          # Endpoint chấm bài IELTS với Claude 3.5 Sonnet
│   │   │   └── generate-topic/route.ts # Endpoint sinh đề thi mới với Claude 3.5 Haiku
│   │   ├── globals.css                 # CSS & Tailwind styling
│   │   ├── layout.tsx                  # Root layout
│   │   └── page.tsx                    # Giao diện chính của ứng dụng
│   ├── components/
│   │   ├── EssayEditor.tsx             # Trình soạn thảo bài viết & đồng hồ đếm ngược
│   │   ├── GradingResultView.tsx       # Bảng điểm, sửa lỗi và bài mẫu Band 8.5+
│   │   ├── HistoryView.tsx             # Danh sách lịch sử các bài đã nộp
│   │   ├── Navbar.tsx                  # Thanh điều hướng và menu
│   │   ├── SettingsModal.tsx           # Hộp thoại nhập & lưu Anthropic API Key
│   │   ├── TopicCard.tsx               # Khung hiển thị đề thi, dàn ý và từ vựng
│   │   └── TopicLibraryModal.tsx       # Kho tra cứu đề thi mẫu theo danh mục
│   ├── data/
│   │   └── defaultTopics.ts            # Dữ liệu các đề IELTS Task 1 & 2 tuyển chọn
│   ├── lib/
│   │   └── claude.ts                   # Anthropic SDK client & System Prompts chuẩn
│   └── types/
│       └── ielts.ts                    # TypeScript interfaces & types
├── .env.local.example                  # Mẫu tệp cấu hình biến môi trường
├── package.json
├── tailwind.config.js
└── tsconfig.json
```
