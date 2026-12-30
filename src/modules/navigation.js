import { BUSINESS } from '../data/bakeryData.js';

function getStoreStatus(now = new Date()) {
  const jsDay = now.getDay(); // 0=Sun..6=Sat
  const idx = jsDay === 0 ? 6 : jsDay - 1; // 0=Mon..6=Sun
  const today = BUSINESS.hours[idx];
  const currentHour = now.getHours() + now.getMinutes() / 60;

  if (currentHour >= today.open && currentHour < today.close) {
    const closeHour = Math.floor(today.close);
    const displayClose = closeHour > 12 ? `${closeHour - 12}:00 PM` : `${closeHour}:00 AM`;
    return {
      isOpen: true,
      text: `Open Now · Until ${displayClose}`,
    };
  }

  const nextIdx = currentHour < today.open ? idx : (idx + 1) % 7;
  const nextDay = BUSINESS.hours[nextIdx];
  const openH = Math.floor(nextDay.open);
  const openM = Math.round((nextDay.open - openH) * 60)
    .toString()
    .padStart(2, '0');
  const dayPrefix = nextIdx === idx ? 'Today' : nextDay.short;

  return {
    isOpen: false,
    text: `Closed · Opens ${dayPrefix} ${openH}:${openM} AM`,
  };
}

export function initNavigation() {
  // Update live store status pills
  const status = getStoreStatus();
  document.querySelectorAll('[data-open-status]').forEach((el) => {
    el.classList.toggle('status-pill--closed', !status.isOpen);
    const label = el.querySelector('[data-open-status-text]');
    if (label) {
      label.textContent = status.text;
    } else {
      el.textContent = status.text;
    }
  });

  // Mobile menu drawer
  const toggleBtn = document.querySelector('[data-nav-toggle]');
  const drawer = document.querySelector('[data-nav-drawer]');
  const backdrop = document.querySelector('[data-drawer-backdrop]');
  const closeBtns = document.querySelectorAll('[data-nav-close]');

  if (!toggleBtn || !drawer || !backdrop) return;

  const openNav = () => {
    drawer.classList.add('is-open');
    backdrop.classList.add('is-open');
    drawer.setAttribute('aria-hidden', 'false');
    toggleBtn.setAttribute('aria-expanded', 'true');
    document.body.style.overflow = 'hidden';
    const firstLink = drawer.querySelector('a, button');
    firstLink?.focus();
  };

  const closeNav = () => {
    if (!drawer.classList.contains('is-open')) return;
    drawer.classList.remove('is-open');
    drawer.setAttribute('aria-hidden', 'true');
    toggleBtn.setAttribute('aria-expanded', 'false');
    const bagOpen = document.querySelector('[data-bag-drawer]')?.classList.contains('is-open');
    if (!bagOpen) {
      backdrop.classList.remove('is-open');
      document.body.style.overflow = '';
    }
    toggleBtn.focus();
  };

  toggleBtn.addEventListener('click', () => {
    if (drawer.classList.contains('is-open')) closeNav();
    else openNav();
  });

  closeBtns.forEach((btn) => btn.addEventListener('click', closeNav));
  backdrop.addEventListener('click', closeNav);

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') closeNav();
  });
}
