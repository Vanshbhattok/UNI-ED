<div align="center">

# UniEd — Dual-Track Language Learning Academy

**Master spoken world languages and software engineering languages — powered by native video tutorials, interactive practice labs, and real-time Gemini AI.**

![Next.js](https://img.shields.io/badge/Next.js-16.1.6-000000?style=for-the-badge&logo=nextdotjs&logoColor=white)
![React](https://img.shields.io/badge/React-19.2.3-20232A?style=for-the-badge&logo=react&logoColor=61DAFB)
![TypeScript](https://img.shields.io/badge/TypeScript-5.9-3178C6?style=for-the-badge&logo=typescript&logoColor=white)
![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-v4-06B6D4?style=for-the-badge&logo=tailwindcss&logoColor=white)
![Clerk](https://img.shields.io/badge/Auth-Clerk-6C47FF?style=for-the-badge&logo=clerk&logoColor=white)
![Neon Postgres](https://img.shields.io/badge/Database-Neon_Postgres-00E599?style=for-the-badge&logo=postgresql&logoColor=000000)
![Gemini AI](https://img.shields.io/badge/AI-Gemini_2.5_Flash-4285F4?style=for-the-badge&logo=googlegemini&logoColor=white)
![License](https://img.shields.io/badge/License-Apache_2.0-blue?style=for-the-badge)

[Features](#-key-features) • [Architecture Graphs](#-architecture--diagrams) • [Tech Stack](#-tech-stack) • [How to Use](#-how-to-use-the-app) • [Local Setup](#-local-setup--installation) • [CI/CD & Deployment](#-cicd--deployment)

</div>

---

## 📖 Overview

**UniEd** (`UniEd Learning Academy`) is a full-stack Learning Management System designed around two complementary pillars:

1. **World Spoken Languages (7 Starter Tracks):** Spanish, Japanese, French, German, Mandarin Chinese, Italian, and Korean.
2. **Programming & Engineering Languages (5 Starter Tracks):** JavaScript/TypeScript, Java, C/C++, C#/.NET Core, and Python.

Beyond the **12 curated, oEmbed-verified starter courses**, any signed-in user can enter **any topic** (e.g., *DevOps & Kubernetes*, *Rust*, *Conversational Italian*) into the **AI Course Builder** to generate a complete, private course with real-time verified YouTube video tutorials and a topic-matched banner image — without hardcoding backend entries.

---

## ✨ Key Features

| Feature | Description |
| :--- | :--- |
| **Dual-Track Course Catalog** | Browse & search across **World Languages** and **Programming Languages** with animated stream tabs and language filter pills (`/browse`). |
| **Real-Time AI Course Builder** | Powered by `gemini-2.5-flash`. Generates a structured syllabus, searches YouTube live, verifies every video via `oEmbed`, and fetches a topic-matched banner via Wikipedia PageImages / YouTube thumbnails (`/admin/create-course`). |
| **Personal Course Studio & Admin Portal** | Default courses (`createdBy = "system"`) are visible to everyone. User-generated courses are **private to the creator's Clerk account** (`createdBy = userId`). Admins in `ADMIN_USERS` can manage all courses (`/admin`). |
| **Course & Lesson Editor** | Edit course metadata, update pricing/images, add/delete lessons, edit video URLs, and reorder lessons with up/down controls (`/admin/edit-course/[id]`). |
| **Interactive Lesson Player** | Embedded YouTube & direct MP4/WebM playback, mobile-responsive syllabus drawer, progress tracking, and automatic course completion certificates (`/course/[id]/lesson/[lessonId]`). |
| **Dynamic Practice & Quizzes** | Language-aware vocabulary & phonetic pronunciation (Web Speech API) for 10 spoken languages, copyable idiomatic snippets for 8 coding languages, and instant-graded quizzes (`LessonPractice.tsx`). |
| **24/7 AI Polyglot Tutor** | Context-aware lesson chat powered by `gemini-2.5-flash` for translations, grammar breakdowns, pronunciation tips, and code explanations (`AiTutor.tsx`). |
| **Printable Certificates** | Unlocks a formatted, printable **Certificate of Completion** issued by **UniED Learning Academy** when a learner reaches 100% progress. |
| **Modern Motion UI & Dark Mode** | Built with **React Bits** (`Aurora`, `BlurText`, `ShinyText`, `SpotlightCard`, `CountUp`, `GlareHover`), **Motion** (`motion/react`), custom `UniEdLogo`, and persisted Light/Dark mode. |
| **Toast & Confirm UX** | Custom global `ToastProvider` and promise-based `ConfirmModal` replacing all native browser `alert()` / `confirm()` dialogs. |

---

## 📊 Architecture & Diagrams

### 1. System Architecture & User Flow

```mermaid
---
title: UniEd - System Architecture & User Flow
---
flowchart TD
    classDef ui fill:#DBEAFE,stroke:#2563EB,stroke-width:2px,color:#1E3A8A
    classDef auth fill:#D1FAE5,stroke:#059669,stroke-width:2px,color:#064E3B
    classDef lesson fill:#FEF3C7,stroke:#D97706,stroke-width:2px,color:#78350F
    classDef ai fill:#F3E8FF,stroke:#9333EA,stroke-width:2px,color:#581C87
    classDef db fill:#CFFAFE,stroke:#0891B2,stroke-width:2px,color:#164E63
    classDef api fill:#FFE4E6,stroke:#E11D48,stroke-width:2px,color:#881337

    User["Learner / Creator (Browser)"]:::ui --> Landing["Landing Page (/)"]:::ui
    Landing --> Auth["Clerk Auth (/sign-in, /sign-up)"]:::auth
    Landing --> Browse["Browse Catalog (/browse)"]:::ui

    Auth --> Proxy["Proxy Middleware (src/proxy.ts)"]:::auth
    Proxy -->|"Protected"| Dashboard["Student Dashboard (/dashboard)"]:::ui
    Proxy -->|"Protected"| Studio["Course Studio / Admin (/admin)"]:::ui
    Proxy -->|"Protected"| Lesson["Lesson Player (/course/[id]/lesson/[lessonId])"]:::lesson

    Browse -->|"Default + Own Courses"| CourseDetail["Course Detail (/course/[id])"]:::ui
    Dashboard --> CourseDetail
    CourseDetail -->|"Enroll"| Lesson

    subgraph LearningExperience["Interactive Lesson Experience"]
        Video["VideoPlayer (YouTube / MP4)"]:::lesson
        Practice["LessonPractice (Vocab, Code, Speech, Quiz)"]:::lesson
        Tutor["AI Polyglot Tutor (AiTutor.tsx)"]:::ai
        Cert["CertificateModal (100% Complete)"]:::lesson
    end

    Lesson --> Video
    Lesson --> Practice
    Lesson --> Tutor
    Lesson --> Cert

    subgraph CreatorTools["Creator & Admin Tools"]
        Builder["AI Course Builder (/admin/create-course)"]:::ai
        Editor["Course & Lesson Editor (/admin/edit-course/[id])"]:::ui
    end

    Studio --> Builder
    Studio --> Editor

    Dashboard --> Actions["Server Actions (courseActions.ts, lessonActions.ts)"]:::db
    CourseDetail --> Actions
    Lesson --> Actions
    Builder --> Actions
    Editor --> Actions

    Actions --> DB[("Neon Postgres (Drizzle ORM)")]:::db
    Builder --> AI["aiService.ts (gemini-2.5-flash)"]:::ai
    Tutor --> AI
    AI --> YT["YouTube Search + oEmbed Verify"]:::api
    AI --> Wiki["Wikipedia PageImages / YT Thumbnail"]:::api
```

> **How it flows:** Public visitors can explore the landing page and default catalog. Clerk protects `/dashboard`, `/admin/*`, and `/course/*/lesson/*` via Next.js 16 `src/proxy.ts`. All database mutations and AI calls execute securely on the server via Server Actions.

---

### 2. Real-Time AI Course Builder Sequence

```mermaid
---
title: UniEd - Real-Time AI Course Builder Sequence
---
sequenceDiagram
    autonumber
    actor U as Signed-In User
    participant UI as CreateCourse UI
    participant AI as aiService.ts (Server)
    participant G as Gemini (gemini-2.5-flash)
    participant YT as YouTube + oEmbed
    participant W as Wikipedia API
    participant DB as Neon Postgres

    rect rgb(239, 246, 255)
        Note over U,G: Phase 1 - AI Curriculum Generation
        U->>UI: Enter any topic (e.g., "DevOps" or "Italian")
        UI->>AI: generateCourseOutline(topic)
        AI->>G: Prompt for JSON outline + search queries
        G-->>AI: Course info, bannerSearchQuery, lessons + videoSearchQuery
    end

    rect rgb(250, 245, 255)
        Note over AI,W: Phase 2 - Real-Time Video & Banner Verification
        loop For each generated lesson
            AI->>YT: searchLiveYouTubeVideo(videoSearchQuery)
            YT-->>AI: Verified embeddable YouTube URL + thumbnail
        end
        AI->>W: searchLiveBannerImage(bannerSearchQuery, ytThumbnail)
        W-->>AI: Topic-matched raster banner URL
        AI-->>UI: Complete curriculum with banner & playable videos
    end

    rect rgb(236, 253, 245)
        Note over U,DB: Phase 3 - Publish Personal Course
        U->>UI: Click "Publish to My Course Studio"
        UI->>DB: createCourse() with createdBy = Clerk userId
        UI->>DB: createLesson() for each lesson
        DB-->>UI: Course saved & ready to learn
    end
```

> **Why no broken AI videos?** Instead of asking Gemini to guess YouTube URLs (which often 404), Gemini generates targeted `videoSearchQuery` strings. The server searches YouTube in real time, deduplicates IDs across lessons, and validates embeddability via YouTube's `oEmbed` API before attaching them. If Gemini is unavailable, a structured fallback curriculum kicks in automatically.

---

### 3. Database Schema (Neon Postgres + Drizzle ORM)

```mermaid
---
title: UniEd - Database Schema (Neon Postgres + Drizzle ORM)
---
erDiagram
    COURSE ||--o{ LESSON : contains
    COURSE ||--o{ ENROLLMENT : has
    LESSON ||--o{ USER_PROGRESS : tracks

    COURSE {
        serial id PK
        varchar name
        text description
        varchar image
        varchar category
        varchar level
        integer price
        varchar createdBy "system or Clerk userId"
        varchar instructor
        timestamp createdAt
    }

    LESSON {
        serial id PK
        integer courseId FK
        varchar title
        text description
        varchar videoUrl
        varchar duration
        integer order
    }

    ENROLLMENT {
        serial id PK
        varchar userId "Clerk userId"
        integer courseId FK
        timestamp enrolledAt
    }

    USER_PROGRESS {
        serial id PK
        varchar userId "Clerk userId"
        integer lessonId FK
        boolean completed
        timestamp completedAt
    }
```

> **Cascading integrity:** Deleting a course automatically removes its associated `lesson` and `enrollment` rows (and `userProgress` rows tied to those lessons) via `onDelete: 'cascade'`.

---

### 4. Access Control & Personal Course Visibility

```mermaid
---
title: UniEd - Access Control & Personal Course Visibility
---
flowchart LR
    classDef entry fill:#E0E7FF,stroke:#4F46E5,stroke-width:2px,color:#312E81
    classDef check fill:#FEF3C7,stroke:#D97706,stroke-width:2px,color:#78350F
    classDef pub fill:#E0F2FE,stroke:#0284C7,stroke-width:2px,color:#0C4A6E
    classDef allow fill:#DCFCE7,stroke:#16A34A,stroke-width:2px,color:#14532D
    classDef deny fill:#FEE2E2,stroke:#DC2626,stroke-width:2px,color:#7F1D1D

    Req["Incoming Request / Server Action"]:::entry --> CheckAuth{"Signed in via Clerk?"}:::check
    CheckAuth -->|"No"| Public["Browse shows only createdBy = system"]:::pub
    CheckAuth -->|"Yes (userId)"| Scope{"Action Type?"}:::check

    Scope -->|"Browse / Search / View"| Visibility["Visible: createdBy = system OR createdBy = userId"]:::pub
    Scope -->|"Create Course"| Create["Allowed for any user (forces createdBy = userId)"]:::allow
    Scope -->|"Edit / Delete Course or Lesson"| OwnerCheck{"userId in ADMIN_USERS OR course.createdBy == userId?"}:::check

    OwnerCheck -->|"Yes"| Allow["Operation Allowed"]:::allow
    OwnerCheck -->|"No"| Deny["403 Forbidden Error"]:::deny
```

> **Data isolation:** `createdBy` is always enforced server-side from the verified Clerk session (`requireAuth()`), preventing spoofing. Users only ever see default courses and their own private creations in `/browse` and `/course/[id]`.

---

## 🛠 Tech Stack

| Layer | Technologies |
| :--- | :--- |
| **Framework & Language** | Next.js 16.1.6 (App Router, Turbopack), React 19.2.3, TypeScript 5.9.3 |
| **Styling & Design System** | Tailwind CSS v4, `shadcn/ui`, `class-variance-authority`, `tailwind-merge`, `tw-animate-css` |
| **Motion & UI Effects** | **React Bits** (`Aurora`, `BlurText`, `ShinyText`, `SpotlightCard`, `CountUp`, `GlareHover`), `motion` (`motion/react`), Lucide React |
| **Authentication** | Clerk (`@clerk/nextjs` v7) with `clerkMiddleware` (`src/proxy.ts`) and server-action guards (`src/lib/auth.ts`) |
| **Database & ORM** | Neon Serverless PostgreSQL (`@neondatabase/serverless`), Drizzle ORM (`drizzle-orm`), Drizzle Kit |
| **AI & Media APIs** | Google Generative AI (`@google/generative-ai` — `gemini-2.5-flash`), YouTube Search & `oEmbed`, Wikipedia PageImages API, Web Speech API |
| **CI/CD & Hosting** | GitHub Actions (`.github/workflows/ci.yml`), Vercel |

---

## 📂 Project Structure

<details>
<summary><b>Click to expand full folder structure</b></summary>

```text
UniEd/
├── .github/
│   └── workflows/
│       └── ci.yml                       # GitHub Actions CI (typecheck, lint, build)
├── src/
│   ├── proxy.ts                         # Next.js 16 Clerk middleware for protected routes
│   ├── app/
│   │   ├── page.tsx                     # Landing page (Aurora hero, BlurText, SpotlightCards)
│   │   ├── layout.tsx                   # Root layout (ClerkProvider, ThemeProvider, Toast, Confirm)
│   │   ├── globals.css                  # Tailwind v4 tokens, dark mode & smooth scroll
│   │   ├── (auth)/
│   │   │   ├── sign-in/[[...sign-in]]/  # Clerk sign-in route
│   │   │   └── sign-up/[[...sign-up]]/  # Clerk sign-up route
│   │   ├── browse/page.tsx              # Catalog with stream tabs, language pills & search
│   │   ├── dashboard/page.tsx           # Student portal, metrics & Continue Learning card
│   │   ├── course/[id]/
│   │   │   ├── page.tsx                 # Course overview, enrollment & curriculum list
│   │   │   └── lesson/[lessonId]/       # Video player, notes, practice quiz & AI tutor
│   │   └── admin/
│   │       ├── page.tsx                 # Course Studio / Admin Portal
│   │       ├── create-course/page.tsx   # Real-time AI Course Builder
│   │       └── edit-course/[id]/        # Course & lesson editor with reordering
│   ├── components/
│   │   ├── brand/UniEdLogo.tsx          # Geometric dual-ribbon brand mark
│   │   ├── motion/MotionPrimitives.tsx  # Theme-aware Aurora, SpotlightCard & fade wrappers
│   │   ├── course/                      # AiTutor, CertificateModal, CourseCard, LessonPractice, VideoPlayer
│   │   ├── layout/                      # DashboardLayout, Header, MobileNav, Sidebar
│   │   ├── theme/                       # ThemeProvider, ThemeToggle
│   │   ├── ui/                          # Toast, ConfirmModal
│   │   └── *.tsx                        # React Bits components (Aurora, BlurText, CountUp, etc.)
│   └── lib/
│       ├── schema.ts                    # Drizzle PostgreSQL schema & relations
│       ├── db.ts                        # Neon serverless Drizzle client
│       ├── seed.ts                      # 12 verified starter courses (World + Programming)
│       ├── auth.ts                      # requireAuth, isAdminUser, requireCourseOwnerOrAdmin
│       ├── aiService.ts                 # Gemini 2.5 Flash + live YouTube/Wikipedia resolvers
│       ├── types.ts                     # Shared TypeScript interfaces
│       └── actions/                     # courseActions.ts, lessonActions.ts
├── components.json                      # shadcn/ui + @react-bits registry config
├── drizzle.config.ts                    # Drizzle Kit config (reads .env.local)
└── package.json                         # Scripts & dependencies
```

</details>

---

## 🧭 How to Use the App

1. **Explore the Landing & Catalog (`/`, `/browse`)**
   - Toggle **Light / Dark mode** from the floating navbar or dashboard header.
   - Switch between **All Languages**, **World Languages**, and **Programming Languages** or use the language pills and search bar.
2. **Sign Up / Sign In (`/sign-up`, `/sign-in`)**
   - Authenticate with Email or OAuth via Clerk to unlock your Student Dashboard, Course Studio, and lesson progress tracking.
3. **Enroll & Learn (`/course/[id]`, `/course/[id]/lesson/[lessonId]`)**
   - Click **Enroll Now** on any course to access its lessons.
   - Watch the embedded video, switch to **Interactive Practice & Quiz** to hear pronunciation (World Languages) or copy code snippets (Programming Languages), and take the instant-graded quiz.
   - Ask the **AI Polyglot Tutor** any question in the right-hand chat panel.
   - Click **Mark as Completed** on each lesson — reaching **100%** unlocks your printable **Certificate of Completion**.
4. **Track Progress (`/dashboard`)**
   - View **Enrolled**, **In Progress**, **Completed**, and **Lessons Done** counters, resume directly from the **Continue Learning** card, and revisit completed courses.
5. **Create a Custom AI Course (`/admin/create-course`)**
   - Enter *any* topic (or pick a suggestion chip like *DevOps & Kubernetes* or *Conversational Italian A1*).
   - Preview the generated banner, syllabus, and verified videos, then click **Publish to My Course Studio**.
   - Your new course is authored as **UniED Learning Academy** and stays **private to your account**.
6. **Edit & Reorder Courses (`/admin`, `/admin/edit-course/[id]`)**
   - Manage your personal courses (or all platform courses if listed in `ADMIN_USERS`).
   - Edit course details, swap video URLs, add/delete lessons, or reorder lessons with the up/down controls.

---

## 💻 Local Setup & Installation

<details>
<summary><b>Click to expand step-by-step setup guide</b></summary>

### Prerequisites
- **Node.js** `>= 20.9.0` (recommended: Node `22`)
- A **Neon PostgreSQL** database (`DATABASE_URL`)
- A **Clerk** application (`NEXT_PUBLIC_CLERK_PUBLISHABLE_KEY`, `CLERK_SECRET_KEY`)
- *(Optional)* A **Google Gemini API Key** (`GOOGLE_GENERATIVE_AI_API_KEY`) for live AI responses

### 1. Clone & Install Dependencies

```bash
git clone https://github.com/Vanshbhattok/UNI-ED.git
cd UNI-ED
npm install --legacy-peer-deps
```

### 2. Configure `.env.local`

Create a `.env.local` file in the project root:

```env
# Neon PostgreSQL
DATABASE_URL=postgresql://...

# Clerk Authentication
NEXT_PUBLIC_CLERK_PUBLISHABLE_KEY=pk_test_...
CLERK_SECRET_KEY=sk_test_...
NEXT_PUBLIC_CLERK_SIGN_IN_URL=/sign-in
NEXT_PUBLIC_CLERK_SIGN_UP_URL=/sign-up

# Google Gemini AI (optional — local fallback used if omitted)
GOOGLE_GENERATIVE_AI_API_KEY=AIza...

# Admin Protection (optional — comma-separated Clerk user IDs)
ADMIN_USERS=user_...
```

### 3. Push Database Schema & Seed Starter Courses

```bash
npm run db:push
npm run db:seed
```

### 4. Start the Development Server

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

</details>

---

## 📜 Available Scripts

| Command | Description |
| :--- | :--- |
| `npm run dev` | Starts the Next.js development server with Turbopack. |
| `npm run build` | Creates an optimized production build. |
| `npm run start` | Runs the production build locally. |
| `npm run lint` | Runs ESLint across the repository. |
| `npm run typecheck` | Runs TypeScript type checking (`tsc --noEmit`). |
| `npm run db:push` | Pushes the Drizzle schema (`src/lib/schema.ts`) to Neon Postgres. |
| `npm run db:seed` | Seeds the 12 default World & Programming Language courses. |

---

## 🚀 CI/CD & Deployment

- **GitHub Actions CI** ([`.github/workflows/ci.yml`](.github/workflows/ci.yml)): Runs automatically on pushes and pull requests to `main` and `master` using Node 22:
  1. `npm ci --legacy-peer-deps`
  2. `npm run typecheck`
  3. `npm run lint`
  4. `npm run build`
- **Vercel Deployment:** Import the repository on Vercel, add the same environment variables from `.env.local` under **Project Settings → Environment Variables**, and deploy. (No extra Vercel marketplace integrations are required if using existing Neon/Clerk instances.)

---

## 📄 License

This project is licensed under the **Apache License 2.0** — see the [LICENSE](LICENSE) file for details.

---

<div align="center">
  Built by <b>UniEd Learning Academy</b> · Powered by Next.js, Neon, Clerk, Gemini AI &amp; React Bits
</div>
