# Copilot Context

## Architecture
- Feature-Driven Design

## Stack
- React + TypeScript
- Zustand (state management)
- Axios (API layer)
- Tailwind CSS

## Auth Feature قواعد

- Location: src/features/auth

### Store
- Zustand store (authStore)
- Holds: user, token, loading, error

### API
- Use Axios
- Defined in: authApi.ts
- Do NOT call fetch directly

### Components
- LoginForm
- RegisterForm
- AuthSwitcher

## Rules

- Do NOT invent API endpoints
- Always use authApi
- Always use TypeScript types
- Keep components clean and reusable