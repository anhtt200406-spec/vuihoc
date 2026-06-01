# Context dự án Bạn Học 5 Phút

Workspace hiện có project chính ở `learning-demo/`.

## Mục tiêu

Demo web học tập cho học sinh lớp 4-6, tên `Bạn Học 5 Phút`. Học sinh làm 3 câu trắc nghiệm ngắn sau buổi học và nhận gợi ý nên ôn gì tiếp theo trong 5 phút.

## Stack

- `learning-demo/frontend`: React + Vite + Tailwind CSS
- `learning-demo/backend`: Node.js + Express
- AI gọi Gemini từ backend, không gọi trực tiếp từ frontend
- Không dùng database, dữ liệu bài học nằm ở `frontend/src/data/mockLessons.js`

## Design

File `web_31_5/design.md` mô tả hệ IBM Carbon:

- Màu chính `#0f62fe`
- Nền trắng và xám nhạt `#f4f4f4`
- Chữ chính `#161616`, chữ phụ `#525252`
- Font IBM Plex Sans
- Card, input, button dạng vuông, border 1px, không shadow
- Dùng xanh dương làm accent chính, semantic green/yellow/red khi cần

Update UI moi theo anh tham chieu Vuihoc:

- Header 2 tang: xanh navy + cam
- Nen trang xanh troi/cyan co gradient va pattern may/sang
- CTA chinh mau cam/do, nut phu mau trang/cam
- Card dung nen trang/kem, vien xanh nhat, shadow nhe
- Feedback dung xanh la/vang/cam de tao cam giac hoc tap than thien hon

## Backend

Endpoints:

- `POST /api/chat`
- `POST /api/next-step`
- `GET /api/health`

File env mẫu: `learning-demo/backend/.env.example`

Nếu không có `GEMINI_API_KEY`, backend trả fallback để demo vẫn chạy.

## Frontend

Component chính:

- `Header.jsx`
- `LessonCard.jsx`
- `ExerciseCard.jsx`
- `FeedbackCard.jsx`
- `Chatbot.jsx`

Frontend dùng `VITE_API_BASE_URL`, mặc định `http://localhost:5000`.

## Chạy local

Backend:

```bash
cd learning-demo/backend
npm install
npm run dev
```

Frontend:

```bash
cd learning-demo/frontend
npm install
npm run dev
```
