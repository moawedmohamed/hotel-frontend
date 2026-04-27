# AI Development Workflow

## 🎯 Goal
Build a scalable Auth system using:
- React + TypeScript
- Feature-Driven Design
- Zustand (state)
- Axios (API)
- Tailwind CSS (UI)

---

## 🧩 Phase 1 — UI Analysis (Use Gemini)

Prompt:
Analyze the UI screenshot and extract:
- Layout structure
- Components
- Spacing
- Colors

Output for React + Tailwind implementation.

---

## 🧩 Phase 2 — Architecture (Use GPT-5.3)

Prompt:
Design a Feature-Driven architecture for an Auth system using:
- React + TypeScript
- Zustand
- Axios

Include folder structure and responsibilities.

---

## 🧩 Phase 3 — API Extraction (Use GPT-5.3)

Prompt:
Extract all auth endpoints from this controller.

Generate:
- TypeScript types
- Axios API layer

Rules:
- Do NOT invent endpoints
- Assume JSON responses

---

## 🧩 Phase 4 — Implementation (Use Copilot)

Tasks:
- Build authStore (Zustand)
- Build authApi (Axios)
- Build LoginForm
- Build RegisterForm

Copilot Prompt (use inside code):
Build this component using:
- Zustand store
- Axios API
- Tailwind CSS

Follow Feature-Driven structure.

---

## 🧩 Phase 5 — Integration

- Connect UI with store
- Handle:
  - loading
  - error
  - success
- Store token in localStorage

---

## 🧩 Phase 6 — Debugging (Use GPT-5.3)

Prompt:
Fix this issue and explain:
- root cause
- best fix

---

## ⚠️ Global Rules

- Do NOT invent endpoints
- Always use TypeScript types
- Follow Feature-Driven Design
- Keep code production-ready