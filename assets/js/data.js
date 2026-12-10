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
    { id: 'SMP-2024-0042', name: 'Ayesha Rahman', email: 'patient@demo.com', phone: '+880 1700-000042', dob: '1994-03-12', blood: 'O+', address: 'Dhanmondi, Dhaka', joined: '2024-01-18' },
    { id: 'SMP-2024-0043', name: 'Rafiq Hasan', email: 'rafiq@demo.com', phone: '+880 1700-000043', dob: '1988-07-22', blood: 'B+', address: 'Mirpur, Dhaka', joined: '2024-02-03' },
    { id: 'SMP-2024-0044', name: 'Nusrat Jahan', email: 'nusrat@demo.com', phone: '+880 1700-000044', dob: '1999-11-05', blood: 'A+', address: 'Uttara, Dhaka', joined: '2024-02-20' },
    { id: 'SMP-2024-0045', name: 'Tanvir Ahmed', email: 'tanvir@demo.com', phone: '+880 1700-000045', dob: '1991-05-30', blood: 'AB+', address: 'Gulshan, Dhaka', joined: '2024-03-11' },
    { id: 'SMP-2024-0046', name: 'Farzana Islam', email: 'farzana@demo.com', phone: '+880 1700-000046', dob: '1985-09-17', blood: 'O-', address: 'Banani, Dhaka', joined: '2024-03-28' },
  ];

  const pharmacies = [
    { id: 'PHM-001', name: 'MediCare Pharmacy', owner: 'Green Life Ltd.', email: 'pharmacy@demo.com', phone: '+880 1811-111222', address: 'Road 5, Dhanmondi', status: 'approved', scans: 34, joined: '2024-01-10' },
    { id: 'PHM-002', name: 'HealthPlus Drugstore', owner: 'Wellness BD', email: 'healthplus@demo.com', phone: '+880 1811-333444', address: 'Mirpur 10, Dhaka', status: 'pending', scans: 0, joined: '2024-04-02' },
    { id: 'PHM-003', name: 'Trust Pharma', owner: 'Trust Group', email: 'trust@demo.com', phone: '+880 1811-555666', address: 'Uttara Sector 7', status: 'approved', scans: 21, joined: '2024-02-15' },
  ];

  const prescriptions = [
    { id: 'PRX-1001', patientId: 'SMP-2024-0042', title: 'Acute Bronchitis Treatment', doctor: 'Dr. Mahmud Karim', hospital: 'Dhaka Medical College', date: '2024-05-02', status: 'Active', notes: 'Complete the full course. Avoid cold drinks.', medicines: ['MED-1001', 'MED-1002'] },
    { id: 'PRX-1002', patientId: 'SMP-2024-0042', title: 'Seasonal Allergy', doctor: 'Dr. Sabrina Chowdhury', hospital: 'Square Hospital', date: '2024-04-12', status: 'Completed', notes: 'Take antihistamine at night.', medicines: ['MED-1003'] },
    { id: 'PRX-1003', patientId: 'SMP-2024-0042', title: 'Vitamin D Deficiency', doctor: 'Dr. Imran Hossain', hospital: 'Popular Diagnostic', date: '2024-03-20', status: 'Completed', notes: 'Weekly supplement for 8 weeks.', medicines: ['MED-1004'] },
    { id: 'PRX-1004', patientId: 'SMP-2024-0043', title: 'Hypertension Management', doctor: 'Dr. Rehana Begum', hospital: 'National Heart Foundation', date: '2024-05-05', status: 'Active', notes: 'Low salt diet. Daily BP check.', medicines: ['MED-1005'] },
    { id: 'PRX-1005', patientId: 'SMP-2024-0044', title: 'Migraine Relief', doctor: 'Dr. A K M Rahman', hospital: 'Square Hospital', date: '2024-04-28', status: 'Active', notes: 'Rest in a dark room during episodes.', medicines: ['MED-1006'] },
    { id: 'PRX-1006', patientId: 'SMP-2024-0045', title: 'Type 2 Diabetes Care', doctor: 'Dr. Nazmul Islam', hospital: 'BIRDEM', date: '2024-05-01', status: 'Active', notes: 'Monitor blood sugar twice daily.', medicines: ['MED-1007', 'MED-1008'] },
    { id: 'PRX-1007', patientId: 'SMP-2024-0046', title: 'Gastritis Treatment', doctor: 'Dr. Shirin Akter', hospital: 'United Hospital', date: '2024-04-18', status: 'Completed', notes: 'Take medicine before meals.', medicines: ['MED-1009'] },
    { id: 'PRX-1008', patientId: 'SMP-2024-0042', title: 'Mild Fever & Body Ache', doctor: 'Dr. Mahmud Karim', hospital: 'Dhaka Medical College', date: '2024-05-09', status: 'Active', notes: 'Paracetamol only if fever exceeds 100°F.', medicines: ['MED-1010'] },
  ];

  const medicines = [
    { id: 'MED-1001', patientId: 'SMP-2024-0042', name: 'Amoxicillin', strength: '500 mg', form: 'Capsule', dosage: '1 capsule', frequency: 'Three times daily', duration: '7 days', start: '2024-05-02', end: '2024-05-09', instruction: 'Take after meals with water. Complete the full course.', doctor: 'Dr. Mahmud Karim' },
    { id: 'MED-1002', patientId: 'SMP-2024-0042', name: 'Guaifenesin Syrup', strength: '100 mg/5 ml', form: 'Syrup', dosage: '10 ml', frequency: 'Twice daily', duration: '5 days', start: '2024-05-02', end: '2024-05-07', instruction: 'Take with plenty of water.', doctor: 'Dr. Mahmud Karim' },
    { id: 'MED-1003', patientId: 'SMP-2024-0042', name: 'Cetirizine', strength: '10 mg', form: 'Tablet', dosage: '1 tablet', frequency: 'Once daily at night', duration: '10 days', start: '2024-04-12', end: '2024-04-22', instruction: 'May cause drowsiness. Take before bed.', doctor: 'Dr. Sabrina Chowdhury' },
    { id: 'MED-1004', patientId: 'SMP-2024-0042', name: 'Cholecalciferol', strength: '20000 IU', form: 'Capsule', dosage: '1 capsule', frequency: 'Once weekly', duration: '8 weeks', start: '2024-03-20', end: '2024-05-15', instruction: 'Take after a fatty meal.', doctor: 'Dr. Imran Hossain' },
    { id: 'MED-1005', patientId: 'SMP-2024-0043', name: 'Amlodipine', strength: '5 mg', form: 'Tablet', dosage: '1 tablet', frequency: 'Once daily', duration: 'Ongoing', start: '2024-05-05', end: '2024-12-31', instruction: 'Take at the same time each day.', doctor: 'Dr. Rehana Begum' },
    { id: 'MED-1006', patientId: 'SMP-2024-0044', name: 'Sumatriptan', strength: '50 mg', form: 'Tablet', dosage: '1 tablet', frequency: 'As needed', duration: 'As needed', start: '2024-04-28', end: '2024-06-28', instruction: 'Take at the onset of migraine.', doctor: 'Dr. A K M Rahman' },
    { id: 'MED-1007', patientId: 'SMP-2024-0045', name: 'Metformin', strength: '500 mg', form: 'Tablet', dosage: '1 tablet', frequency: 'Twice daily', duration: 'Ongoing', start: '2024-05-01', end: '2024-12-31', instruction: 'Take with meals to reduce stomach upset.', doctor: 'Dr. Nazmul Islam' },
    { id: 'MED-1008', patientId: 'SMP-2024-0045', name: 'Glimepiride', strength: '2 mg', form: 'Tablet', dosage: '1 tablet', frequency: 'Once daily before breakfast', duration: 'Ongoing', start: '2024-05-01', end: '2024-12-31', instruction: 'Take 30 minutes before breakfast.', doctor: 'Dr. Nazmul Islam' },
    { id: 'MED-1009', patientId: 'SMP-2024-0046', name: 'Omeprazole', strength: '20 mg', form: 'Capsule', dosage: '1 capsule', frequency: 'Once daily', duration: '14 days', start: '2024-04-18', end: '2024-05-02', instruction: 'Take 30 minutes before breakfast.', doctor: 'Dr. Shirin Akter' },
    { id: 'MED-1010', patientId: 'SMP-2024-0042', name: 'Paracetamol', strength: '500 mg', form: 'Tablet', dosage: '1 tablet', frequency: 'Every 6 hours if needed', duration: '3 days', start: '2024-05-09', end: '2024-05-12', instruction: 'Take only if fever exceeds 100°F. Max 4 per day.', doctor: 'Dr. Mahmud Karim' },
  ];

  const reminders = [
    { id: 'REM-001', patientId: 'SMP-2024-0042', medicineId: 'MED-1001', medicine: 'Amoxicillin', dose: '1 capsule', slot: 'Morning', time: '08:00 AM', status: 'pending', date: '2024-05-09' },
    { id: 'REM-002', patientId: 'SMP-2024-0042', medicineId: 'MED-1001', medicine: 'Amoxicillin', dose: '1 capsule', slot: 'Afternoon', time: '02:00 PM', status: 'pending', date: '2024-05-09' },
    { id: 'REM-003', patientId: 'SMP-2024-0042', medicineId: 'MED-1001', medicine: 'Amoxicillin', dose: '1 capsule', slot: 'Evening', time: '08:00 PM', status: 'pending', date: '2024-05-09' },
    { id: 'REM-004', patientId: 'SMP-2024-0042', medicineId: 'MED-1010', medicine: 'Paracetamol', dose: '1 tablet', slot: 'Morning', time: '09:00 AM', status: 'taken', date: '2024-05-09' },
    { id: 'REM-005', patientId: 'SMP-2024-0042', medicineId: 'MED-1004', medicine: 'Cholecalciferol', dose: '1 capsule', slot: 'Evening', time: '09:00 PM', status: 'pending', date: '2024-05-11' },
  ];

  const activities = [
    { id: 'ACT-01', actor: 'Ayesha Rahman', role: 'Patient', action: 'Uploaded a new prescription', target: 'PRX-1008', time: '2024-05-09 09:12' },
    { id: 'ACT-02', actor: 'MediCare Pharmacy', role: 'Pharmacy', action: 'Accessed patient record via QR', target: 'SMP-2024-0042', time: '2024-05-09 10:24' },
    { id: 'ACT-03', actor: 'Admin', role: 'Admin', action: 'Approved pharmacy registration', target: 'PHM-003', time: '2024-05-08 16:40' },
    { id: 'ACT-04', actor: 'Rafiq Hasan', role: 'Patient', action: 'Marked a medicine as taken', target: 'MED-1005', time: '2024-05-09 08:05' },
    { id: 'ACT-05', actor: 'Trust Pharma', role: 'Pharmacy', action: 'Viewed access history', target: 'PHM-003', time: '2024-05-08 14:18' },
  ];

  smpSet(SMK.PATIENTS, patients);
  smpSet(SMK.PHARMACIES, pharmacies);
  smpSet(SMK.PRESCRIPTIONS, prescriptions);
  smpSet(SMK.MEDICINES, medicines);
  smpSet(SMK.REMINDERS, reminders);
  smpSet(SMK.ACTIVITIES, activities);
  smpSet(SMK.SCANS, [
    { id: 'SCN-01', patientId: 'SMP-2024-0042', patient: 'Ayesha Rahman', pharmacy: 'MediCare Pharmacy', time: '2024-05-09 10:24', result: 'Success' },
    { id: 'SCN-02', patientId: 'SMP-2024-0045', patient: 'Tanvir Ahmed', pharmacy: 'MediCare Pharmacy', time: '2024-05-08 15:02', result: 'Success' },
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
