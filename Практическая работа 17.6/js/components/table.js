import { getItems, removeItem, saveItems } from '../storage.js';

const createItemRow = ({ id, title, shelf, weight, storageTime }) => {
  const row = document.createElement('tr');
  row.dataset.itemId = id;
  row.innerHTML = `
    <td>${title}</td>
    <td>${shelf}</td>
    <td>${weight}</td>
    <td>${storageTime}</td>
    <td class="action-cell">
      <button type="button" class="delete-button">Удалить</button>
    </td>
  `;
  return row;
};

const renderRows = (tableBody, items) => {
  tableBody.innerHTML = '';
  items.forEach((item) => {
    tableBody.appendChild(createItemRow(item));
  });
};

export const createWarehouseTable = () => {
  const table = document.createElement('table');
  table.classList.add('warehouse-table');
  table.innerHTML = `
    <thead>
      <tr>
        <th class="sortable-header" data-sort="title">Название</th>
        <th class="sortable-header" data-sort="shelf">Полка</th>
        <th class="sortable-header" data-sort="weight">Вес</th>
        <th class="sortable-header" data-sort="storageTime">Время хранения</th>
        <th></th>
      </tr>
    </thead>
    <tbody class="warehouse-tbody"></tbody>
  `;

  const tableHead = table.querySelector('thead');
  const tableBody = table.querySelector('.warehouse-tbody');

  renderRows(tableBody, getItems());

  tableHead.addEventListener('click', (event) => {
    const sortField = event.target.dataset.sort;
    if (!sortField) {
      return;
    }

    const items = getItems();
    items.sort((firstItem, secondItem) => {
      const firstValue = firstItem[sortField];
      const secondValue = secondItem[sortField];

      if (!isNaN(firstValue) && !isNaN(secondValue)) {
        return +firstValue - +secondValue;
      }

      return firstValue.localeCompare(secondValue);
    });

    saveItems(items);
    renderRows(tableBody, items);
  });

  tableBody.addEventListener('click', (event) => {
    if (!event.target.classList.contains('delete-button')) {
      return;
    }

    const row = event.target.closest('tr');
    if (!row) {
      return;
    }

    removeItem(+row.dataset.itemId);
    row.remove();
  });

  return table;
};
