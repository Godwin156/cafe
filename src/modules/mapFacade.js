export function initMapFacade() {
  const facade = document.querySelector('[data-map-facade]');
  const trigger = document.querySelector('[data-load-map]');
  if (!facade || !trigger) return;

  trigger.addEventListener('click', () => {
    facade.style.padding = '0';
    facade.innerHTML = `
      <iframe
        class="map-iframe"
        title="Map showing Hearth & Crumb Café & Bakery in Brookside, Portland"
        loading="lazy"
        referrerpolicy="no-referrer-when-downgrade"
        src="https://www.openstreetmap.org/export/embed.html?bbox=-122.6950%2C45.5150%2C-122.6680%2C45.5300&amp;layer=mapnik&amp;marker=45.5225%2C-122.6815"
      ></iframe>
    `;
  });
}
