import './styles/tokens.css';
import './styles/base.css';
import './styles/layout.css';
import './styles/components.css';

import { initNavigation } from './modules/navigation.js';
import { initOrderBag } from './modules/orderBag.js';
import { initMenu } from './modules/menu.js';
import { initForms } from './modules/forms.js';
import { initHours } from './modules/hours.js';
import { initMapFacade } from './modules/mapFacade.js';

document.addEventListener('DOMContentLoaded', () => {
  initNavigation();
  initOrderBag();
  initMenu();
  initForms();
  initHours();
  initMapFacade();
});
