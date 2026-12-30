import { MENU_ITEMS } from '../data/bakeryData.js';

function renderItemCard(item) {
  const tagsHtml = [
    item.badge ? `<span class="badge badge--accent">${item.badge}</span>` : '',
    ...item.dietary.map((d) => `<span class="badge badge--sage">${d}</span>`),
  ]
    .filter(Boolean)
    .join('');

  return `
    <article class="card">
      <div class="card-media">
        <img
          src="/images/${item.image}-840.webp"
          srcset="/images/${item.image}-480.webp 480w, /images/${item.image}-840.webp 840w"
          sizes="(max-width: 639px) 92vw, (max-width: 1023px) 46vw, 370px"
          alt="${item.name} at Hearth & Crumb"
          width="840"
          height="630"
          loading="lazy"
          decoding="async"
        />
      </div>
      <div class="card-body">
        <div class="card-top">
          <h3 class="card-title">${item.name}</h3>
          <span class="card-price">$${item.price.toFixed(2)}</span>
        </div>
        <p class="card-desc">${item.description}</p>
        ${tagsHtml ? `<div class="card-tags">${tagsHtml}</div>` : ''}
        <div class="card-footer">
          <span class="review-meta">Fresh daily</span>
          <button type="button" class="btn btn--dark btn--sm" data-add-item="${item.id}">
            + Add to Bag
          </button>
        </div>
      </div>
    </article>
  `;
}

export function initMenu() {
  // Featured grid on Home page
  const featuredContainer = document.querySelector('[data-featured-menu]');
  if (featuredContainer) {
    const featured = MENU_ITEMS.filter((item) => item.featured).slice(0, 6);
    featuredContainer.innerHTML = featured.map(renderItemCard).join('');
  }

  // Full filterable menu on Menu page
  const fullContainer = document.querySelector('[data-full-menu]');
  if (!fullContainer) return;

  const params = new URLSearchParams(window.location.search);
  let activeCategory = params.get('category') || 'all';
  let activeDietary = 'all';
  let searchQuery = '';

  const categoryBtns = document.querySelectorAll('[data-category-btn]');
  const dietBtns = document.querySelectorAll('[data-diet-btn]');
  const searchInput = document.querySelector('[data-menu-search]');
  const resultCount = document.querySelector('[data-menu-count]');

  const syncButtons = () => {
    categoryBtns.forEach((btn) => {
      const active = btn.getAttribute('data-category-btn') === activeCategory;
      btn.setAttribute('aria-pressed', String(active));
    });
    dietBtns.forEach((btn) => {
      const active = btn.getAttribute('data-diet-btn') === activeDietary;
      btn.setAttribute('aria-pressed', String(active));
    });
  };

  const renderFull = () => {
    const q = searchQuery.trim().toLowerCase();
    const filtered = MENU_ITEMS.filter((item) => {
      const catMatch = activeCategory === 'all' || item.category === activeCategory;
      const dietMatch = activeDietary === 'all' || item.dietary.includes(activeDietary);
      const textMatch =
        !q ||
        item.name.toLowerCase().includes(q) ||
        item.description.toLowerCase().includes(q);
      return catMatch && dietMatch && textMatch;
    });

    if (resultCount) {
      resultCount.textContent = `Showing ${filtered.length} of ${MENU_ITEMS.length} items`;
    }

    if (!filtered.length) {
      fullContainer.innerHTML = `
        <div class="form-card" style="grid-column: 1 / -1; text-align: center;">
          <h3>No matching items found</h3>
          <p class="section-lead" style="margin-top: 0.5rem;">Try clearing your search or switching dietary filters to view more daily bakes.</p>
          <button type="button" class="btn btn--outline" style="margin-top: 1.15rem;" data-reset-filters>Reset Filters</button>
        </div>
      `;
      return;
    }

    fullContainer.innerHTML = filtered.map(renderItemCard).join('');
  };

  categoryBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      activeCategory = btn.getAttribute('data-category-btn') || 'all';
      syncButtons();
      renderFull();
    });
  });

  dietBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      activeDietary = btn.getAttribute('data-diet-btn') || 'all';
      syncButtons();
      renderFull();
    });
  });

  searchInput?.addEventListener('input', (e) => {
    searchQuery = e.target.value;
    renderFull();
  });

  fullContainer.addEventListener('click', (e) => {
    if (e.target.closest('[data-reset-filters]')) {
      activeCategory = 'all';
      activeDietary = 'all';
      searchQuery = '';
      if (searchInput) searchInput.value = '';
      syncButtons();
      renderFull();
    }
  });

  syncButtons();
  renderFull();
}
