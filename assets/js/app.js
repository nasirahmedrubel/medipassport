/* ============================================================
   Shared UI helpers — icons, toasts, sidebar, modals, formatting
   ============================================================ */

/* Refresh Lucide icons if available */
function refreshIcons() {
  if (window.lucide && typeof window.lucide.createIcons === 'function') {
    window.lucide.createIcons();
  }
}

/* Toast (SweetAlert2 if present, fallback to simple) */
function toast(message, icon) {
  icon = icon || 'success';
  if (window.Swal) {
    const t = Swal.mixin({
      toast: true, position: 'top-end', showConfirmButton: false,
      timer: 2600, timerProgressBar: true,
      didOpen: (el) => { el.addEventListener('mouseenter', Swal.stopTimer); el.addEventListener('mouseleave', Swal.resumeTimer); },
    });
    t.fire({ icon, title: message });
  } else {
    alert(message);
  }
}

function confirmAction(opts) {
  opts = opts || {};
  if (window.Swal) {
    return Swal.fire({
      title: opts.title || 'Are you sure?',
      text: opts.text || '',
      icon: opts.icon || 'warning',
      showCancelButton: true,
      confirmButtonText: opts.confirmText || 'Yes, continue',
      cancelButtonText: 'Cancel',
      confirmButtonColor: opts.danger ? '#d9534f' : '#15958e',
      cancelButtonColor: '#5f7484',
    }).then(r => r.isConfirmed);
  }
  return Promise.resolve(window.confirm(opts.text || opts.title || 'Are you sure?'));
}

/* Formatting */
function fmtDate(iso) {
  if (!iso) return '—';
  const d = new Date(iso);
  if (isNaN(d)) return iso;
  return d.toLocaleDateString('en-GB', { day: '2-digit', month: 'short', year: 'numeric' });
}
function initials(name) {
  return (name || '?').split(' ').map(w => w[0]).slice(0, 2).join('').toUpperCase();
}
function escapeHtml(str) {
  return String(str == null ? '' : str).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
}

/* Dashboard sidebar toggle + active link */
function initSidebar() {
  const sidebar = document.querySelector('.sidebar');
  const backdrop = document.querySelector('.sidebar-backdrop');
  document.querySelectorAll('.menu-toggle').forEach(btn => {
    btn.addEventListener('click', () => {
      sidebar.classList.toggle('open');
      if (backdrop) backdrop.classList.toggle('show');
    });
  });
  if (backdrop) {
    backdrop.addEventListener('click', () => {
      sidebar.classList.remove('open');
      backdrop.classList.remove('show');
    });
  }

  // active link by filename
  const file = location.pathname.split('/').pop() || 'index.html';
  document.querySelectorAll('.side-link').forEach(a => {
    const href = (a.getAttribute('href') || '').split('/').pop();
    if (href === file) a.classList.add('active');
  });

  renderSessionUser();
  refreshIcons();
}

/* Logout buttons */
function initLogout() {
  document.querySelectorAll('[data-logout]').forEach(btn => {
    btn.addEventListener('click', (e) => {
      e.preventDefault();
      logoutUser();
    });
  });
}

/* Generic modal helpers */
function openModal(id) {
  const m = document.getElementById(id);
  if (m) m.classList.remove('hidden');
}
function closeModal(id) {
  const m = document.getElementById(id);
  if (m) m.classList.add('hidden');
}

/* Bottom nav for public site */
function initSiteNav() {
  const toggle = document.querySelector('.nav-toggle');
  const links = document.querySelector('.nav-links');
  if (toggle && links) {
    toggle.addEventListener('click', () => links.classList.toggle('open'));
  }
}

/* ---------- Topbar notifications + user menu ---------- */
const ROLE_LABELS_BN = { patient: 'রোগী', pharmacy: 'ফার্মেসি', admin: 'অ্যাডমিন' };
const ROLE_PROFILE_PAGE = { patient: 'profile.html', pharmacy: 'pharmacy-profile.html' };
const ROLE_HOME_PAGE = { patient: 'patient.html', pharmacy: 'pharmacy.html', admin: 'admin.html' };

function topbarNotifications(role) {
  const items = [];
  if (typeof DB === 'undefined') return items;

  if (role === 'patient') {
    DB.reminders().filter(r => r.status !== 'taken').slice(0, 5).forEach(r => {
      items.push({ icon: 'pill', title: r.medicine + ' — ' + r.dose, text: r.time + ' · এখনো নেওয়া হয়নি', time: 'আজ', href: 'schedule.html' });
    });
  } else if (role === 'pharmacy') {
    DB.scans().slice(0, 5).forEach(s => {
      items.push({ icon: 'scan-line', title: 'QR স্ক্যান সম্পন্ন', text: s.patient + ' · ' + s.patientId, time: s.time, href: 'access-history.html' });
    });
  } else {
    DB.pharmacies().filter(p => p.status === 'pending').forEach(p => {
      items.push({ icon: 'store', title: 'ফার্মেসি অনুমোদন অপেক্ষমাণ', text: p.name + ' · ' + p.id, time: 'অপেক্ষমাণ', href: 'admin.html#pharmacies' });
    });
    DB.activities().slice(0, 3).forEach(a => {
      items.push({ icon: 'activity', title: a.action, text: a.actor + ' · ' + a.target, time: a.time, href: 'admin.html#activity' });
    });
  }
  return items.slice(0, 5);
}

function topbarNotifMarkup(items) {
  const body = items.length
    ? '<div class="pop-list">' + items.map(i =>
        '<a class="pop-item" href="' + i.href + '">' +
          '<span class="pi-icon"><i data-lucide="' + i.icon + '"></i></span>' +
          '<span class="pi-body"><span class="pi-t1">' + escapeHtml(i.title) + '</span><span class="pi-t2">' + escapeHtml(i.text) + '</span><span class="pi-t2">' + escapeHtml(i.time) + '</span></span>' +
        '</a>'
      ).join('') + '</div>'
    : '<div class="pop-empty">এই মুহূর্তে কোনো নোটিফিকেশন নেই।</div>';

  return '<div class="pop-head"><strong>নোটিফিকেশন</strong>' +
    (items.length ? '<button type="button" data-pop-action="read-all">সব পঠিত</button>' : '') +
    '</div>' + body;
}

function topbarUserMarkup(session) {
  const role = session ? session.role : '';
  const name = session ? session.name : 'অতিথি ব্যবহারকারী';
  const profile = ROLE_PROFILE_PAGE[role];
  const home = ROLE_HOME_PAGE[role] || 'patient.html';

  return '<div class="pop-user">' +
      '<span class="avatar"><img src="' + userAvatarSrc(role) + '" alt=""></span>' +
      '<div><div class="who">' + escapeHtml(name) + '</div><div class="role">' + (ROLE_LABELS_BN[role] || 'ডেমো') + '</div></div>' +
    '</div>' +
    '<div class="pop-links">' +
      '<a class="pop-link" href="' + home + '"><i data-lucide="layout-dashboard"></i> ড্যাশবোর্ড</a>' +
      (profile ? '<a class="pop-link" href="' + profile + '"><i data-lucide="user"></i> প্রোফাইল</a>' : '<a class="pop-link" href="' + home + '#activity"><i data-lucide="history"></i> কার্যক্রম লগ</a>') +
      '<button type="button" class="pop-link" data-pop-action="reset"><i data-lucide="rotate-ccw"></i> ডেমো ডেটা রিসেট</button>' +
      '<button type="button" class="pop-link danger" data-pop-action="logout"><i data-lucide="log-out"></i> লগআউট</button>' +
    '</div>';
}

function initTopbarMenus() {
  const topbar = document.querySelector('.topbar');
  if (!topbar) return;

  const bell = Array.from(topbar.querySelectorAll('.icon-btn'))
    .find(b => b.querySelector('[data-lucide="bell"]') && !b.classList.contains('menu-toggle'));
  const avatar = topbar.querySelector('.avatar');
  if (!bell && !avatar) return;

  const session = typeof getSession === 'function' ? getSession() : null;
  const pop = document.createElement('div');
  pop.className = 'topbar-pop';
  pop.hidden = true;
  topbar.appendChild(pop);

  let openKind = null;

  function close() {
    pop.hidden = true;
    openKind = null;
    if (bell) bell.setAttribute('aria-expanded', 'false');
    if (avatar) avatar.setAttribute('aria-expanded', 'false');
  }

  function place() {
    pop.style.top = topbar.offsetHeight - 6 + 'px';
    pop.style.right = '12px';
  }

  function open(kind, anchor) {
    if (openKind === kind && !pop.hidden) { close(); return; }
    openKind = kind;
    pop.innerHTML = kind === 'bell' ? topbarNotifMarkup(topbarNotifications(session ? session.role : '')) : topbarUserMarkup(session);
    pop.hidden = false;
    place();
    anchor.setAttribute('aria-expanded', 'true');
    if (kind === 'bell') { if (avatar) avatar.setAttribute('aria-expanded', 'false'); }
    else if (bell) bell.setAttribute('aria-expanded', 'false');
    refreshIcons();
  }

  if (bell) {
    bell.setAttribute('aria-haspopup', 'true');
    bell.setAttribute('aria-expanded', 'false');
    bell.addEventListener('click', (e) => { e.stopPropagation(); open('bell', bell); });
  }

  if (avatar) {
    avatar.setAttribute('role', 'button');
    avatar.setAttribute('tabindex', '0');
    if (!avatar.getAttribute('aria-label')) avatar.setAttribute('aria-label', 'ব্যবহারকারী মেনু');
    avatar.setAttribute('aria-haspopup', 'true');
    avatar.setAttribute('aria-expanded', 'false');
    avatar.addEventListener('click', (e) => { e.stopPropagation(); open('user', avatar); });
    avatar.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); open('user', avatar); }
    });
  }

  pop.addEventListener('click', (e) => {
    const actionEl = e.target.closest('[data-pop-action]');
    if (!actionEl) return;
    const action = actionEl.getAttribute('data-pop-action');

    if (action === 'read-all') {
      pop.querySelectorAll('.pop-item').forEach(el => el.classList.add('read'));
      if (bell) { const dot = bell.querySelector('.dot-notify'); if (dot) dot.remove(); }
      actionEl.textContent = 'সব পঠিত হয়েছে';
      actionEl.disabled = true;
      return;
    }

    if (action === 'logout') {
      close();
      logoutUser();
      return;
    }

    if (action === 'reset') {
      close();
      confirmAction({ title: 'সব ডেমো ডেটা রিসেট?', text: 'সব ডেমো রেকর্ড মূল অবস্থায় ফিরে যাবে।', confirmText: 'রিসেট', danger: true }).then(ok => {
        if (!ok) return;
        DB.resetAll();
        toast('ডেমো ডেটা রিসেট হয়েছে।', 'success');
        setTimeout(() => location.reload(), 700);
      });
    }
  });

  document.addEventListener('click', (e) => {
    if (pop.hidden) return;
    if (!pop.contains(e.target) && !(bell && bell.contains(e.target)) && !(avatar && avatar.contains(e.target))) close();
  });
  document.addEventListener('keydown', (e) => { if (e.key === 'Escape') close(); });
  window.addEventListener('resize', close);
}

document.addEventListener('DOMContentLoaded', () => {
  refreshIcons();
  initSiteNav();
  initTopbarMenus();
});
