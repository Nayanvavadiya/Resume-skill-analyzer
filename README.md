# ResumeAI — AI-Powered Resume Screening & Candidate Ranking Platform

> **Sort Resumes with Intelligent Precision.** Upload candidate resumes, select a job role, and let AI rank every applicant in seconds — with matched skills, missing skills, and a match score for each.

---

## 📌 Table of Contents

- [Overview](#overview)
- [Features](#features)
- [Tech Stack](#tech-stack)
- [Screenshots](#screenshots)
- [Getting Started](#getting-started)
- [Environment Variables](#environment-variables)
- [Project Structure](#project-structure)
- [How It Works](#how-it-works)
- [Team](#team)

---

## Overview

**ResumeAI** is a full-stack web application that automates the resume screening process for recruiters and hiring managers. Instead of spending hours manually reading resumes, users can upload multiple candidate resumes (PDF/DOCX), select a target job role, and receive an AI-generated ranked list of candidates in seconds.

For each candidate, the system provides:
- ✅ **Matched Skills** — skills found in the resume that align with the role
- ❌ **Missing Skills** — required skills the candidate lacks (highlighted in red)
- 📊 **Match Percentage** — composite score based on skills and experience
- 📄 **Downloadable PDF Report** — export results for offline sharing

The AI engine is powered by the **Gemini API (gemini-pro)**, which parses resume content contextually — unlike traditional ATS keyword-matching systems.

---

## ✨ Features

### 🔐 Authentication
- Email + Password login with **Email OTP Verification** (6-digit code, 10-min expiry)
- **Google OAuth** and **GitHub OAuth** sign-in
- Secure session management via Supabase Auth with row-level security

### 🧠 AI Resume Analysis
- Upload one or multiple resumes in **PDF or DOCX** format
- Select a job role (Frontend Developer, Backend Developer, Full Stack Developer, Data Scientist, DevOps Engineer, and more)
- AI extracts skills, experience, and qualifications from each resume
- Candidates are **ranked by match percentage**

### 📊 Results Dashboard
- Clean ranked table: Candidate Name · Experience · Match % · Matched Skills · Missing Skills · Other Skills
- Top-ranked candidate highlighted in **gold**
- Missing skills highlighted in **orange-red** for instant visibility
- **Download PDF** report of the full ranking

### 🔒 Security
- 256-bit encrypted OTP transmission
- MongoDB secured with authentication
- Session tokens invalidated on sign-out

---

## 🛠 Tech Stack

| Layer | Technology |
|---|---|
| Frontend | React 18, TypeScript, Tailwind CSS, Vite |
| Backend | Node.js, Express.js |
| AI Engine | Google Gemini API (`gemini-pro`) |
| Authentication | Supabase Auth (Email OTP, Google OAuth, GitHub OAuth) |
| Database | MongoDB |
| PDF Export | Client-side PDF generation |
| Deployment | Coming soon |
| Version Control | Git, GitHub |

---

## 📸 Screenshots

### 🏠 Home / Landing Page
<img width="2778" height="6424" alt="home" src="https://github.com/user-attachments/assets/0288acc3-5e47-4c93-b450-3f482441e7d2" />

### 🔍 Resume Analyzer
<img width="2778" height="1824" alt="analyzer" src="https://github.com/user-attachments/assets/5a226d79-e35e-4ab1-b120-b617b3272b30" />


### 📊 Analysis Results
<img width="2778" height="2364" alt="output_in_website" src="https://github.com/user-attachments/assets/e2f63280-02c0-4921-97f6-641ec94e1037" />


---

## ⚙️ Getting Started

### Prerequisites

- Node.js v18+
- npm or yarn
- MongoDB (local or MongoDB Atlas)
- Supabase account (for authentication)
- Google Gemini API key

### Installation

```bash
# 1. Clone the repository
git clone https://github.com/Nayanvavadiya/Resume-skill-analyzer.git
cd Resume-skill-analyzer

# 2. Install dependencies
npm install

# 3. Set up environment variables (see below)
cp .env.example .env

# 4. Start the development server
npm run dev
```

The app will run at `http://localhost:5173`

---

## 🔑 Environment Variables

Create a `.env` file in the root directory and add the following:

```env
# Supabase (Authentication)
VITE_SUPABASE_URL=your_supabase_project_url
VITE_SUPABASE_ANON_KEY=your_supabase_anon_key

# MongoDB
MONGODB_URI=mongodb://localhost:27017/resumeai
# or MongoDB Atlas:
# MONGODB_URI=mongodb+srv://<username>:<password>@cluster.mongodb.net/resumeai

# Gemini API
VITE_GEMINI_API_KEY=your_gemini_api_key
```

> ⚠️ Never commit your `.env` file. Make sure it is listed in `.gitignore`.

---

## 📁 Project Structure

```
Resume-skill-analyzer/
├── public/
├── src/
│   ├── components/         # Reusable UI components
│   ├── pages/              # Route-level pages (Home, Login, Signup, Analyzer, Results)
│   ├── api/
│   │   └── api.js          # Axios instance + API call functions
│   ├── services/
│   │   └── otpService.js   # Supabase OTP send/verify handlers
│   ├── lib/
│   │   └── db.js           # MongoDB connection (Mongoose)
│   └── App.tsx
├── server/
│   ├── models/             # Mongoose schemas (User, Analysis)
│   ├── routes/             # Express API routes
│   └── index.js            # Express server entry point
├── .env.example
├── index.html
├── package.json
├── tailwind.config.ts
├── tsconfig.json
└── vite.config.ts
```

---

## 🔄 How It Works

```
1. Recruiter registers → Supabase sends 6-digit OTP to email
2. Recruiter verifies OTP → Session token issued
3. Recruiter selects job role (e.g. "Frontend Developer")
4. Recruiter uploads candidate resumes (PDF / DOCX)
5. Frontend encodes resumes + constructs Gemini API prompt with role & required skills
6. Gemini API parses each resume → extracts skills, experience, match %
7. Returns structured JSON array ranked by match percentage
8. Results table rendered — top candidate highlighted in gold, missing skills in red
9. Recruiter downloads PDF report or uploads more resumes
10. Sign out → session invalidated
```

### AI Prompt Logic

The Gemini API receives a structured system prompt instructing it to act as a senior technical recruiter and return results in this JSON format:

```json
{
  "name": "",
  "match_percentage": "",
  "matched_skills": [],
  "missing_skills": [],
  "experience_level": "",
  "education": "",
  "strengths": [],
  "weaknesses": [],
  "final_score": "",
  "suggestions": []
}
```

### Scoring Model

| Factor | Weight |
|---|---|
| Skill Match % (required skills present) | Primary |
| Years of Relevant Experience | Secondary |
| Supplementary / Bonus Skills | Tertiary |

Missing required skills are listed **explicitly** rather than silently reducing the score — ensuring full transparency for the recruiter.

---

## 🧪 Test Coverage

All 13 system test cases passed:

| # | Test Case | Status |
|---|---|---|
| TC01 | User Signup + OTP dispatch | ✅ Pass |
| TC02 | OTP Verification | ✅ Pass |
| TC03 | Google OAuth Login | ✅ Pass |
| TC04 | GitHub OAuth Login | ✅ Pass |
| TC05 | Role Selection | ✅ Pass |
| TC06 | PDF Resume Upload | ✅ Pass |
| TC07 | DOCX Resume Upload | ✅ Pass |
| TC08 | AI Analysis (Role + 3 resumes) | ✅ Pass |
| TC09 | Top Candidate Highlight | ✅ Pass |
| TC10 | Missing Skills Display | ✅ Pass |
| TC11 | PDF Download | ✅ Pass |
| TC12 | No Role Selected Validation | ✅ Pass |
| TC13 | Sign Out | ✅ Pass |

---

## 🔮 Future Enhancements

- [ ] Deploy to Vercel (frontend) + Railway / Render (backend) + MongoDB Atlas
- [ ] Custom job description input (free-text instead of dropdown roles)
- [ ] Weighted custom scoring criteria per recruiter
- [ ] Candidate history & talent pool database
- [ ] Automated shortlist email notifications
- [ ] Multi-language resume support
- [ ] Analytics dashboard (avg match scores, skill gap trends)
- [ ] React Native mobile app

---


<p align="center">Made with ❤️ by Team ResumeAI · © 2026 ResumeAI. All rights reserved.</p>
