/* ============================================================
   Smart Medicine Passport — Demo Data Layer
   All data is fictional and stored in LocalStorage.
   ============================================================ */

const SMK = {
  SESSION: 'smp_session',
  PATIENTS: 'smp_patients',
  PHARMACIES: 'smp_pharmacies',
  PRESCRIPTIONS: 'smp_prescriptions',
  MEDICINES: 'smp_medicines',
  REMINDERS: 'smp_reminders',
  ACTIVITIES: 'smp_activities',
  SCANS: 'smp_scans',
  SEEDED: 'smp_seeded',
};

const CURRENT_PATIENT_ID = 'SMP-2024-0042';
const DEMO_DOCTOR = 'ডা. সাহিদা আক্তার';

/* ---------- Storage helpers ---------- */
function smpGet(key, fallback) {
  try {
    const raw = localStorage.getItem(key);
    return raw ? JSON.parse(raw) : fallback;
  } catch (e) {
    return fallback;
  }
}
function smpSet(key, value) {
  localStorage.setItem(key, JSON.stringify(value));
}
function smpUid(prefix) {
  return prefix + '-' + Math.random().toString(36).slice(2, 8).toUpperCase();
}

/* ---------- Seed data ---------- */
function seedData(force) {
  if (!force && localStorage.getItem(SMK.SEEDED) === 'yes') return;

  const patients = [
    { id: 'SMP-2024-0042', name: 'রুবাইয়া এনি', email: 'patient@demo.com', phone: '+৮৮০ ১৭০০-০০০০৪২', dob: '1994-03-12', blood: 'O+', address: 'ধানমন্ডি, ঢাকা', joined: '2024-01-18' },
    { id: 'SMP-2024-0043', name: 'নাসির আহমেদ রুবেল', email: 'rafiq@demo.com', phone: '+৮৮০ ১৭০০-০০০০৪৩', dob: '1988-07-22', blood: 'B+', address: 'মিরপুর, ঢাকা', joined: '2024-02-03' },
    { id: 'SMP-2024-0044', name: 'শিবলু রহমান', email: 'nusrat@demo.com', phone: '+৮৮০ ১৭০০-০০০০৪৪', dob: '1999-11-05', blood: 'A+', address: 'উত্তরা, ঢাকা', joined: '2024-02-20' },
    { id: 'SMP-2024-0045', name: 'ইয়াসিন আরাফাত', email: 'tanvir@demo.com', phone: '+৮৮০ ১৭০০-০০০০৪৫', dob: '1991-05-30', blood: 'AB+', address: 'গুলশান, ঢাকা', joined: '2024-03-11' },
    { id: 'SMP-2024-0046', name: 'লামিয়া ইসলাম', email: 'farzana@demo.com', phone: '+৮৮০ ১৭০০-০০০০৪৬', dob: '1985-09-17', blood: 'O-', address: 'বনানী, ঢাকা', joined: '2024-03-28' },
  ];

  const pharmacies = [
    { id: 'PHM-001', name: 'MediCare Pharmacy', owner: 'গ্রিন লাইফ লিমিটেড', email: 'pharmacy@demo.com', phone: '+৮৮০ ১৮১১-১১১২২২', address: 'রোড ৫, ধানমন্ডি', status: 'approved', scans: 34, joined: '2024-01-10' },
    { id: 'PHM-002', name: 'HealthPlus Drugstore', owner: 'ওয়েলনেস বিডি', email: 'healthplus@demo.com', phone: '+৮৮০ ১৮১১-৩৩৩৪৪৪', address: 'মিরপুর ১০, ঢাকা', status: 'pending', scans: 0, joined: '2024-04-02' },
    { id: 'PHM-003', name: 'Trust Pharma', owner: 'ট্রাস্ট গ্রুপ', email: 'trust@demo.com', phone: '+৮৮০ ১৮১১-৫৫৫৬৬৬', address: 'উত্তরা সেক্টর ৭', status: 'approved', scans: 21, joined: '2024-02-15' },
  ];

  const prescriptions = [
    { id: 'PRX-1001', patientId: 'SMP-2024-0042', title: 'তীব্র ব্রংকাইটিসের চিকিৎসা', doctor: DEMO_DOCTOR, hospital: 'ঢাকা মেডিকেল কলেজ', date: '2024-05-02', status: 'Active', notes: 'পুরো কোর্স শেষ করুন। ঠান্ডা পানীয় এড়িয়ে চলুন।', medicines: ['MED-1001', 'MED-1002'] },
    { id: 'PRX-1002', patientId: 'SMP-2024-0042', title: 'মৌসুমি অ্যালার্জি', doctor: DEMO_DOCTOR, hospital: 'স্কয়ার হাসপাতাল', date: '2024-04-12', status: 'Completed', notes: 'রাতে অ্যান্টিহিস্টামিন খান।', medicines: ['MED-1003'] },
    { id: 'PRX-1003', patientId: 'SMP-2024-0042', title: 'ভিটামিন ডি ঘাটতি', doctor: DEMO_DOCTOR, hospital: 'পপুলার ডায়াগনস্টিক', date: '2024-03-20', status: 'Completed', notes: '৮ সপ্তাহ ধরে সাপ্তাহিক সাপ্লিমেন্ট।', medicines: ['MED-1004'] },
    { id: 'PRX-1004', patientId: 'SMP-2024-0043', title: 'উচ্চ রক্তচাপ নিয়ন্ত্রণ', doctor: DEMO_DOCTOR, hospital: 'জাতীয় হৃদরোগ ফাউন্ডেশন', date: '2024-05-05', status: 'Active', notes: 'লবণ কম খান। প্রতিদিন রক্তচাপ মাপুন।', medicines: ['MED-1005'] },
    { id: 'PRX-1005', patientId: 'SMP-2024-0044', title: 'মাইগ্রেন নিরাময়', doctor: DEMO_DOCTOR, hospital: 'স্কয়ার হাসপাতাল', date: '2024-04-28', status: 'Active', notes: 'মাইগ্রেনের সময় অন্ধকার ঘরে বিশ্রাম নিন।', medicines: ['MED-1006'] },
    { id: 'PRX-1006', patientId: 'SMP-2024-0045', title: 'টাইপ ২ ডায়াবেটিস যত্ন', doctor: DEMO_DOCTOR, hospital: 'বারডেম', date: '2024-05-01', status: 'Active', notes: 'দিনে দুবার রক্তে শর্করা পরীক্ষা করুন।', medicines: ['MED-1007', 'MED-1008'] },
    { id: 'PRX-1007', patientId: 'SMP-2024-0046', title: 'গ্যাস্ট্রাইটিসের চিকিৎসা', doctor: DEMO_DOCTOR, hospital: 'ইউনাইটেড হাসপাতাল', date: '2024-04-18', status: 'Completed', notes: 'খাবারের আগে ওষুধ খান।', medicines: ['MED-1009'] },
    { id: 'PRX-1008', patientId: 'SMP-2024-0042', title: 'হালকা জ্বর ও শরীর ব্যথা', doctor: DEMO_DOCTOR, hospital: 'ঢাকা মেডিকেল কলেজ', date: '2024-05-09', status: 'Active', notes: '১০০°F এর বেশি জ্বর হলেই প্যারাসিটামল খান।', medicines: ['MED-1010'] },
  ];

  const medicines = [
    { id: 'MED-1001', patientId: 'SMP-2024-0042', name: 'Amoxicillin', strength: '500 mg', form: 'ক্যাপসুল', dosage: '১টি ক্যাপসুল', frequency: 'দিনে তিনবার', duration: '৭ দিন', start: '2024-05-02', end: '2024-05-09', instruction: 'খাবারের পর পানি দিয়ে খান। পুরো কোর্স শেষ করুন।', doctor: DEMO_DOCTOR },
    { id: 'MED-1002', patientId: 'SMP-2024-0042', name: 'Guaifenesin Syrup', strength: '100 mg/5 ml', form: 'সিরাপ', dosage: '১০ মিলি', frequency: 'দিনে দুবার', duration: '৫ দিন', start: '2024-05-02', end: '2024-05-07', instruction: 'প্রচুর পানি দিয়ে খান।', doctor: DEMO_DOCTOR },
    { id: 'MED-1003', patientId: 'SMP-2024-0042', name: 'Cetirizine', strength: '10 mg', form: 'ট্যাবলেট', dosage: '১টি ট্যাবলেট', frequency: 'রাতে দিনে একবার', duration: '১০ দিন', start: '2024-04-12', end: '2024-04-22', instruction: 'ঘুম ঘুম ভাব হতে পারে। ঘুমানোর আগে খান।', doctor: DEMO_DOCTOR },
    { id: 'MED-1004', patientId: 'SMP-2024-0042', name: 'Cholecalciferol', strength: '20000 IU', form: 'ক্যাপসুল', dosage: '১টি ক্যাপসুল', frequency: 'সপ্তাহে একবার', duration: '৮ সপ্তাহ', start: '2024-03-20', end: '2024-05-15', instruction: 'চর্বিযুক্ত খাবারের পর খান।', doctor: DEMO_DOCTOR },
    { id: 'MED-1005', patientId: 'SMP-2024-0043', name: 'Amlodipine', strength: '5 mg', form: 'ট্যাবলেট', dosage: '১টি ট্যাবলেট', frequency: 'দিনে একবার', duration: 'চলমান', start: '2024-05-05', end: '2024-12-31', instruction: 'প্রতিদিন একই সময়ে খান।', doctor: DEMO_DOCTOR },
    { id: 'MED-1006', patientId: 'SMP-2024-0044', name: 'Sumatriptan', strength: '50 mg', form: 'ট্যাবলেট', dosage: '১টি ট্যাবলেট', frequency: 'প্রয়োজন মতো', duration: 'প্রয়োজন মতো', start: '2024-04-28', end: '2024-06-28', instruction: 'মাইগ্রেন শুরু হলে খান।', doctor: DEMO_DOCTOR },
    { id: 'MED-1007', patientId: 'SMP-2024-0045', name: 'Metformin', strength: '500 mg', form: 'ট্যাবলেট', dosage: '১টি ট্যাবলেট', frequency: 'দিনে দুবার', duration: 'চলমান', start: '2024-05-01', end: '2024-12-31', instruction: 'পেট খারাপ এড়াতে খাবারের সাথে খান।', doctor: DEMO_DOCTOR },
    { id: 'MED-1008', patientId: 'SMP-2024-0045', name: 'Glimepiride', strength: '2 mg', form: 'ট্যাবলেট', dosage: '১টি ট্যাবলেট', frequency: 'সকালে খাবারের আগে দিনে একবার', duration: 'চলমান', start: '2024-05-01', end: '2024-12-31', instruction: 'সকালের নাস্তার ৩০ মিনিট আগে খান।', doctor: DEMO_DOCTOR },
    { id: 'MED-1009', patientId: 'SMP-2024-0046', name: 'Omeprazole', strength: '20 mg', form: 'ক্যাপসুল', dosage: '১টি ক্যাপসুল', frequency: 'দিনে একবার', duration: '১৪ দিন', start: '2024-04-18', end: '2024-05-02', instruction: 'সকালের নাস্তার ৩০ মিনিট আগে খান।', doctor: DEMO_DOCTOR },
    { id: 'MED-1010', patientId: 'SMP-2024-0042', name: 'Paracetamol', strength: '500 mg', form: 'ট্যাবলেট', dosage: '১টি ট্যাবলেট', frequency: 'প্রয়োজনে প্রতি ৬ ঘণ্টায়', duration: '৩ দিন', start: '2024-05-09', end: '2024-05-12', instruction: '১০০°F এর বেশি জ্বর হলেই খান। দিনে সর্বোচ্চ ৪টি।', doctor: DEMO_DOCTOR },
  ];

  const reminders = [
    { id: 'REM-001', patientId: 'SMP-2024-0042', medicineId: 'MED-1001', medicine: 'Amoxicillin', dose: '১টি ক্যাপসুল', slot: 'Morning', time: 'সকাল ৮:০০', status: 'taken', date: '2024-05-09' },
    { id: 'REM-002', patientId: 'SMP-2024-0042', medicineId: 'MED-1001', medicine: 'Amoxicillin', dose: '১টি ক্যাপসুল', slot: 'Afternoon', time: 'দুপুর ২:০০', status: 'pending', date: '2024-05-09' },
    { id: 'REM-003', patientId: 'SMP-2024-0042', medicineId: 'MED-1001', medicine: 'Amoxicillin', dose: '১টি ক্যাপসুল', slot: 'Evening', time: 'রাত ৮:০০', status: 'pending', date: '2024-05-09' },
    { id: 'REM-004', patientId: 'SMP-2024-0042', medicineId: 'MED-1010', medicine: 'Paracetamol', dose: '১টি ট্যাবলেট', slot: 'Morning', time: 'সকাল ৯:০০', status: 'pending', date: '2024-05-09' },
  ];

  const activities = [
    { id: 'ACT-01', actor: 'রুবাইয়া এনি', role: 'Patient', action: 'নতুন একটি প্রেসক্রিপশন আপলোড করেছেন', target: 'PRX-1008', time: '2024-05-09 09:12' },
    { id: 'ACT-02', actor: 'MediCare Pharmacy', role: 'Pharmacy', action: 'QR এর মাধ্যমে রোগীর রেকর্ড দেখেছেন', target: 'SMP-2024-0042', time: '2024-05-09 10:24' },
    { id: 'ACT-03', actor: 'সিস্টেম অ্যাডমিন', role: 'Admin', action: 'ফার্মেসি নিবন্ধন অনুমোদন করেছেন', target: 'PHM-003', time: '2024-05-08 16:40' },
    { id: 'ACT-04', actor: 'নাসির আহমেদ রুবেল', role: 'Patient', action: 'একটি ওষুধ খাওয়া হয়েছে বলে চিহ্নিত করেছেন', target: 'MED-1005', time: '2024-05-09 08:05' },
    { id: 'ACT-05', actor: 'Trust Pharma', role: 'Pharmacy', action: 'অ্যাক্সেস হিস্ট্রি দেখেছেন', target: 'PHM-003', time: '2024-05-08 14:18' },
  ];

  smpSet(SMK.PATIENTS, patients);
  smpSet(SMK.PHARMACIES, pharmacies);
  smpSet(SMK.PRESCRIPTIONS, prescriptions);
  smpSet(SMK.MEDICINES, medicines);
  smpSet(SMK.REMINDERS, reminders);
  smpSet(SMK.ACTIVITIES, activities);
  smpSet(SMK.SCANS, [
    { id: 'SCN-01', patientId: 'SMP-2024-0042', patient: 'রুবাইয়া এনি', pharmacy: 'MediCare Pharmacy', time: '2024-05-09 10:24', result: 'Success' },
    { id: 'SCN-02', patientId: 'SMP-2024-0045', patient: 'ইয়াসিন আরাফাত', pharmacy: 'MediCare Pharmacy', time: '2024-05-08 15:02', result: 'Success' },
  ]);
  localStorage.setItem(SMK.SEEDED, 'yes');
}

/* ---------- Accessors ---------- */
const DB = {
  patients: () => smpGet(SMK.PATIENTS, []),
  pharmacies: () => smpGet(SMK.PHARMACIES, []),
  prescriptions: () => smpGet(SMK.PRESCRIPTIONS, []),
  medicines: () => smpGet(SMK.MEDICINES, []),
  reminders: () => smpGet(SMK.REMINDERS, []),
  activities: () => smpGet(SMK.ACTIVITIES, []),
  scans: () => smpGet(SMK.SCANS, []),

  patientPrescriptions(pid) {
    return this.prescriptions().filter(p => p.patientId === pid);
  },
  patientMedicines(pid) {
    return this.medicines().filter(m => m.patientId === pid);
  },
  patientReminders(pid) {
    return this.reminders().filter(r => r.patientId === pid);
  },
  patient(pid) {
    return this.patients().find(p => p.id === pid);
  },
  medicine(id) {
    return this.medicines().find(m => m.id === id);
  },
  prescription(id) {
    return this.prescriptions().find(p => p.id === id);
  },

  addPrescription(rec) {
    const list = this.prescriptions();
    list.unshift(rec);
    smpSet(SMK.PRESCRIPTIONS, list);
  },
  deletePrescription(id) {
    smpSet(SMK.PRESCRIPTIONS, this.prescriptions().filter(p => p.id !== id));
  },
  saveMedicine(rec) {
    const list = this.medicines();
    const idx = list.findIndex(m => m.id === rec.id);
    if (idx >= 0) list[idx] = rec;
    else list.unshift(rec);
    smpSet(SMK.MEDICINES, list);
  },
  deleteMedicine(id) {
    smpSet(SMK.MEDICINES, this.medicines().filter(m => m.id !== id));
  },
  setReminderStatus(id, status) {
    const list = this.reminders();
    const r = list.find(x => x.id === id);
    if (r) { r.status = status; smpSet(SMK.REMINDERS, list); }
  },
  setPharmacyStatus(id, status) {
    const list = this.pharmacies();
    const p = list.find(x => x.id === id);
    if (p) { p.status = status; smpSet(SMK.PHARMACIES, list); }
  },
  addActivity(actor, role, action, target) {
    const list = this.activities();
    const now = new Date();
    const stamp = now.toISOString().slice(0, 16).replace('T', ' ');
    list.unshift({ id: smpUid('ACT'), actor, role, action, target, time: stamp });
    smpSet(SMK.ACTIVITIES, list);
  },
  addScan(rec) {
    const list = this.scans();
    list.unshift(rec);
    smpSet(SMK.SCANS, list);
  },
  resetAll() {
    seedData(true);
  },
};

/* Initialize on load */
seedData();
