# Smart Medicine Passport — Presentation Guide

> University presentation + viva preparation.
> এই ফাইলটা পড়ে স্লাইড বানাও, আর viva-তে প্রশ্নের উত্তর মুখস্থ করার দরকার নেই — শুধু বুঝে বলো।

---

## Project এক লাইনে

"Smart Medicine Passport" — একটি frontend-only ডিজিটাল হেলথ প্রোটোটাইপ, যেখানে রোগী প্রেসক্রিপশন ও ওষুধ সংরক্ষণ করে, সময়সূচি/রিমাইন্ডার পায়, এবং QR কোড দিয়ে অনুমোদিত ফার্মেসির সাথে রেকর্ড শেয়ার করে।

**Stacks:** HTML5, CSS3, Vanilla JavaScript, LocalStorage · Lucide Icons, SweetAlert2, QRCode.js, html5-qrcode · কোনো backend/database/API নেই।

---

# PART A — SLIDE OUTLINE (১১ স্লাইড)

### Slide 1 — Title
- Project name: **Smart Medicine Passport**
- Subtitle: রোগীর ডিজিটাল ওষুধ ও প্রেসক্রিপশন সঙ্গী
- তোমার নাম, roll/id, course, date
- **Speaker note:** "আজ আমি একটি ডিজিটাল হেলথ প্রোটোটাইপ দেখাবো যা রোগীর ওষুধ ব্যবস্থাপনা সহজ করে।"

### Slide 2 — Problem & Objective
- সমস্যা: কাগজের প্রেসক্রিপশন হারায়, ডোজ ভুলে যাই, ফার্মেসিকে ইতিহাস বলতে সমস্যা হয়।
- Objective: প্রেসক্রিপশন সংরক্ষণ + রিমাইন্ডার + নিরাপদ QR শেয়ারিং এক জায়গায়।
- Scope: শুধু **frontend demo**, real medical service নয়।

### Slide 3 — Solution Overview
- ৩টি role: **রোগী, ফার্মেসি, অ্যাডমিন**।
- রোগী → নিজের রেকর্ড; ফার্মেসি → QR দিয়ে authorized রেকর্ড; অ্যাডমিন → পুরো সিস্টেম।
- মূল ফিচার: Upload, Medicine management, Schedule/Reminder, QR generate, QR scan, Patient record।

### Slide 4 — Technology Stack
- Frontend: HTML5, CSS3, Vanilla JS (Bootstrap/React নেই)।
- Data: **LocalStorage** (ডেমো, ব্রাউজারে)।
- Libraries (CDN): Lucide (icons), SweetAlert2 (dialog/toast), QRCode.js (QR), html5-qrcode (camera)।
- Font: Hind Siliguri (Bangla)।
- **Architecture:** Static site, প্রতিটা page আলাদা HTML + shared CSS/JS।

### Slide 5 — Public Website
- Home, About Us, How It Works, Benefits, Contact।
- Login ও Registration (demo)।
- Responsive nav, mobile menu, modern healthcare design।

### Slide 6 — Patient Dashboard
- Dashboard: stats (prescriptions, active medicines, today's doses, reminders), আজকের schedule, QR preview।
- Prescription: list, detail, upload (image/PDF preview), delete।
- Medicine: add/edit/delete + dosage/frequency/duration/doctor instruction।
- Schedule: সকাল/দুপুর/রাত, "খাওয়া হয়েছে" action।
- QR Code: generate, download PNG, print।
- Profile: edit + **Reset Demo Data**।

### Slide 7 — Pharmacy + QR Sharing
- Scan Patient QR: camera scan **বা** demo scan (sample/all-ID lookup)।
- Patient Record: রোগীর প্রেসক্রিপশন + ওষুধ, উপরে **"Demo Data"** label।
- Access History: প্রতিটা scan লগ হয়।
- Privacy: QR-এ শুধু demo token, কোনো medical data নেই।

### Slide 8 — Admin Dashboard
- Total patients/pharmacies/pending approvals/prescriptions।
- Patient ও Pharmacy table, search।
- Pharmacy **approve/reject** (persist হয়)।
- Activity logs।

### Slide 9 — Demo Flow (এক নজরে)
Home → Login (Patient) → Dashboard → Upload → Medicines → Schedule → QR → Logout → Login (Pharmacy) → Scan → Patient Record → Logout → Login (Admin) → Admin Dashboard।

### Slide 10 — Data, Security & Limitations
- ডেটা: LocalStorage (`smp_...` keys), Reset Demo Data দিয়ে reset।
- **কোনো backend নেই** → কোনো সার্ভারে ডেটা যায় না।
- Demo-only: real OCR/verification নেই, production security নেই, fictional data।
- Camera scan-এর জন্য **HTTPS/localhost** লাগে।

### Slide 11 — Future Scope & Conclusion
- Future: real backend + database + authentication, real-time reminder/push notification, doctor–pharmacy integration, OCR/verification, role-based encryption।
- Conclusion: demo thoroughly demonstrates a complete patient→pharmacy→admin workflow।
- **Thank you + Q&A।**

---

# PART B — DEMO CHECKLIST (presentation করার আগে)

- [ ] Server চালু: `php -S 127.0.0.1:8000` → `http://127.0.0.1:8000`
- [ ] **Profile → Reset Demo Data** একবার চাপো (পুরোনো cache সাফ)
- [ ] Browser e camera + notification permission allow করা
- [ ] Demo credentials হাতে রাখো: `patient@demo.com`, `pharmacy@demo.com`, `admin@demo.com` / `password123`
- [ ] একটা sample prescription image/PDF ঠিক করে রাখো (upload দেখানোর জন্য)
- [ ] Mobile view একবার দেখিয়ে রাখো (responsive sidebar)

**Demo script (মুখে বলার জন্য):**
1. Home দেখাও — এক লাইনে পরিচয়।
2. Patient login → ড্যাশবোর্ডের stats + আজকের schedule।
3. Upload → file preview → save।
4. Medicines → একটা ওষুধ edit/delete।
5. Schedule → "খাওয়া হয়েছে" চাপো।
6. QR → generate + download।
7. Logout → Pharmacy login → Scan Patient QR → "নমুনা রোগীর QR স্ক্যান"।
8. Patient Record → prescription + medicines + "Demo Data" label।
9. Access History → scan log।
10. Logout → Admin login → approve/reject + activity log।

---

# PART C — VIVA CHEAT-SHEET (প্রশ্ন ও উত্তর)

**Q: এই প্রজেক্টের মূল উদ্দেশ্য কী?**
A: রোগীর প্রেসক্রিপশন ও ওষুধ ডিজিটালি সংরক্ষণ, রিমাইন্ডার দেওয়া, এবং QR দিয়ে অনুমোদিত ফার্মেসির সাথে নিরাপদে শেয়ার করা।

**Q: ডেটা কোথায় সংরক্ষিত হয়?**
A: ব্রাউজারের LocalStorage-এ। কোনো database বা server নেই — এটি ডেমো।

**Q: কেন LocalStorage ব্যবহার করেছ?**
A: backend ছাড়া ডেমো ডেটা persist করার সবচেয়ে সহজ উপায়; demo/presentation-এর জন্য যথেষ্ট।

**Q: QR কোডে কী তথ্য থাকে? কোনো ব্যক্তিগত তথ্য আছে?**
A: না। QR-এ শুধু একটি non-sensitive demo token/ID থাকে, কোনো medical information encode করা হয় না।

**Q: ফার্মেসি কীভাবে রোগীর ডেটা পায়?**
A: রোগীর QR স্ক্যান করে (camera বা demo scan)। এরপর patient record page-এ authorized তথ্য দেখায় এবং অ্যাক্সেস history-তে লগ হয়।

**Q: role-based access কীভাবে কাজ করে?**
A: লগইনের সময় role session-এ সেভ হয়। প্রতিটি dashboard-এ `requireRole()` guard থাকে — ভুল role হলে নিজের dashboard/login-এ redirect করে।

**Q: "খাওয়া হয়েছে" বাটনে কী হয়?**
A: সেই reminder-এর status `taken` হয়ে যায়, UI update হয় এবং activity log-এ রেকর্ড হয়।

**Q: Prescription upload-এ OCR/verification আছে?**
A: নেই। এটা demo — শুধু file preview ও তথ্য সংরক্ষণ হয়; UI-তে স্পষ্ট লেখা আছে "not medically verified"।

**Q: ক্যামেরা স্ক্যান কাজ করছে না কেন?**
A: `getUserMedia` শুধু HTTPS বা localhost-এ চলে। না হলে demo scan অপশন ব্যবহার করতে হয়।

**Q: ডেটা রিসেট করবে কীভাবে?**
A: Profile (বা Admin) → "Reset Demo Data" — সব ডেমো ডেটা প্রথম অবস্থায় ফিরে যায়।

**Q: একাধিক ব্যবহারকারী একই ডেটা দেখবে?**
A: না। LocalStorage প্রতি ব্রাউজারে আলাদা, তাই প্রতিটি ভিজিটরের নিজের ডেটা।

**Q: এই প্রজেক্টে কী কী লাইব্রেরি ব্যবহার করেছ?**
A: Lucide Icons (icon), SweetAlert2 (dialog/toast), QRCode.js (QR generate), html5-qrcode (camera scan), Hind Siliguri font। কোনো frontend framework (React/Vue) ব্যবহার করিনি।

**Q: backend যোগ করলে কী বদলাবে?**
A: LocalStorage-এর জায়গায় API/database, real authentication ও authorization, multiple device sync, এবং push notification যোগ করা যাবে — এটাই future scope।

**Q: নিরাপত্তার সীমাবদ্ধতা কী?**
A: এটি demo — password plain demo credential, কোনো encryption/server auth নেই, ডেটা শুধু ব্রাউজারে। Production-এ শক্তিশালী authentication, authorization, encryption দরকার।

---

## উপস্থাপনার টিপস
- প্রতিটা স্লাইডে একটি করে মূল পয়েন্ট বলো, লম্বা বক্তৃতা নয়।
- Demo-তে কোনো কিছু কাজ না করলে শান্ত থেকে demo fallback দেখাও (যেমন camera → sample scan)।
- শেষে সৎভাবে বলো: "এটি একটি সম্পূর্ণ frontend demonstration, production-ready নয়" — এতে পরীক্ষক ভালো নম্বর দেয়।
