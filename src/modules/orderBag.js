import { BUSINESS, MENU_ITEMS } from '../data/bakeryData.js';

const STORAGE_KEY = 'hearth_crumb_pickup_bag_v1';

function formatMoney(amount) {
  return `$${amount.toFixed(2)}`;
}

function loadBag() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

function saveBag(items) {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(items));
  } catch {
    // Ignore storage quota errors
  }
}

let toastTimer = null;
function showToast(message) {
  let toast = document.querySelector('[data-toast]');
  if (!toast) {
    toast = document.createElement('div');
    toast.className = 'toast';
    toast.setAttribute('role', 'status');
    toast.setAttribute('aria-live', 'polite');
    toast.setAttribute('data-toast', '');
    document.body.appendChild(toast);
  }
  toast.textContent = message;
  toast.classList.add('is-visible');
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => {
    toast.classList.remove('is-visible');
  }, 2400);
}

export function initOrderBag() {
  const drawer = document.querySelector('[data-bag-drawer]');
  const backdrop = document.querySelector('[data-drawer-backdrop]');
  if (!drawer || !backdrop) return;

  const listEl = drawer.querySelector('[data-bag-items]');
  const summaryEl = drawer.querySelector('[data-bag-footer]');
  const mobileBar = document.querySelector('[data-mobile-bag-bar]');
  let bag = loadBag();
  let lastOrderCode = null;

  const openBag = () => {
    const navDrawer = document.querySelector('[data-nav-drawer]');
    if (navDrawer?.classList.contains('is-open')) {
      navDrawer.classList.remove('is-open');
      navDrawer.setAttribute('aria-hidden', 'true');
    }
    drawer.classList.add('is-open');
    backdrop.classList.add('is-open');
    drawer.setAttribute('aria-hidden', 'false');
    document.body.style.overflow = 'hidden';
    drawer.querySelector('[data-bag-close]')?.focus();
  };

  const closeBag = () => {
    if (!drawer.classList.contains('is-open')) return;
    drawer.classList.remove('is-open');
    drawer.setAttribute('aria-hidden', 'true');
    const navOpen = document.querySelector('[data-nav-drawer]')?.classList.contains('is-open');
    if (!navOpen) {
      backdrop.classList.remove('is-open');
      document.body.style.overflow = '';
    }
  };

  const getTotals = () => {
    const count = bag.reduce((sum, entry) => sum + entry.qty, 0);
    const subtotal = bag.reduce((sum, entry) => {
      const item = MENU_ITEMS.find((m) => m.id === entry.id);
      return sum + (item ? item.price * entry.qty : 0);
    }, 0);
    const tax = subtotal * BUSINESS.taxRate;
    const total = subtotal + tax;
    return { count, subtotal, tax, total };
  };

  const render = () => {
    const { count, subtotal, tax, total } = getTotals();

    // Update header badge counts
    document.querySelectorAll('[data-bag-count]').forEach((badge) => {
      badge.textContent = String(count);
    });

    // Update sticky mobile bag bar
    if (mobileBar) {
      mobileBar.classList.toggle('is-visible', count > 0);
      const barText = mobileBar.querySelector('[data-mobile-bag-text]');
      const barTotal = mobileBar.querySelector('[data-mobile-bag-total]');
      if (barText) barText.textContent = `Pickup Bag · ${count} ${count === 1 ? 'item' : 'items'}`;
      if (barTotal) barTotal.textContent = formatMoney(total);
    }

    if (lastOrderCode) {
      listEl.innerHTML = `
        <div class="bag-empty">
          <span class="badge badge--sage">Pickup Order Reserved</span>
          <h3>Order ${lastOrderCode}</h3>
          <p>Thank you! Your order has been sent to our espresso bar &amp; bakery counter. Pay easily when you arrive at <strong>${BUSINESS.address}</strong>.</p>
          <button type="button" class="btn btn--primary" data-new-order>Start Another Order</button>
        </div>
      `;
      summaryEl.innerHTML = '';
      summaryEl.style.display = 'none';
      return;
    }

    if (!bag.length) {
      listEl.innerHTML = `
        <div class="bag-empty">
          <svg width="42" height="42" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" aria-hidden="true">
            <path d="M6 8h12l-1 12H7L6 8Z"/><path d="M9 8V6a3 3 0 0 1 6 0v2"/>
          </svg>
          <h3>Your pickup bag is empty</h3>
          <p>Add warm pastries, sourdough loaves, or espresso drinks to skip the morning line.</p>
          <a href="/menu.html" class="btn btn--primary">Browse Today’s Menu</a>
        </div>
      `;
      summaryEl.innerHTML = '';
      summaryEl.style.display = 'none';
      return;
    }

    summaryEl.style.display = 'block';
    listEl.innerHTML = `<div class="bag-list">${bag
      .map((entry) => {
        const item = MENU_ITEMS.find((m) => m.id === entry.id);
        if (!item) return '';
        return `
          <div class="bag-item">
            <div>
              <div class="bag-item-title">${item.name}</div>
              <div class="bag-item-price">${formatMoney(item.price)} each</div>
            </div>
            <div class="qty-controls">
              <button type="button" class="qty-btn" data-qty-delta="-1" data-item-id="${item.id}" aria-label="Decrease quantity of ${item.name}">−</button>
              <span aria-live="polite">${entry.qty}</span>
              <button type="button" class="qty-btn" data-qty-delta="1" data-item-id="${item.id}" aria-label="Increase quantity of ${item.name}">+</button>
            </div>
          </div>
        `;
      })
      .join('')}</div>`;

    summaryEl.innerHTML = `
      <form data-bag-checkout class="form-grid" novalidate>
        <div class="field">
          <label for="pickup-window">Pickup Window</label>
          <select id="pickup-window" name="pickupWindow" required>
            <option value="ASAP (15–20 mins)">ASAP (15–20 mins)</option>
            <option value="Today · 8:30 AM">Today · 8:30 AM</option>
            <option value="Today · 10:00 AM">Today · 10:00 AM</option>
            <option value="Today · 12:30 PM">Today · 12:30 PM</option>
            <option value="Tomorrow · 8:00 AM">Tomorrow · 8:00 AM</option>
          </select>
        </div>
        <div class="field">
          <label for="pickup-name">Name for Pickup</label>
          <input id="pickup-name" name="pickupName" type="text" placeholder="Your first name" required />
        </div>
        <div>
          <div class="bag-summary-row"><span>Subtotal</span><span>${formatMoney(subtotal)}</span></div>
          <div class="bag-summary-row"><span>Estimated Tax</span><span>${formatMoney(tax)}</span></div>
          <div class="bag-summary-row bag-summary-row--total"><span>Total (Pay at Counter)</span><span>${formatMoney(total)}</span></div>
        </div>
        <button type="submit" class="btn btn--primary btn--full">Reserve for Pickup</button>
      </form>
    `;
  };

  const addItem = (id) => {
    const item = MENU_ITEMS.find((m) => m.id === id);
    if (!item) return;
    lastOrderCode = null;
    const existing = bag.find((entry) => entry.id === id);
    if (existing) existing.qty += 1;
    else bag.push({ id, qty: 1 });
    saveBag(bag);
    render();
    showToast(`Added ${item.name} to pickup bag`);
  };

  const updateQty = (id, delta) => {
    const existing = bag.find((entry) => entry.id === id);
    if (!existing) return;
    existing.qty += delta;
    if (existing.qty <= 0) {
      bag = bag.filter((entry) => entry.id !== id);
    }
    saveBag(bag);
    render();
  };

  // Global event delegation for add buttons & bag openers
  document.addEventListener('click', (e) => {
    const addBtn = e.target.closest('[data-add-item]');
    if (addBtn) {
      addItem(addBtn.getAttribute('data-add-item'));
      return;
    }

    const openBtn = e.target.closest('[data-bag-open]');
    if (openBtn) {
      openBag();
      return;
    }

    const closeBtn = e.target.closest('[data-bag-close]');
    if (closeBtn) {
      closeBag();
      return;
    }

    const qtyBtn = e.target.closest('[data-qty-delta]');
    if (qtyBtn) {
      const id = qtyBtn.getAttribute('data-item-id');
      const delta = Number(qtyBtn.getAttribute('data-qty-delta'));
      updateQty(id, delta);
      return;
    }

    const newOrderBtn = e.target.closest('[data-new-order]');
    if (newOrderBtn) {
      lastOrderCode = null;
      render();
    }
  });

  drawer.addEventListener('submit', (e) => {
    const form = e.target.closest('[data-bag-checkout]');
    if (!form) return;
    e.preventDefault();
    const nameInput = form.querySelector('#pickup-name');
    if (!nameInput.value.trim()) {
      nameInput.focus();
      nameInput.setCustomValidity('Please enter a name for pickup.');
      nameInput.reportValidity();
      return;
    }
    nameInput.setCustomValidity('');
    const randomNum = Math.floor(100 + Math.random() * 899);
    lastOrderCode = `#HC-${randomNum}`;
    bag = [];
    saveBag(bag);
    render();
  });

  backdrop.addEventListener('click', closeBag);
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') closeBag();
  });

  render();
}
