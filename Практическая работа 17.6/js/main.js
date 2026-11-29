import { hideLoader, showLoader } from './components/loader.js';

const app = document.querySelector('.app');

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
    const pageElement = pageModule.renderPage(navigate);
    app.appendChild(pageElement);
  } finally {
    hideLoader();
  }
};

navigate('warehouse');
