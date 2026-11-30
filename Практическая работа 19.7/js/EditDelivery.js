import { Delivery } from './Delivery.js';

export class EditDelivery extends Delivery {
  constructor(customerName, address, distance, status = 'delivery') {
    super(customerName, address, distance);
    this._status = status;
  }

  get status() {
    return this._status;
  }

  set status(value) {
    this._status = value;
    this.updateStatusClass();
  }

  updateStatusClass() {
    if (!this.cardElement) {
      return;
    }

    this.cardElement.classList.remove(
      'delivery-card-delivery',
      'delivery-card-delivered',
      'delivery-card-canceled'
    );
    this.cardElement.classList.add(`delivery-card-${this._status}`);
  }

  createCard(onEdit) {
    const card = super.createCard();
    this.updateStatusClass();

    card.insertAdjacentHTML('beforeend', '<button type="button" class="edit-button">Изменить</button>');
    const editButton = card.querySelector('.edit-button');

    editButton.addEventListener('click', () => {
      onEdit(this);
    });

    return card;
  }

  static getTotalDistance(deliveryList) {
    return deliveryList.reduce((total, delivery) => {
      if (delivery.status === 'canceled') {
        return total;
      }
      return total + delivery.distance;
    }, 0);
  }
}
