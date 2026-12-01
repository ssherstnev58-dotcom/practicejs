import { EditDelivery } from './EditDelivery.js';

const deliveryList = document.querySelector('.delivery-list');
const totalButton = document.querySelector('.total-button');
const totalDistanceElement = document.querySelector('.total-distance');
const modalOverlay = document.querySelector('.modal-overlay');
const modalClose = document.querySelector('.modal-close');
const editForm = document.querySelector('.edit-form');

const deliveryArr = [
  new EditDelivery('Ольга', 'ул. Вымыслов, д. 12', 8, 'delivery'),
  new EditDelivery('Дмитрий', 'ул. Задачная, д. 7', 3, 'delivered'),
  new EditDelivery('Оля', 'ул. Ткачей, д. 43', 11, 'canceled')
];

const dict = {
  required: (value) => value.trim().length > 0,
  positiveNumber: (value) => +value > 0
};

const validators = [
  {
    field: 'customerName',
    checkers: ['required'],
    error: 'Введите имя покупателя!'
  },
  {
    field: 'address',
    checkers: ['required'],
    error: 'Введите адрес доставки!'
  },
  {
    field: 'distance',
    checkers: ['required', 'positiveNumber'],
    error: 'Введите корректное расстояние!'
  }
];

let currentDelivery = null;

const clearErrors = () => {
  editForm.querySelectorAll('.field-error').forEach((errorElement) => {
    errorElement.textContent = '';
    errorElement.classList.add('hidden');
  });
};

const validateForm = (formData) => {
  let isValid = true;

  validators.forEach(({ field, checkers, error }) => {
    const value = formData.get(field) || '';
    const errorElement = editForm.querySelector(`[data-error="${field}"]`);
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

const openEditModal = (delivery) => {
  currentDelivery = delivery;
  clearErrors();

  new FormData(editForm).forEach((value, key) => {
    const input = editForm.querySelector(`[name="${key}"]`);
    if (!input) {
      return;
    }
    input.value = delivery[key];
  });

  modalOverlay.classList.remove('hidden');
};

const closeEditModal = () => {
  currentDelivery = null;
  modalOverlay.classList.add('hidden');
  clearErrors();
};

deliveryArr.forEach((delivery) => {
  deliveryList.appendChild(delivery.createCard(openEditModal));
});

editForm.addEventListener('submit', (event) => {
  event.preventDefault();

  if (!currentDelivery) {
    return;
  }

  const formData = new FormData(editForm);

  if (!validateForm(formData)) {
    return;
  }

  formData.forEach((value, key) => {
    currentDelivery[key] = value.trim();
  });

  closeEditModal();
});

modalClose.addEventListener('click', () => {
  closeEditModal();
});

modalOverlay.addEventListener('click', (event) => {
  if (event.target === modalOverlay) {
    closeEditModal();
  }
});

totalButton.addEventListener('click', () => {
  const totalDistance = EditDelivery.getTotalDistance(deliveryArr);
  totalDistanceElement.textContent = `Общее расстояние: ${totalDistance} км`;
  totalDistanceElement.classList.remove('hidden');
});
