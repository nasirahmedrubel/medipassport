/* ============================================================
   Demo Authentication + Role Guard
   Frontend-only. Not production security.
   ============================================================ */

const DEMO_USERS = {
  'patient@demo.com': { role: 'patient', name: 'রুবাইয়া এনি', password: 'password123' },
  'pharmacy@demo.com': { role: 'pharmacy', name: 'MediCare Pharmacy', password: 'password123' },
  'admin@demo.com': { role: 'admin', name: 'সিস্টেম অ্যাডমিন', password: 'password123' },
};

const ROLE_HOME = {
  patient: 'patient.html',
  pharmacy: 'pharmacy.html',
  admin: 'admin.html',
};

function getSession() {
  try { return JSON.parse(localStorage.getItem(SMK.SESSION)); } catch (e) { return null; }
}
function setSession(user) {
  localStorage.setItem(SMK.SESSION, JSON.stringify(user));
}
function clearSession() {
  localStorage.removeItem(SMK.SESSION);
}

function loginUser(email, password) {
  const key = (email || '').trim().toLowerCase();
  const user = DEMO_USERS[key];
  if (!user) return { ok: false, message: 'এই ইমেইলে কোনো ডেমো অ্যাকাউন্ট পাওয়া যায়নি।' };
  if (password !== user.password) return { ok: false, message: 'পাসওয়ার্ড ভুল। আবার চেষ্টা করুন।' };
  const session = { email: key, role: user.role, name: user.name, loginAt: Date.now() };
  setSession(session);
  return { ok: true, session };
}

function requireRole(role) {
  const s = getSession();
  if (!s) {
    location.href = '../login.html?redirect=1';
    return null;
  }
  if (role && s.role !== role) {
    location.href = ROLE_HOME[s.role] || '../login.html';
    return null;
  }
  return s;
}

function logoutUser() {
  clearSession();
  location.href = '../index.html';
}

/* Populate a sidebar user block if present */
const ROLE_AVATARS = {
  patient: '../assets/img/avatar-patient.svg',
  pharmacy: '../assets/img/avatar-pharmacy.svg',
  admin: '../assets/img/avatar-admin.svg',
};
function userAvatarSrc(role) {
  return ROLE_AVATARS[role] || ROLE_AVATARS.patient;
}

function renderSessionUser() {
  const s = getSession();
  if (!s) return;
  document.querySelectorAll('[data-user-name]').forEach(el => el.textContent = s.name);
  document.querySelectorAll('[data-user-role]').forEach(el => {
    const map = { patient: 'রোগী', pharmacy: 'ফার্মেসি', admin: 'অ্যাডমিন' };
    el.textContent = map[s.role] || s.role;
  });
  document.querySelectorAll('[data-user-initials]').forEach(el => {
    el.innerHTML = '<img src="' + userAvatarSrc(s.role) + '" alt="">';
  });
}
