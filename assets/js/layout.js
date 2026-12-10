/* ============================================================
   Shared dashboard layout — injects the sidebar for a role
   ============================================================ */

const SIDEBAR_MENUS = {
  patient: [
    { label: 'Main' },
    { href: 'patient.html', icon: 'layout-dashboard', text: 'Dashboard' },
    { href: 'prescriptions.html', icon: 'file-text', text: 'My Prescriptions' },
    { href: 'upload.html', icon: 'upload', text: 'Upload Prescription' },
    { href: 'medicines.html', icon: 'pill', text: 'My Medicines' },
    { href: 'schedule.html', icon: 'calendar-clock', text: 'Medicine Schedule' },
    { label: 'Account' },
    { href: 'qr-code.html', icon: 'qr-code', text: 'My QR Code' },
    { href: 'profile.html', icon: 'user', text: 'Profile' },
  ],
  pharmacy: [
    { label: 'Main' },
    { href: 'pharmacy.html', icon: 'layout-dashboard', text: 'Dashboard' },
    { href: 'scan.html', icon: 'scan-line', text: 'Scan Patient QR' },
    { href: 'records.html', icon: 'folder-open', text: 'Patient Records' },
    { href: 'access-history.html', icon: 'history', text: 'Access History' },
    { label: 'Account' },
    { href: 'pharmacy-profile.html', icon: 'store', text: 'Pharmacy Profile' },
  ],
  admin: [
    { label: 'Overview' },
    { href: 'admin.html', icon: 'layout-dashboard', text: 'Dashboard' },
    { href: 'admin.html#patients', icon: 'users', text: 'Patients' },
    { href: 'admin.html#pharmacies', icon: 'store', text: 'Pharmacies' },
    { href: 'admin.html#activity', icon: 'history', text: 'Activity Logs' },
  ],
};

function sidebarBrandHref(role) {
  return role === 'patient' ? 'patient.html' : role === 'pharmacy' ? 'pharmacy.html' : 'admin.html';
}

function mountSidebar(role) {
  const mount = document.getElementById('sidebar');
  if (!mount) return;
  const menu = SIDEBAR_MENUS[role] || [];
  const file = location.pathname.split('/').pop() || '';
  const hash = location.hash;

  let items = '';
  menu.forEach(item => {
    if (item.label) {
      items += '<div class="nav-label">' + item.label + '</div>';
      return;
    }
    let active = false;
    const target = item.href.split('#')[0];
    const targetHash = item.href.includes('#') ? item.href.split('#')[1] : '';
    if (target === file && (targetHash ? '#' + targetHash === hash : !hash || targetHash === '')) {
      if (targetHash) active = ('#' + targetHash === hash);
      else active = true;
    }
    // For admin section anchors, only the base dashboard gets active by default
    items += '<a class="side-link' + (active ? ' active' : '') + '" href="' + item.href + '"><i data-lucide="' + item.icon + '"></i> ' + item.text + '</a>';
  });

  mount.innerHTML =
    '<a class="brand" href="' + sidebarBrandHref(role) + '"><span class="logo-mark"><i data-lucide="shield-plus"></i></span> MedPassport</a>' +
    '<nav class="sidebar-nav">' + items + '</nav>' +
    '<div class="sidebar-foot">' +
      '<div class="side-user">' +
        '<span class="avatar" data-user-initials>AR</span>' +
        '<div><div class="who" data-user-name>Ayesha Rahman</div><div class="role" data-user-role>Patient</div></div>' +
      '</div>' +
      '<a class="side-link" href="#" data-logout><i data-lucide="log-out"></i> Logout</a>' +
    '</div>';

  initSidebar();
  initLogout();
  refreshIcons();
}
