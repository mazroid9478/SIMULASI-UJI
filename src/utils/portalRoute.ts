import { PortalMode } from '../types/cbt';

export function getPortalModeFromLocation(): PortalMode {
  if (typeof window === 'undefined') return 'student';
  const pathname = window.location.pathname.toLowerCase();
  const searchPortal = new URLSearchParams(window.location.search).get('portal');
  const hash = window.location.hash.toLowerCase();

  if (
    pathname === '/cpanel' ||
    pathname.startsWith('/cpanel/') ||
    pathname === '/cpanel.html' ||
    pathname === '/admin' ||
    pathname.startsWith('/admin/') ||
    pathname === '/admin.html' ||
    searchPortal === 'cpanel' ||
    searchPortal === 'admin' ||
    hash === '#cpanel' ||
    hash.startsWith('#/cpanel') ||
    hash === '#admin' ||
    hash.startsWith('#/admin')
  ) {
    return 'admin';
  }
  return 'student';
}

export function getStudentPortalUrl(): string {
  if (typeof window === 'undefined') return '/';
  return `${window.location.origin}/`;
}

export function getAdminPortalUrl(): string {
  if (typeof window === 'undefined') return '/cpanel';
  return `${window.location.origin}/cpanel`;
}

export function navigateToPortal(mode: PortalMode): void {
  if (typeof window === 'undefined') return;
  const targetPath = mode === 'admin' ? '/cpanel' : '/';
  if (window.location.pathname !== targetPath || window.location.search || window.location.hash) {
    window.history.pushState({}, '', targetPath);
    window.dispatchEvent(new PopStateEvent('popstate'));
  }
}
