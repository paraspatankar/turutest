# TrueTest - Smart MCQ Exam Platform with AI Proctoring

## Project Overview
A browser-based online examination platform that conducts MCQ-only exams, automatically evaluates responses, monitors candidate behavior during exams using webcam and browser activity, and generates risk scores to identify suspicious attempts.

---

## Phase 1: Project Setup & Foundation
- [x] Initialize Next.js project with App Router
- [x] Set up TailwindCSS with custom theme (Blue/Indigo primary, soft purple accent)
- [x] Configure project structure following the component blueprint
- [x] Set up ESLint and Prettier
- [x] Create base layout components (`<Navbar />`, `<Footer />`, `<Sidebar />`)
- [x] Set up Inter font (or similar sans-serif)

---

## Phase 2: Landing Page (Public) - ✅ Complete
**Redesigned with Premium Minimalism** - Clean, professional SaaS aesthetic with neutral colors, ample whitespace, and capability-focused copy.

- [x] **Navbar** - Minimal header with logo, "Sign in" link, and "Create Exam" CTA
- [x] **Hero Section** - Bold headline, one-line subheading, single primary CTA, product preview
- [x] **Core Capabilities** - 3 essential features (MCQ Auto-Evaluation, AI-Powered Proctoring, Risk Analysis)
- [x] **AI Proctoring Detail** - Clean section showing core capabilities (Face detection, Activity tracking, Risk scoring)
- [x] **Trust Section** - Honest capability statements (Browser-based, Academic integrity, Privacy-first)
- [x] **Final CTA** - Simple "Ready to get started?" section with single action
- [x] **Footer** - 4-column layout with minimal links
- [x] **Removed** - ProductPreview, HowItWorks, MetricsSection (fake stats), all flashy animations

---

## Phase 3: Authentication System
- [ ] Set up JWT-based authentication
- [ ] Create Login page (`/login`) - Centered card with email, password, login button
- [ ] Implement `/api/v1/auth/login` endpoint
- [ ] Set up role-based access (Teacher vs Student)
- [ ] Create auth middleware for protected routes
- [ ] Implement auth context/provider for frontend

---

## Phase 4: Backend Setup
- [ ] Initialize Node.js + Express backend
- [ ] Set up MongoDB connection
- [ ] Create data models:
  - [ ] User (id, email, password, role)
  - [ ] Exam (id, title, instructions, duration, questions[], createdBy)
  - [ ] Question (question, options[], correctIndex)
  - [ ] Submission (examId, studentId, answers[], score, riskScore, flags)
  - [ ] ProctoringLog (attemptId, eventType, timestamp, metadata)
- [ ] Set up API response format (success, data, message)
- [ ] Create health check endpoint (`GET /health`)

---

## Phase 5: Teacher Dashboard
- [ ] Create dashboard layout with sidebar (`/dashboard`)
  - [ ] Sidebar links: Dashboard, Exams, Results, Logout
- [ ] Build Exams list view with table (`<ExamTable />`)
  - [ ] Columns: Exam name, Status, Actions (View/Results)
- [ ] Implement `GET /api/v1/exams` endpoint
- [ ] Add "Create Exam" button linking to exam creation

---

## Phase 6: Exam Creation (Teacher)
- [ ] Build Create Exam page (`/dashboard/create-exam`)
- [ ] Create `<CreateExamForm />` component:
  - [ ] Exam title input
  - [ ] Instructions textarea
  - [ ] Duration selector
- [ ] Build `<MCQQuestionBlock />` component:
  - [ ] Question text input
  - [ ] 4 option inputs
  - [ ] Correct answer selector (radio/dropdown)
  - [ ] Add/Remove question buttons
- [ ] Implement `POST /api/v1/exams` endpoint
- [ ] Add form validation and save functionality

---

## Phase 7: Student Exam Flow - Rules Screen
- [ ] Create Exam Rules page (`/exam/rules`)
- [ ] Display centered card with bullet rules:
  - [ ] Webcam required
  - [ ] No tab switching
  - [ ] Exam auto-submits on timeout
- [ ] Add webcam permission check
- [ ] "Start Exam" CTA button
- [ ] Implement `GET /api/v1/exams/:examId` endpoint (fetch exam details)

---

## Phase 8: Student Exam Screen (Most Critical)
- [ ] Create fullscreen exam page (`/exam/[examId]`)
- [ ] Build exam UI components:
  - [ ] `<ExamTimer />` - Countdown timer (top bar)
  - [ ] `<QuestionCard />` - Question display
  - [ ] `<OptionsList />` - Radio button options
  - [ ] `<WebcamPreview />` - Small webcam preview (right side)
- [ ] Implement navigation between questions
- [ ] Add submit exam functionality
- [ ] Implement `POST /api/v1/exams/:examId/start` endpoint
- [ ] Implement `POST /api/v1/exams/:examId/submit` endpoint
- [ ] Auto-submit on timeout

---

## Phase 9: Proctoring System (Frontend)
- [ ] **Fullscreen Enforcement**
  - [ ] Enter fullscreen on exam start
  - [ ] Detect fullscreen exit event
- [ ] **Tab Switch Detection**
  - [ ] Listen for `visibilitychange` event
  - [ ] Listen for `blur` event
- [ ] **Webcam Monitoring**
  - [ ] Initialize camera with `getUserMedia`
  - [ ] Block exam if permission denied
- [ ] **Face Detection**
  - [ ] Integrate MediaPipe or face-api.js
  - [ ] Detect no face (every 2 seconds)
  - [ ] Detect multiple faces
- [ ] **Camera Off Detection**
  - [ ] Check video track status every 3 seconds
- [ ] **Central Event Logger**
  - [ ] `logEvent(type, metadata)` function
  - [ ] POST events to `/api/v1/proctoring/event`
- [ ] **Heartbeat System**
  - [ ] Send heartbeat every 5 seconds to `/api/v1/proctoring/heartbeat`
- [ ] **Warning System**
  - [ ] Show warning banners for violations
- [ ] **Anti-Cheat Measures**
  - [ ] Disable right-click
  - [ ] Disable copy/paste
- [ ] **Auto-Submit on Hard Violations**
  - [ ] Camera off > 15s
  - [ ] Risk score > 80

---

## Phase 10: Proctoring System (Backend)
- [ ] Implement `POST /api/v1/proctoring/event` endpoint
  - [ ] Store event with attemptId, type, timestamp, metadata
- [ ] Implement `POST /api/v1/proctoring/heartbeat` endpoint
- [ ] **Risk Scoring Logic**
  - [ ] TAB_SWITCH: +15 points
  - [ ] NO_FACE (5s+): +20 points
  - [ ] MULTIPLE_FACES: +30 points
  - [ ] CAMERA_OFF: +40 points
  - [ ] Cap at 100

---

## Phase 11: MCQ Evaluation & Results
- [ ] Implement auto-grading on submit
  - [ ] Compare student answers with correct answers
  - [ ] Calculate score and percentage
- [ ] Compute final risk score
- [ ] Store submission with flags

---

## Phase 12: Results Dashboard (Teacher)
- [ ] Create Results page (`/dashboard/results`)
- [ ] Build results table:
  - [ ] Student name
  - [ ] Score
  - [ ] Risk level (Low/Medium/High)
  - [ ] Flags (TAB_SWITCH, NO_FACE, etc.)
- [ ] Implement `GET /api/v1/exams/:examId/results` endpoint
- [ ] Add event timeline view (optional)

---

## Phase 13: Submission Confirmation (Student)
- [ ] Create submission success page
- [ ] Display centered success message
- [ ] Show score (optional based on PRD)

---

## Phase 14: Polish & Testing
- [ ] Test complete exam flow (student journey)
- [ ] Test teacher journey (create exam → view results)
- [ ] Handle edge cases:
  - [ ] Webcam denied
  - [ ] Network drop (grace period)
  - [ ] Page refresh (resume attempt)
- [ ] Ensure proper cleanup on exam end
- [ ] Cross-browser testing (Chrome, Firefox, Edge)

---

## Phase 15: Deployment Preparation
- [ ] Create environment variables setup
- [ ] Database seeding script (demo data)
- [ ] Production build testing
- [ ] Deployment to hosting platform

---

## Non-Goals (Out of Scope for MVP)
- ❌ Subjective answers
- ❌ AI model training
- ❌ Identity verification (ID cards, OCR)
- ❌ Screen recording
- ❌ Mobile app
- ❌ Payment systems
- ❌ Face recognition (only detection)
- ❌ Mobile-first design

---

## Tech Stack
- **Frontend**: Next.js (App Router), TailwindCSS, MediaPipe/face-api.js
- **Backend**: Node.js, Express, JWT Authentication
- **Database**: MongoDB
- **APIs**: REST

---

## Risk Scoring Reference
| Event | Risk Points |
|-------|-------------|
| Tab Switch | +10 |
| Window Blur | +5 |
| No Face Detected | +15 |
| Multiple Faces | +25 |

**Risk Levels:**
- Low: 0–20
- Medium: 21–50  
- High: 51+
