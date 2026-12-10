/* ============================================================
   Demo Authentication + Role Guard
   Frontend-only. Not production security.
   ============================================================ */

const DEMO_USERS = {
  'patient@demo.com': { role: 'patient', name: 'Ayesha Rahman', password: 'password123' },
  'pharmacy@demo.com': { role: 'pharmacy', name: 'MediCare Pharmacy', password: 'password123' },
  'admin@demo.com': { role: 'admin', name: 'System Admin', password: 'password123' },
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
  if (!user) return { ok: false, message: 'No demo account found for this email.' };
  if (password !== user.password) return { ok: false, message: 'Incorrect password. Please try again.' };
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
function renderSessionUser() {
  const s = getSession();
  if (!s) return;
  document.querySelectorAll('[data-user-name]').forEach(el => el.textContent = s.name);
  document.querySelectorAll('[data-user-role]').forEach(el => el.textContent = s.role.charAt(0).toUpperCase() + s.role.slice(1));
  document.querySelectorAll('[data-user-initials]').forEach(el => {
    el.textContent = s.name.split(' ').map(w => w[0]).slice(0, 2).join('').toUpperCase();
  });
}
