/* ============================================================
   Shared dashboard layout — injects the sidebar for a role
   ============================================================ */

const SIDEBAR_MENUS = {
  patient: [
    { label: 'প্রধান' },
    { href: 'patient.html', icon: 'layout-dashboard', text: 'ড্যাশবোর্ড' },
    { href: 'prescriptions.html', icon: 'file-text', text: 'আমার প্রেসক্রিপশন' },
    { href: 'upload.html', icon: 'upload', text: 'প্রেসক্রিপশন আপলোড' },
    { href: 'medicines.html', icon: 'pill', text: 'আমার ওষুধ' },
    { href: 'schedule.html', icon: 'calendar-clock', text: 'ওষুধের সময়সূচি' },
    { label: 'অ্যাকাউন্ট' },
    { href: 'qr-code.html', icon: 'qr-code', text: 'আমার QR কোড' },
    { href: 'profile.html', icon: 'user', text: 'প্রোফাইল' },
  ],
  pharmacy: [
    { label: 'প্রধান' },
    { href: 'pharmacy.html', icon: 'layout-dashboard', text: 'ড্যাশবোর্ড' },
    { href: 'scan.html', icon: 'scan-line', text: 'রোগীর QR স্ক্যান' },
    { href: 'records.html', icon: 'folder-open', text: 'রোগীর রেকর্ড' },
    { href: 'access-history.html', icon: 'history', text: 'অ্যাক্সেস হিস্ট্রি' },
    { label: 'অ্যাকাউন্ট' },
    { href: 'pharmacy-profile.html', icon: 'store', text: 'ফার্মেসি প্রোফাইল' },
  ],
  admin: [
    { label: 'সারসংক্ষেপ' },
    { href: 'admin.html', icon: 'layout-dashboard', text: 'ড্যাশবোর্ড' },
    { href: 'admin.html#patients', icon: 'users', text: 'রোগী' },
    { href: 'admin.html#pharmacies', icon: 'store', text: 'ফার্মেসি' },
    { href: 'admin.html#activity', icon: 'history', text: 'কার্যক্রম লগ' },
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
