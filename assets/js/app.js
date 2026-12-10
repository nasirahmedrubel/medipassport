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

document.addEventListener('DOMContentLoaded', () => {
  refreshIcons();
  initSiteNav();
});
