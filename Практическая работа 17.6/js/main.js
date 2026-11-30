import { hideLoader, showLoader } from './components/loader.js';
import { getItems } from './storage.js';

const app = document.querySelector('.app');
const items = getItems();

const routes = {
  warehouse: './pages/warehousePage.js',
  add: './pages/addItemPage.js'
};

const navigate = async (pageName) => {
  const modulePath = routes[pageName];
  if (!modulePath) {
    return;
  }

  showLoader();
  app.innerHTML = '';

  try {
    const pageModule = await import(modulePath);
    const pageElement = pageModule.renderPage(items, navigate);
    app.appendChild(pageElement);
  } finally {
    hideLoader();
  }
};

navigate('warehouse');
