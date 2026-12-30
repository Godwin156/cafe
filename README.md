# Hearth & Crumb — Local Café & Bakery Website

A fast, mobile-first, multi-page website built with **Vite**, **semantic HTML5**, **modern CSS3**, and **lightweight modular ES JavaScript**.

## Pages (Multi-Page Routes)

- `/` (`index.html`) — Home: Editorial hero, daily highlights, featured menu, neighborhood story teaser, reviews, gallery, and store hours.
- `/menu.html` — Full interactive menu with category tabs, dietary filters (`Vegan`, `Gluten-Free`, `Nut-Free`), live search, and one-tap pickup bag additions.
- `/catering.html` — Catering packages, custom celebration cakes, FAQ accordion, and validated inquiry form.
- `/about.html` — Bakery story, 3-step *From Starter to Oven* process, regional farm/roaster partners, and zero-waste initiatives.
- `/contact.html` — Live Open/Closed status, weekly hours table highlighting today, click-to-load interactive map facade, direct contact form, and newsletter signup.

## Customizing Your Business Details

Edit `src/data/bakeryData.js` to update:
- Store name, address, phone, email, and weekly opening hours (`BUSINESS`)
- Menu items, prices, descriptions, badges, and dietary tags (`MENU_ITEMS`)
- Catering packages (`CATERING_PACKAGES`) and reviews (`REVIEWS`)

## Commands

```bash
# Start local development server
npm run dev

# Convert images in assets-raw/ into responsive WebP assets in public/images/
npm run optimize-images

# Build minified production bundle into dist/
npm run build

# Preview production build locally
npm run preview
```
