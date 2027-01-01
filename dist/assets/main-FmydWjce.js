(function(){const t=document.createElement("link").relList;if(t&&t.supports&&t.supports("modulepreload"))return;for(const a of document.querySelectorAll('link[rel="modulepreload"]'))s(a);new MutationObserver(a=>{for(const o of a)if(o.type==="childList")for(const d of o.addedNodes)d.tagName==="LINK"&&d.rel==="modulepreload"&&s(d)}).observe(document,{childList:!0,subtree:!0});function n(a){const o={};return a.integrity&&(o.integrity=a.integrity),a.referrerPolicy&&(o.referrerPolicy=a.referrerPolicy),a.crossOrigin==="use-credentials"?o.credentials="include":a.crossOrigin==="anonymous"?o.credentials="omit":o.credentials="same-origin",o}function s(a){if(a.ep)return;a.ep=!0;const o=n(a);fetch(a.href,o)}})();const S={address:"214 Maplewood Ave, Brookside",taxRate:.08,hours:[{day:"Monday",short:"Mon",open:7,close:17,label:"7:00 AM – 5:00 PM"},{day:"Tuesday",short:"Tue",open:7,close:17,label:"7:00 AM – 5:00 PM"},{day:"Wednesday",short:"Wed",open:7,close:17,label:"7:00 AM – 5:00 PM"},{day:"Thursday",short:"Thu",open:7,close:18,label:"7:00 AM – 6:00 PM"},{day:"Friday",short:"Fri",open:7,close:18,label:"7:00 AM – 6:00 PM"},{day:"Saturday",short:"Sat",open:7.5,close:18,label:"7:30 AM – 6:00 PM"},{day:"Sunday",short:"Sun",open:8,close:16,label:"8:00 AM – 4:00 PM"}]},v=[{id:"brown-butter-latte",name:"Brown Butter Honey Latte",category:"coffee",price:5.75,description:"Double-shot single-origin espresso with house-toasted brown butter, wildflower honey, and velvety steamed milk.",image:"espresso-craft",dietary:["GF","NF"],featured:!0,badge:"House Favorite"},{id:"cortado",name:"Classic Gibraltar Cortado",category:"coffee",price:4.5,description:"Equal parts bright Ethiopian espresso and silky micro-foamed milk (oat or organic whole milk).",image:"espresso-craft",dietary:["V","GF","NF"],featured:!1},{id:"cardamom-cold-brew",name:"Spiced Cardamom Cold Brew",category:"seasonal",price:5.5,description:"18-hour cold-steeped Colombian roast infused with freshly cracked green cardamom pods and oat cream float.",image:"breakfast-tartine",dietary:["V","GF","NF"],featured:!1,badge:"Seasonal"},{id:"butter-croissant",name:"Cultured Butter Croissant",category:"pastries",price:4.75,description:"Three-day laminated French-style croissant folded with cultured Normandy-style butter for a shattered golden crust.",image:"hero-spread",dietary:["NF"],featured:!0,badge:"Baked at 5 AM"},{id:"swedish-cardamom-bun",name:"Kardemummabulle (Cardamom Bun)",category:"pastries",price:5.25,description:"Hand-twisted brioche dough swirled with freshly ground cardamom, brown sugar, and pearl sugar glaze.",image:"pastries-spread",dietary:["NF"],featured:!0},{id:"almond-pistachio-danish",name:"Roasted Pistachio & Berry Danish",category:"pastries",price:6.25,description:"Flaky laminated pastry filled with roasted Sicilian pistachio frangipane and tart seasonal blackberry compote.",image:"pastries-spread",dietary:[],featured:!1},{id:"buckwheat-berry-muffin",name:"Blueberry Lemon Buckwheat Muffin",category:"pastries",price:4.95,description:"Naturally gluten-free toasted buckwheat and almond-oat crumb bursting with wild blueberries and Meyer lemon zest.",image:"pastries-spread",dietary:["V","GF"],featured:!1},{id:"country-sourdough",name:"Country Hearth Sourdough Boule",category:"sourdough",price:9.5,description:"Our signature 36-hour naturally leavened loaf made with stone-milled organic red fife, high hydration, and crackling crust.",image:"sourdough-loaves",dietary:["V","NF"],featured:!0,badge:"Daily Bake"},{id:"seeded-rye-loaf",name:"Toasted Sesame & Dark Rye",category:"sourdough",price:10.5,description:"Deeply aromatic whole-grain rye sourdough encrusted with toasted white sesame, flax, and pumpkin seeds.",image:"sourdough-loaves",dietary:["V","NF"],featured:!1},{id:"rosemary-focaccia",name:"Sea Salt & Rosemary Focaccia Slab",category:"sourdough",price:7.5,description:"Dimpled cold-fermented olive oil focaccia topped with fresh garden rosemary and flaky Maldon sea salt.",image:"sourdough-loaves",dietary:["V","NF"],featured:!1},{id:"ricotta-avocado-tartine",name:"Whipped Ricotta & Avocado Tartine",category:"breakfast",price:12.5,description:"Thick toasted country sourdough layered with lemon-herb ricotta, sliced Hass avocado, soft poached egg, and chili oil.",image:"breakfast-tartine",dietary:["NF"],featured:!0},{id:"smoked-mushroom-melt",name:"Roasted Maitake & Gruyère Toastie",category:"breakfast",price:13.25,description:"Thyme-roasted maitake mushrooms, caramelized shallots, and melted cave-aged Gruyère pressed on crusty sourdough.",image:"breakfast-tartine",dietary:["NF"],featured:!1},{id:"fig-mascarpone-galette",name:"Black Mission Fig & Honey Galette",category:"seasonal",price:6.75,description:"Rustic rye-butter crust folded around sweet mascarpone, roasted figs, thyme sprigs, and warm orchard honey.",image:"celebration-cake",dietary:["NF"],featured:!0,badge:"Limited Run"}];function x(e=new Date){const t=e.getDay(),n=t===0?6:t-1,s=S.hours[n],a=e.getHours()+e.getMinutes()/60;if(a>=s.open&&a<s.close){const f=Math.floor(s.close);return{isOpen:!0,text:`Open Now · Until ${f>12?`${f-12}:00 PM`:`${f}:00 AM`}`}}const o=a<s.open?n:(n+1)%7,d=S.hours[o],u=Math.floor(d.open),g=Math.round((d.open-u)*60).toString().padStart(2,"0");return{isOpen:!1,text:`Closed · Opens ${o===n?"Today":d.short} ${u}:${g} AM`}}function C(){const e=x();document.querySelectorAll("[data-open-status]").forEach(u=>{u.classList.toggle("status-pill--closed",!e.isOpen);const g=u.querySelector("[data-open-status-text]");g?g.textContent=e.text:u.textContent=e.text});const t=document.querySelector("[data-nav-toggle]"),n=document.querySelector("[data-nav-drawer]"),s=document.querySelector("[data-drawer-backdrop]"),a=document.querySelectorAll("[data-nav-close]");if(!t||!n||!s)return;const o=()=>{n.classList.add("is-open"),s.classList.add("is-open"),n.setAttribute("aria-hidden","false"),t.setAttribute("aria-expanded","true"),document.body.style.overflow="hidden",n.querySelector("a, button")?.focus()},d=()=>{if(!n.classList.contains("is-open"))return;n.classList.remove("is-open"),n.setAttribute("aria-hidden","true"),t.setAttribute("aria-expanded","false"),document.querySelector("[data-bag-drawer]")?.classList.contains("is-open")||(s.classList.remove("is-open"),document.body.style.overflow=""),t.focus()};t.addEventListener("click",()=>{n.classList.contains("is-open")?d():o()}),a.forEach(u=>u.addEventListener("click",d)),s.addEventListener("click",d),document.addEventListener("keydown",u=>{u.key==="Escape"&&d()})}const T="hearth_crumb_pickup_bag_v1";function k(e){return`$${e.toFixed(2)}`}function $(){try{const e=localStorage.getItem(T);if(!e)return[];const t=JSON.parse(e);return Array.isArray(t)?t:[]}catch{return[]}}function L(e){try{localStorage.setItem(T,JSON.stringify(e))}catch{}}let A=null;function E(e){let t=document.querySelector("[data-toast]");t||(t=document.createElement("div"),t.className="toast",t.setAttribute("role","status"),t.setAttribute("aria-live","polite"),t.setAttribute("data-toast",""),document.body.appendChild(t)),t.textContent=e,t.classList.add("is-visible"),clearTimeout(A),A=setTimeout(()=>{t.classList.remove("is-visible")},2400)}function B(){const e=document.querySelector("[data-bag-drawer]"),t=document.querySelector("[data-drawer-backdrop]");if(!e||!t)return;const n=e.querySelector("[data-bag-items]"),s=e.querySelector("[data-bag-footer]"),a=document.querySelector("[data-mobile-bag-bar]");let o=$(),d=null;const u=()=>{const r=document.querySelector("[data-nav-drawer]");r?.classList.contains("is-open")&&(r.classList.remove("is-open"),r.setAttribute("aria-hidden","true")),e.classList.add("is-open"),t.classList.add("is-open"),e.setAttribute("aria-hidden","false"),document.body.style.overflow="hidden",e.querySelector("[data-bag-close]")?.focus()},g=()=>{if(!e.classList.contains("is-open"))return;e.classList.remove("is-open"),e.setAttribute("aria-hidden","true"),document.querySelector("[data-nav-drawer]")?.classList.contains("is-open")||(t.classList.remove("is-open"),document.body.style.overflow="")},w=()=>{const r=o.reduce((p,y)=>p+y.qty,0),c=o.reduce((p,y)=>{const h=v.find(M=>M.id===y.id);return p+(h?h.price*y.qty:0)},0),l=c*S.taxRate,m=c+l;return{count:r,subtotal:c,tax:l,total:m}},f=()=>{const{count:r,subtotal:c,tax:l,total:m}=w();if(document.querySelectorAll("[data-bag-count]").forEach(p=>{p.textContent=String(r)}),a){a.classList.toggle("is-visible",r>0);const p=a.querySelector("[data-mobile-bag-text]"),y=a.querySelector("[data-mobile-bag-total]");p&&(p.textContent=`Pickup Bag · ${r} ${r===1?"item":"items"}`),y&&(y.textContent=k(m))}if(d){n.innerHTML=`
        <div class="bag-empty">
          <span class="badge badge--sage">Pickup Order Reserved</span>
          <h3>Order ${d}</h3>
          <p>Thank you! Your order has been sent to our espresso bar &amp; bakery counter. Pay easily when you arrive at <strong>${S.address}</strong>.</p>
          <button type="button" class="btn btn--primary" data-new-order>Start Another Order</button>
        </div>
      `,s.innerHTML="",s.style.display="none";return}if(!o.length){n.innerHTML=`
        <div class="bag-empty">
          <svg width="42" height="42" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" aria-hidden="true">
            <path d="M6 8h12l-1 12H7L6 8Z"/><path d="M9 8V6a3 3 0 0 1 6 0v2"/>
          </svg>
          <h3>Your pickup bag is empty</h3>
          <p>Add warm pastries, sourdough loaves, or espresso drinks to skip the morning line.</p>
          <a href="/menu.html" class="btn btn--primary">Browse Today’s Menu</a>
        </div>
      `,s.innerHTML="",s.style.display="none";return}s.style.display="block",n.innerHTML=`<div class="bag-list">${o.map(p=>{const y=v.find(h=>h.id===p.id);return y?`
          <div class="bag-item">
            <div>
              <div class="bag-item-title">${y.name}</div>
              <div class="bag-item-price">${k(y.price)} each</div>
            </div>
            <div class="qty-controls">
              <button type="button" class="qty-btn" data-qty-delta="-1" data-item-id="${y.id}" aria-label="Decrease quantity of ${y.name}">−</button>
              <span aria-live="polite">${p.qty}</span>
              <button type="button" class="qty-btn" data-qty-delta="1" data-item-id="${y.id}" aria-label="Increase quantity of ${y.name}">+</button>
            </div>
          </div>
        `:""}).join("")}</div>`,s.innerHTML=`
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
          <div class="bag-summary-row"><span>Subtotal</span><span>${k(c)}</span></div>
          <div class="bag-summary-row"><span>Estimated Tax</span><span>${k(l)}</span></div>
          <div class="bag-summary-row bag-summary-row--total"><span>Total (Pay at Counter)</span><span>${k(m)}</span></div>
        </div>
        <button type="submit" class="btn btn--primary btn--full">Reserve for Pickup</button>
      </form>
    `},b=r=>{const c=v.find(m=>m.id===r);if(!c)return;d=null;const l=o.find(m=>m.id===r);l?l.qty+=1:o.push({id:r,qty:1}),L(o),f(),E(`Added ${c.name} to pickup bag`)},i=(r,c)=>{const l=o.find(m=>m.id===r);l&&(l.qty+=c,l.qty<=0&&(o=o.filter(m=>m.id!==r)),L(o),f())};document.addEventListener("click",r=>{const c=r.target.closest("[data-add-item]");if(c){b(c.getAttribute("data-add-item"));return}if(r.target.closest("[data-bag-open]")){u();return}if(r.target.closest("[data-bag-close]")){g();return}const p=r.target.closest("[data-qty-delta]");if(p){const h=p.getAttribute("data-item-id"),M=Number(p.getAttribute("data-qty-delta"));i(h,M);return}r.target.closest("[data-new-order]")&&(d=null,f())}),e.addEventListener("submit",r=>{const c=r.target.closest("[data-bag-checkout]");if(!c)return;r.preventDefault();const l=c.querySelector("#pickup-name");if(!l.value.trim()){l.focus(),l.setCustomValidity("Please enter a name for pickup."),l.reportValidity();return}l.setCustomValidity(""),d=`#HC-${Math.floor(100+Math.random()*899)}`,o=[],L(o),f()}),t.addEventListener("click",g),document.addEventListener("keydown",r=>{r.key==="Escape"&&g()}),f()}function q(e){const t=[e.badge?`<span class="badge badge--accent">${e.badge}</span>`:"",...e.dietary.map(n=>`<span class="badge badge--sage">${n}</span>`)].filter(Boolean).join("");return`
    <article class="card">
      <div class="card-media">
        <img
          src="/images/${e.image}-840.webp"
          srcset="/images/${e.image}-480.webp 480w, /images/${e.image}-840.webp 840w"
          sizes="(max-width: 639px) 92vw, (max-width: 1023px) 46vw, 370px"
          alt="${e.name} at Hearth & Crumb"
          width="840"
          height="630"
          loading="lazy"
          decoding="async"
        />
      </div>
      <div class="card-body">
        <div class="card-top">
          <h3 class="card-title">${e.name}</h3>
          <span class="card-price">$${e.price.toFixed(2)}</span>
        </div>
        <p class="card-desc">${e.description}</p>
        ${t?`<div class="card-tags">${t}</div>`:""}
        <div class="card-footer">
          <span class="review-meta">Fresh daily</span>
          <button type="button" class="btn btn--dark btn--sm" data-add-item="${e.id}">
            + Add to Bag
          </button>
        </div>
      </div>
    </article>
  `}function N(){const e=document.querySelector("[data-featured-menu]");if(e){const i=v.filter(r=>r.featured).slice(0,6);e.innerHTML=i.map(q).join("")}const t=document.querySelector("[data-full-menu]");if(!t)return;let s=new URLSearchParams(window.location.search).get("category")||"all",a="all",o="";const d=document.querySelectorAll("[data-category-btn]"),u=document.querySelectorAll("[data-diet-btn]"),g=document.querySelector("[data-menu-search]"),w=document.querySelector("[data-menu-count]"),f=()=>{d.forEach(i=>{const r=i.getAttribute("data-category-btn")===s;i.setAttribute("aria-pressed",String(r))}),u.forEach(i=>{const r=i.getAttribute("data-diet-btn")===a;i.setAttribute("aria-pressed",String(r))})},b=()=>{const i=o.trim().toLowerCase(),r=v.filter(c=>{const l=s==="all"||c.category===s,m=a==="all"||c.dietary.includes(a),p=!i||c.name.toLowerCase().includes(i)||c.description.toLowerCase().includes(i);return l&&m&&p});if(w&&(w.textContent=`Showing ${r.length} of ${v.length} items`),!r.length){t.innerHTML=`
        <div class="form-card" style="grid-column: 1 / -1; text-align: center;">
          <h3>No matching items found</h3>
          <p class="section-lead" style="margin-top: 0.5rem;">Try clearing your search or switching dietary filters to view more daily bakes.</p>
          <button type="button" class="btn btn--outline" style="margin-top: 1.15rem;" data-reset-filters>Reset Filters</button>
        </div>
      `;return}t.innerHTML=r.map(q).join("")};d.forEach(i=>{i.addEventListener("click",()=>{s=i.getAttribute("data-category-btn")||"all",f(),b()})}),u.forEach(i=>{i.addEventListener("click",()=>{a=i.getAttribute("data-diet-btn")||"all",f(),b()})}),g?.addEventListener("input",i=>{o=i.target.value,b()}),t.addEventListener("click",i=>{i.target.closest("[data-reset-filters]")&&(s="all",a="all",o="",g&&(g.value=""),f(),b())}),f(),b()}function P(){const e=document.querySelector("#catering-package");if(e){const n=new URLSearchParams(window.location.search).get("package");n&&(e.value=n),document.querySelectorAll("[data-select-package]").forEach(s=>{s.addEventListener("click",()=>{const a=s.getAttribute("data-select-package");a&&(e.value=a)})})}document.querySelectorAll("[data-async-form]").forEach(t=>{t.addEventListener("submit",n=>{n.preventDefault();const s=t.querySelector("[data-form-status]");if(!t.checkValidity()){t.reportValidity(),s&&(s.className="form-status is-error",s.textContent="Please fill in all required fields before submitting.");return}const a=t.getAttribute("data-success-message")||"Thank you! We received your message and will reply within one business day.";s&&(s.className="form-status is-success",s.textContent=a),t.reset()})})}function F(){const e=document.querySelectorAll("[data-hours-list]");if(!e.length)return;const t=new Date().getDay(),n=t===0?6:t-1,s=S.hours.map((a,o)=>`
      <div class="hours-row ${o===n?"is-today":""}">
        <span>${a.day}${o===n?" (Today)":""}</span>
        <span>${a.label}</span>
      </div>
    `).join("");e.forEach(a=>{a.innerHTML=s})}function H(){const e=document.querySelector("[data-map-facade]"),t=document.querySelector("[data-load-map]");!e||!t||t.addEventListener("click",()=>{e.style.padding="0",e.innerHTML=`
      <iframe
        class="map-iframe"
        title="Map showing Hearth & Crumb Café & Bakery in Brookside, Portland"
        loading="lazy"
        referrerpolicy="no-referrer-when-downgrade"
        src="https://www.openstreetmap.org/export/embed.html?bbox=-122.6950%2C45.5150%2C-122.6680%2C45.5300&amp;layer=mapnik&amp;marker=45.5225%2C-122.6815"
      ></iframe>
    `})}document.addEventListener("DOMContentLoaded",()=>{C(),B(),N(),P(),F(),H()});
