# Smart Medicine Passport — Implementation Plan

> Frontend-only interactive prototype for a university assignment.
> No backend, no database, no real API. All data is fictional demo data stored in LocalStorage.

---

## 1. Environment Decision

- The `versity_assignment` root is empty except `prompt.md` — **no existing Laravel app**.
- Per the prompt: choose the simplest suitable frontend setup.
- **Decision:** Build a static, framework-free frontend (HTML5 + CSS3 + Vanilla JS).
  - Bootstrap 5 (via CDN) for grid/utilities.
  - Custom CSS design system on top of Bootstrap for the premium healthcare look.
  - SweetAlert2 (CDN) for dialogs/toasts.
  - Lucide Icons (CDN) for icons.
  - QRCode.js (CDN) for QR generation.
  - html5-qrcode (CDN, optional) for camera scanning with demo fallback.
- No Vue / React / build step. Open `index.html` directly or via `php -S` / any static server.

### Proposed file structure

```
versity_assignment/
├── index.html                 # Home
├── about.html
├── how-it-works.html
├── benefits.html
├── contact.html
├── login.html
├── register.html
├── dashboard/
│   ├── patient.html           # Patient dashboard shell
│   ├── prescriptions.html    # My Prescriptions list + detail
│   ├── upload.html           # Upload Prescription (image/PDF preview)
│   ├── medicines.html        # My Medicines (CRUD)
│   ├── schedule.html          # Medicine Schedule & reminders
│   ├── qr-code.html           # My QR Code
│   ├── profile.html
│   ├── pharmacy.html          # Pharmacy dashboard
│   ├── scan.html              # QR Scanner
│   ├── records.html           # Patient Records (accessed list)
│   ├── patient-record.html    # Pharmacy-viewed patient record
│   ├── access-history.html
│   ├── pharmacy-profile.html
│   └── admin.html             # Admin dashboard
├── assets/
│   ├── css/
│   │   ├── theme.css          # Design tokens, typography, components
│   │   └── dashboard.css      # Sidebar, cards, tables, layouts
│   ├── js/
│   │   ├── data.js            # Seed demo data + data helpers
│   │   ├── auth.js            # Demo login/session/role guard
│   │   ├── app.js             # Shared UI (sidebar, toasts, reset)
│   │   ├── patient.js
│   │   ├── pharmacy.js
│   │   ├── admin.js
│   │   └── qr.js
│   └── img/                   # SVG placeholders, logos, demo images
└── plan.md
```

---

## 2. Design System (Phase 2)

- Color tokens (CSS variables):
  - `--navy: #193653`, `--teal: #15958E`, `--bg: #F1F7F8`, `--white: #FFFFFF`, `--accent: #F2A65A`.
- Typography: professional sans (Inter / system stack), clear heading scale.
- Components: rounded cards, soft shadows, buttons (primary/teal/accent/ghost), inputs, badges, tables, modals, empty states, toasts.
- Shared layout:
  - Public nav + footer (`components`-style includes via JS or duplicated markup).
  - Dashboard shell: fixed sidebar + topbar, collapsible on mobile (off-canvas).
- Responsiveness: mobile-first, no horizontal overflow, sidebar becomes drawer under `lg`.

---

## 3. Public Website (Phase 3)

| Page | Key content |
|------|-------------|
| Home | Hero, intro, main features, how it works, patient benefits, pharmacy benefits, responsible antibiotic use, CTA, footer |
| About Us | Mission, story, team/values |
| How It Works | Step-by-step (save → schedule → remind → share via QR) |
| Benefits | Patient + pharmacy benefit grid |
| Contact | Form (frontend validated) + contact info |

All nav links functional, no lorem ipsum.

---

## 4. Auth (Phase 4)

- `login.html` / `register.html` with frontend validation.
- Demo credentials:
  - Patient: `patient@demo.com`
  - Pharmacy: `pharmacy@demo.com`
  - Admin: `admin@demo.com`
  - Password: `password123` (all)
- On login: store `{role, email, name}` in LocalStorage; redirect to role dashboard.
- Route guard in `auth.js`: dashboard pages check session + role, redirect to login if missing.
- Logout clears session and returns to home.
- Visible "Demo Authentication — not production security" note.

---

## 5. Patient Dashboard (Phase 5–7)

Dashboard content:
- Welcome message
- Stat cards: total prescriptions, active medicines, today's doses, upcoming reminders
- Today's medicine schedule
- Upcoming reminders + follow-up reminders
- QR code preview
- Recent prescription history

Pages:
- **My Prescriptions:** list, detail modal, upload image/PDF with preview + file info, add/delete demo prescriptions.
- **My Medicines:** list + detail, add/edit/delete, fields (dosage, frequency, duration, start/end, doctor instructions). Instructions framed as doctor-provided; no auto dosage changes.
- **Medicine Schedule:** morning/afternoon/evening sections, upcoming reminders, mark-as-taken demo action, reminder status.
- **My QR Code:** QR from demo patient ID, show name + demo ID, download PNG, print, pharmacy instructions. No medical data encoded.
- **Profile:** editable demo profile (name, etc.).

Notifications: browser notifications only with explicit permission; otherwise in-app toast. Clearly labeled demo.

---

## 6. Pharmacy Dashboard (Phase 9)

- Sidebar: Dashboard, Scan Patient QR, Patient Records, Access History, Pharmacy Profile, Logout.
- Dashboard: total scans, recent patient access, recent activity, pharmacy status.
- **Scan Patient QR:** camera scan if available, demo scan fallback + "sample patient" button → navigate to patient record.
- **Patient Record:** sample patient (name, demo ID, prescription history, medicine details, dates, instructions) with visible **Demo Data** label.
- **Access History:** list of demo scans.
- **Pharmacy Profile:** editable demo info.

---

## 7. Admin Dashboard (Phase 10)

- Stats: total patients, total pharmacies, pending approvals, total prescriptions.
- Recent activity, activity logs.
- Patient management table, pharmacy management table.
- Approve/Reject demo buttons (persist to LocalStorage).
- Search & filtering.

---

## 8. Data & LocalStorage (Phase 11)

`data.js` seeds and manages:
- 5 patients, 3 pharmacies, 8 prescriptions, 10 medicines, 5 reminders.
- Keys: `smp_session`, `smp_prescriptions`, `smp_medicines`, `smp_reminders`, `smp_pharmacies`, `smp_activities`.
- `Reset Demo Data` action (in profile/settings + admin) clears and reseeds.
- Never store real medical information.

---

## 9. Interactivity Requirements (Phase 11)

Every major button must work: login/logout, navigation, form validation, upload preview, medicine CRUD, QR generate/download, QR scan/simulate, modals, reminder status, pharmacy approval, search/filter, responsive sidebar.

Avoid decorative no-op buttons.

---

## 10. Testing & QA (Phase 12)

- Test all page links (no 404 / broken nav).
- Form validation on login/register/contact/medicine forms.
- Responsive check: mobile/tablet/desktop, no horizontal overflow.
- Demo workflow end-to-end (see scenario below).
- Verify LocalStorage persistence + reset.

### Presentation scenario checklist
1. Home page → 2. Login patient → 3. Dashboard → 4. Upload sample prescription → 5. View medicine records → 6. Open schedule → 7. View QR → 8. Logout → 9. Login pharmacy → 10. QR scanner → 11. Simulate scan → 12. View patient records → 13. Logout → 14. Login admin → 15. Show admin dashboard.

---

## 11. Quality Bar

- Premium healthcare SaaS look, consistent design.
- Fully responsive, no horizontal overflow.
- No lorem ipsum, no broken links, no dead major buttons.
- No backend/database/real APIs. No real patient data.
- Clear "Demo" labeling on auth, QR, notifications, and patient records.

---

## 12. Execution Order

Phase 1 (inspect) ✅ → 2 design system → 3 public → 4 auth → 5 patient dashboard → 6 prescription/medicine → 7 schedule/reminders → 8 QR gen + scanner → 9 pharmacy → 10 admin → 11 LocalStorage/interactions → 12 QA.

Complete and test each phase before moving to the next.
