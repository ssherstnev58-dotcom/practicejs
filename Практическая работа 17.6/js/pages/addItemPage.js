import { addItem } from '../storage.js';

const validateForm = (formElement, formData) => Array.from(formData.entries()).every(([key, value]) => {
  const trimmedValue = value.trim();
  if (!trimmedValue) {
    return false;
  }

  const input = formElement.querySelector(`[name="${key}"]`);
  if (input.type === 'number' && +trimmedValue <= 0) {
    return false;
  }

  return true;
});

export const renderPage = (navigate) => {
  const container = document.createElement('div');
  container.classList.add('add-page');

  container.innerHTML = `
    <h1 class="page-title page-title-center">Добавить запись</h1>
    <form class="add-form">
      <input type="text" name="title" class="form-input" placeholder="Название" required>
      <input type="text" name="shelf" class="form-input" placeholder="Полка" required>
      <input type="number" name="weight" class="form-input" placeholder="Вес" min="0" step="any" required>
      <input type="date" name="storageTime" class="form-input" required>
      <p class="error-message hidden">Пожалуйста, заполните все поля корректно.</p>
      <button type="submit" class="primary-button submit-button">Добавить запись</button>
    </form>
  `;

  const form = container.querySelector('.add-form');
  const errorMessage = container.querySelector('.error-message');

  form.addEventListener('submit', (event) => {
    event.preventDefault();

    const formData = new FormData(form);

    if (!validateForm(form, formData)) {
      errorMessage.classList.remove('hidden');
      return;
    }

    errorMessage.classList.add('hidden');

    const newItem = Array.from(formData.entries()).reduce((accumulator, [key, value]) => {
      accumulator[key] = value.trim();
      return accumulator;
    }, { id: Date.now() });

    addItem(newItem);
    navigate('warehouse');
  });

  return container;
};
