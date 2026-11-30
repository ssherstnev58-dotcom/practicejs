import { createWarehouseTable } from '../components/table.js';

export const renderPage = (items, navigate) => {
  const container = document.createElement('div');
  container.classList.add('warehouse-page');

  container.innerHTML = `
    <div class="page-header">
      <h1 class="page-title">Склад</h1>
      <button type="button" class="primary-button add-page-button">Добавить запись</button>
    </div>
  `;

  const addPageButton = container.querySelector('.add-page-button');
  addPageButton.addEventListener('click', () => {
    navigate('add');
  });

  container.appendChild(createWarehouseTable(items));

  return container;
};
