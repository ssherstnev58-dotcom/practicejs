const STORAGE_KEY = 'warehouseItems';

export const getItems = () => JSON.parse(localStorage.getItem(STORAGE_KEY)) || [];

export const saveItems = (items) => {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(items));
};

export const addItem = (item) => {
  const items = getItems();
  items.push(item);
  saveItems(items);
};

export const removeItem = (itemId) => {
  const items = getItems().filter((item) => item.id !== itemId);
  saveItems(items);
};
