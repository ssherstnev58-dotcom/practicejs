import { addItem } from '../storage.js';

const dict = {
  required: (value) => value.trim().length > 0,
  positiveNumber: (value) => +value > 0
};

const validators = [
  {
    field: 'title',
    checkers: ['required'],
    error: 'Введите название!'
  },
  {
    field: 'shelf',
    checkers: ['required'],
    error: 'Введите полку!'
  },
  {
    field: 'weight',
    checkers: ['required', 'positiveNumber'],
    error: 'Введите корректный вес!'
  },
  {
    field: 'storageTime',
    checkers: ['required'],
    error: 'Укажите время хранения!'
  }
];

const validateForm = (formElement, formData) => {
  let isValid = true;

  validators.forEach(({ field, checkers, error }) => {
    const value = formData.get(field) || '';
    const errorElement = formElement.querySelector(`[data-error="${field}"]`);
    const isFieldValid = checkers.every((checkerName) => dict[checkerName](value));

    if (isFieldValid) {
      errorElement.textContent = '';
      errorElement.classList.add('hidden');
      return;
    }

    errorElement.textContent = error;
    errorElement.classList.remove('hidden');
    isValid = false;
  });

  return isValid;
};

export const renderPage = (items, navigate) => {
  const container = document.createElement('div');
  container.classList.add('add-page');

  container.innerHTML = `
    <h1 class="page-title page-title-center">Добавить запись</h1>
    <form class="add-form" novalidate>
      <div class="form-field">
        <input type="text" name="title" class="form-input" placeholder="Название" required>
        <p class="field-error hidden" data-error="title"></p>
      </div>
      <div class="form-field">
        <input type="text" name="shelf" class="form-input" placeholder="Полка" required>
        <p class="field-error hidden" data-error="shelf"></p>
      </div>
      <div class="form-field">
        <input type="number" name="weight" class="form-input" placeholder="Вес" min="0" step="any" required>
        <p class="field-error hidden" data-error="weight"></p>
      </div>
      <div class="form-field">
        <input type="date" name="storageTime" class="form-input" required>
        <p class="field-error hidden" data-error="storageTime"></p>
      </div>
      <button type="submit" class="primary-button submit-button">Добавить запись</button>
    </form>
  `;

  const form = container.querySelector('.add-form');

  form.addEventListener('submit', (event) => {
    event.preventDefault();

    const formData = new FormData(form);

    if (!validateForm(form, formData)) {
      return;
    }

    const newItem = Array.from(formData.entries()).reduce((accumulator, [key, value]) => {
      accumulator[key] = value.trim();
      return accumulator;
    }, { id: crypto.randomUUID() });

    addItem(items, newItem);
    navigate('warehouse');
  });

  return container;
};
