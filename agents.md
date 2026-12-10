# Agent Instructions

These instructions apply to every agent/turn working in this repository.

## 1. Always Read the Plan First

- Before starting any task, **read `plan.md`** in the project root and follow it.
- Treat `plan.md` as the source of truth for scope, structure, phases, and quality requirements.
- If `plan.md` and a new request conflict, follow the new request and update `plan.md` to reflect the change.

## 2. Chat Language: Banglish

- Communicate with the user in **Banglish** (Bengali written in English/Latin script).
- Keep technical terms (file names, code, framework names, commands) in English.
- Example: "Plan anujayi ami patient dashboard banacchi, tarpor schedule page e jabo."
- Code comments and file contents can stay in English; only conversational replies must be Banglish.

## 3. Project Context

- Project: **Smart Medicine Passport** — frontend-only interactive prototype.
- No backend, no database, no real API. Demo data lives in LocalStorage.
- Stack: HTML5, CSS3, Bootstrap 5, Vanilla JS, SweetAlert2, Lucide Icons, QRCode.js, html5-qrcode.
- Do not use Vue.js or React.

## 4. Workflow

- Work phase by phase as defined in `plan.md` (Phase 1 → Phase 12).
- Complete and test each phase before moving to the next.
- Every major button/interaction must work — no dead buttons, no lorem ipsum, no broken navigation.
