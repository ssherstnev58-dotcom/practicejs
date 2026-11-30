const STORAGE_KEY = 'warehouseItems';

export const getItems = () => JSON.parse(localStorage.getItem(STORAGE_KEY)) || [];

export const saveItems = (items) => {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(items));
};

export const addItem = (items, item) => {
  items.push(item);
  saveItems(items);
};

export const removeItem = (items, itemId) => {
  const itemIndex = items.findIndex((item) => item.id === itemId);
  if (itemIndex === -1) {
    return;
  }

  items.splice(itemIndex, 1);
  saveItems(items);
};
