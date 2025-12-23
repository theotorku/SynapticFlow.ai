# SynapticFlow 🧠⚡

**SynapticFlow** is a next-generation workflow automation platform designed for the LLM era. Unlike traditional tools that rely on rigid API triggers, SynapticFlow uses intelligent agents to understand context, make decisions, and execute multi-step workflows using natural language.

## 🚀 Vision
Automate Decisions. Automate Work. Automate Growth. SynapticFlow empowers SMBs to build "thinking" automations with plain English.

## 🛠️ Architecture
- **Frontend**: Next.js 15+, Tailwind CSS, React Flow (Visual Builder).
- **Backend**: FastAPI (Python), `uv` package manager, LangChain.
- **Database**: Supabase (Auth, PostgreSQL).
- **Security**: JWT-based authentication for enterprise readiness.

## 📂 Project Structure
- `frontend/`: Premium, glassmorphic dashboard and visual workflow builder.
- `backend/`: High-performance API with agent reasoning traces and auth middleware.
- `database/`: SQL schemas for multi-tenant workflow management.

## 🚦 Getting Started

### Prerequisites
- Python 3.10+
- Node.js 18+
- [uv](https://github.com/astral-sh/uv) installed.

### Backend Setup
```bash
cd backend
uv sync
cp .env.example .env # Update with your Supabase/OpenAI keys
uv run python app/main.py
```

### Frontend Setup
```bash
cd frontend
npm install
npm run dev
```

## ✅ Features Implemented
- [x] Premium Dark-Themed UI.
- [x] Visual Workflow Builder (React Flow).
- [x] JWT Authentication Middleware.
- [x] Agent Reasoning Traces.
- [x] High-performance Backend (FastAPI).

## 📄 License
TBD
