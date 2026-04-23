# ⚡ SiteBuilder — AI-Powered Website Builder

> Turn any idea into a fully functional website in seconds using the power of AI.

![SiteBuilder Banner](https://placehold.co/1200x400/0f0f1a/ffffff?text=SiteBuilder+—+AI+Website+Builder)

---

## 🚀 Live Demo

> Deploy link here

---

## 📌 Table of Contents

- [About the Project](#about-the-project)
- [Features](#features)
- [Tech Stack](#tech-stack)
- [Project Structure](#project-structure)
- [Getting Started](#getting-started)
- [Environment Variables](#environment-variables)
- [How It Works](#how-it-works)
- [Screenshots](#screenshots)
- [Author](#author)

---

## 🧠 About the Project

**SiteBuilder** is a full-stack SaaS application that lets users generate complete, production-ready websites from a single natural language prompt. Powered by LLM APIs via OpenRouter, it enhances user prompts, generates responsive HTML/CSS with Tailwind CSS, and provides an in-browser editor and live preview — all in one seamless experience.

Built as a real-world SaaS product with secure authentication, project history, version control, and a public community showcase.

---

## ✨ Features

- 🤖 **AI Website Generation** — Describe your website, get production-ready HTML + Tailwind CSS instantly
- 🪄 **Prompt Enhancement** — AI automatically expands and improves your prompt before generation
- 👁️ **Live Preview** — Instantly preview your generated website in an iframe
- 🗂️ **Version History** — Every generation is saved; restore any previous version anytime
- ✏️ **In-Browser Editor** — Edit generated code directly with live re-render
- 🌐 **Community Showcase** — Publish your projects and explore what others have built
- 💳 **Free to Use** — No payments required, generate unlimited websites for free
- 🔐 **Authentication** — Secure signup/login with Better Auth (email + social)
- 📱 **Fully Responsive** — Works on all screen sizes

---

## 🛠️ Tech Stack

### Frontend
| Technology | Usage |
|---|---|
| React 18 | UI Framework |
| TypeScript | Type Safety |
| Vite | Build Tool |
| Tailwind CSS | Styling |
| React Router v6 | Client-side Routing |
| Axios | HTTP Client |
| Sonner | Toast Notifications |
| Better Auth UI | Auth Components |

### Backend
| Technology | Usage |
|---|---|
| Node.js | Runtime |
| Express.js v5 | Server Framework |
| TypeScript | Type Safety |
| Prisma ORM | Database ORM |
| PostgreSQL (Neon) | Database |
| Better Auth | Authentication |
| OpenAI SDK | LLM API Client |
| OpenRouter | AI Model Gateway |

---

## 📁 Project Structure

```
site-builder/
├── client/                      # React Frontend
│   ├── src/
│   │   ├── pages/
│   │   │   ├── Home.tsx         # Landing page with prompt input
│   │   │   ├── Projects.tsx     # Single project editor & chat
│   │   │   ├── MyProjects.tsx   # User's project dashboard
│   │   │   ├── Community.tsx    # Public project showcase
│   │   │   ├── Preview.tsx      # Full-screen website preview
│   │   │   ├── View.tsx         # Public view of published site
│   │   │   ├── Loading.tsx      # Post-action loading screen
│   │   │   └── auth/AuthPage.tsx
│   │   ├── components/
│   │   │   ├── Navbar.tsx
│   │   │   ├── Sidebar.tsx
│   │   │   ├── EditorPanel.tsx
│   │   │   └── ProjectPreview.tsx
│   │   └── configs/axios.ts
│   └── package.json
│
└── server/                      # Express Backend
    ├── controllers/
    │   └── userController.ts    # All core business logic
    ├── configs/
    │   └── openai.ts            # OpenRouter AI client
    ├── lib/
    │   └── prisma.ts            # Prisma client instance
    ├── prisma/
    │   └── schema.prisma        # DB schema
    ├── server.ts                # Entry point
    └── package.json
```

---

## 🏁 Getting Started

### Prerequisites
- Node.js 18+
- PostgreSQL database (or [Neon](https://neon.tech) free tier)
- OpenRouter API key — [openrouter.ai](https://openrouter.ai)

### 1. Clone the Repository

```bash
git clone https://github.com/yourusername/SiteBuilder.git
cd SiteBuilder/site-builder
```

### 2. Setup the Server

```bash
cd server
npm install
```

Create a `.env` file in `/server`:
```env
DATABASE_URL=your_postgresql_url
AI_API_KEY=your_openrouter_api_key
BETTER_AUTH_SECRET=your_auth_secret
BETTER_AUTH_URL=http://localhost:5000
```

Run Prisma migrations:
```bash
npx prisma migrate dev
```

Start the server:
```bash
npm run server
```

### 3. Setup the Client

```bash
cd ../client
npm install
```

Create a `.env` file in `/client`:
```env
VITE_API_URL=http://localhost:5000
```

Start the client:
```bash
npm run dev
```

### 4. Open in Browser

```
http://localhost:5173
```

---

## 🔐 Environment Variables

### Server (`/server/.env`)

| Variable | Description |
|---|---|
| `DATABASE_URL` | PostgreSQL connection string |
| `AI_API_KEY` | OpenRouter API key |
| `BETTER_AUTH_SECRET` | Secret for Better Auth sessions |
| `BETTER_AUTH_URL` | Backend URL |

### Client (`/client/.env`)

| Variable | Description |
|---|---|
| `VITE_API_URL` | Backend server URL |

---

## ⚙️ How It Works

```
User enters a prompt
        ↓
Server creates project in DB
        ↓
AI enhances the prompt (Step 1)
        ↓
AI generates full HTML + Tailwind CSS website (Step 2)
        ↓
Code is saved as Version 1 in DB
        ↓
User can preview, edit, regenerate, or publish
```

---

## 📸 Screenshots

| Home | My Projects | Editor |
|---|---|---|
| ![Home](https://placehold.co/400x250/0f0f1a/ffffff?text=Home) | ![Projects](https://placehold.co/400x250/0f0f1a/ffffff?text=My+Projects) | ![Editor](https://placehold.co/400x250/0f0f1a/ffffff?text=Editor) |

---

## 👨‍💻 Author

**Lucky Sharma**
- GitHub: [@yourusername](https://github.com/luckysharma06102004-stack)
- LinkedIn: [Lucky Sharma](https://www.linkedin.com/in/lucky-sharma-7a7792336/)

---

> ⭐ If you found this project helpful, please give it a star!