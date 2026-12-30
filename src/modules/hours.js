import { BUSINESS } from '../data/bakeryData.js';

export function initHours() {
  const containers = document.querySelectorAll('[data-hours-list]');
  if (!containers.length) return;

  const jsDay = new Date().getDay();
  const todayIdx = jsDay === 0 ? 6 : jsDay - 1;

  const html = BUSINESS.hours
    .map(
      (row, idx) => `
      <div class="hours-row ${idx === todayIdx ? 'is-today' : ''}">
        <span>${row.day}${idx === todayIdx ? ' (Today)' : ''}</span>
        <span>${row.label}</span>
      </div>
    `
    )
    .join('');

  containers.forEach((el) => {
    el.innerHTML = html;
  });
}
