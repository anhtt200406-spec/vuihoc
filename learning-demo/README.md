# Bạn Học 5 Phút

Demo web học tập cho học sinh lớp 4-6. Sản phẩm giúp học sinh làm một nhiệm vụ ngắn sau buổi học và nhận gợi ý nên ôn gì tiếp theo trong 5 phút.

## Tech stack

- Frontend: React + Vite + Tailwind CSS
- Backend: Node.js + Express
- AI: Gemini API qua backend
- Dữ liệu demo: `frontend/src/data/mockLessons.js`

## Cài frontend

```bash
cd frontend
npm install
npm run dev
```

Frontend mặc định chạy ở `http://localhost:5173`.

## Cài backend

```bash
cd backend
npm install
npm run dev
```

Backend mặc định chạy ở `http://localhost:5000`.

## Tạo file `.env`

Trong thư mục `backend`, tạo file `.env` theo mẫu:

```env
GEMINI_API_KEY=your_api_key_here
PORT=5000
```

Nếu chưa nhập API key, backend vẫn trả lời bằng nội dung fallback thân thiện để demo không bị hỏng.

## Cách chạy demo

1. Mở terminal 1:

```bash
cd backend
npm install
npm run dev
```

2. Mở terminal 2:

```bash
cd frontend
npm install
npm run dev
```

3. Truy cập `http://localhost:5173`, bấm `Bắt đầu nhiệm vụ 5 phút`, làm 3 câu hỏi, nộp bài và thử chatbot.

## Đổi nội dung bài học

Mở file `frontend/src/data/mockLessons.js` và sửa:

- `studentName`
- `grade`
- `subject`
- `topic`
- `questions`
- `sampleQuestions`

Mỗi câu hỏi cần có `id`, `question`, `options`, `correctAnswer`, và `explanation`.

## Thay API key

Sửa file `backend/.env`:

```env
GEMINI_API_KEY=api_key_moi_cua_ban
PORT=5000
```

Sau khi đổi `.env`, khởi động lại backend.

## API backend

### `POST /api/chat`

Body:

```json
{
  "message": "Quy đồng mẫu số là gì?",
  "lessonContext": "Toán lớp 5 - So sánh phân số"
}
```

Response:

```json
{
  "reply": "Quy đồng mẫu số là đưa hai phân số về cùng một mẫu số để dễ so sánh hoặc tính toán."
}
```

### `POST /api/next-step`

Body:

```json
{
  "studentName": "Minh Anh",
  "grade": 5,
  "topic": "So sánh phân số",
  "score": 2,
  "totalQuestions": 3,
  "wrongAnswers": [
    {
      "question": "Muốn so sánh hai phân số khác mẫu, em nên làm gì trước?",
      "studentAnswer": "Cộng hai tử số",
      "correctAnswer": "Quy đồng mẫu số"
    }
  ]
}
```

Response:

```json
{
  "nextTopic": "So sánh phân số khác mẫu",
  "reason": "Em còn nhầm ở bước quy đồng mẫu số.",
  "miniTask": "Ngày mai em nên làm thêm 2 câu so sánh phân số khác mẫu.",
  "encouragement": "Em đã làm tốt phần nhận biết phân số bằng nhau rồi!"
}
```

## Deploy cơ bản

- Frontend: build bằng `npm run build` trong `frontend`, sau đó deploy thư mục `frontend/dist` lên Vercel, Netlify hoặc hosting tĩnh.
- Backend: deploy thư mục `backend` lên Render, Railway hoặc VPS Node.js.
- Trên môi trường production, đặt biến môi trường `GEMINI_API_KEY`, `PORT`, và `FRONTEND_URL`.
