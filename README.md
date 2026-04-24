# Smart Assessment Board - Full Stack AI + IoT Web App

## Project Structure

- `frontend/` - React + Vite + Tailwind + Redux Toolkit + Chart.js
- `server/` - Node.js + Express + MongoDB + JWT + Socket.IO + OpenAI integration

## Features Implemented

- Role-based JWT authentication (Student/Admin)
- Multi-language selection (English/Hindi with translation-ready layer)
- Subject selection with AI-generated pre-test summary
- Instructions page with anti-cheating rules
- AI + IoT proctoring simulation
  - webcam/mic mandatory check
  - fullscreen detection
  - tab switching detection
  - voice alert simulation
  - face count + emotion monitoring simulation
- Exam engine
  - 25 MCQs
  - next/previous/jump navigation
  - mark for review
  - timer
  - adaptive difficulty suggestion
- Review gate before submission with mandatory confirmation checkbox
- Transparent result page
  - correct answer vs student answer
  - explanation per question
  - rank
  - plagiarism score
- Blockchain hash logging for results (mock chain + stored record)
- PDF certificate generation
- Feedback system (rating + comments)
- AI chatbot and personalized feedback
- Admin monitoring dashboard with live suspicious activity alerts
- Leaderboard
- Thank you and logout pages
- Modern SaaS UI with sidebar, glassmorphism, responsive layout, light/dark mode

## Backend API Endpoints

### Auth
- `POST /api/auth/signup`
- `POST /api/auth/login`

### Exam
- `GET /api/exam/subjects`
- `POST /api/exam/start`
- `GET /api/exam/attempt/:attemptId`
- `PUT /api/exam/attempt/:attemptId/answer`
- `POST /api/exam/attempt/:attemptId/review`
- `POST /api/exam/attempt/:attemptId/proctor-event`
- `POST /api/exam/attempt/:attemptId/submit`

### AI
- `POST /api/ai/summary`
- `POST /api/ai/chat`
- `POST /api/ai/feedback`
- `POST /api/ai/generate-questions` (admin)

### Admin
- `GET /api/admin/monitoring`
- `GET /api/admin/leaderboard`
- `GET /api/admin/analytics`

### Feedback
- `POST /api/feedback`

## Database Schemas

- `User`: name, email, hashed password, role, language
- `Question`: subject, topic, difficulty, MCQ options, answer, explanation
- `ExamAttempt`: student, subject, 25 questions, answers, score, rank, weak areas, suspicious events, certificateId
- `Feedback`: student, attempt, rating, comments
- `BlockchainRecord`: attemptId, studentId, hash, previousHash, timestamp, index

## Local Setup

### 1) Start MongoDB
Use local MongoDB instance at:
- `mongodb://127.0.0.1:27017/sab_project`

### 2) Backend setup
```bash
cd server
copy .env.example .env
npm install
npm run seed
npm run dev
```
Backend runs at `http://localhost:5000`

### 3) Frontend setup
```bash
cd frontend
npm install
npm run dev
```
Frontend runs at `http://localhost:5173`

## Environment Variables (`server/.env`)

- `PORT=5000`
- `MONGO_URI=mongodb://127.0.0.1:27017/sab_project`
- `JWT_SECRET=replace_with_secure_secret`
- `OPENAI_API_KEY=` (optional, fallback responses are enabled)
- `EXAM_SECRET_CODE=SAB2026`
- `CLIENT_ORIGIN=http://localhost:5173`

## Deployment Guide

### Frontend (Vercel/Netlify)
- Build command: `npm run build`
- Output dir: `dist`

### Backend (Render/Railway/VM)
- Start command: `npm start`
- Set all environment variables from `.env`
- Ensure MongoDB is reachable

### Production Notes
- Replace mock blockchain with Ethereum smart contract integration if needed
- Upgrade proctoring simulation to TensorFlow.js face/emotion models
- Use stronger secrets and HTTPS in production
