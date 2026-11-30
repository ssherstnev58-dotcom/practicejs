export class Delivery {
  constructor(customerName, address, distance) {
    this._customerName = customerName;
    this._address = address;
    this._distance = +distance;
  }

  get customerName() {
    return this._customerName;
  }

  set customerName(value) {
    this._customerName = value;
    if (this.nameElement) {
      this.nameElement.textContent = value;
    }
  }

  get address() {
    return this._address;
  }

  set address(value) {
    this._address = value;
    if (this.addressElement) {
      this.addressElement.textContent = value;
    }
  }

  get distance() {
    return this._distance;
  }

  set distance(value) {
    this._distance = +value;
    if (this.distanceElement) {
      this.distanceElement.textContent = `${this._distance} км`;
    }
  }

  createCard() {
    this.cardElement = document.createElement('div');
    this.cardElement.classList.add('delivery-card');
    this.cardElement.innerHTML = `
      <div class="delivery-field">
        <span class="delivery-label">Имя</span>
        <span class="delivery-value delivery-name">${this._customerName}</span>
      </div>
      <div class="delivery-field">
        <span class="delivery-label">Адрес</span>
        <span class="delivery-value delivery-address">${this._address}</span>
      </div>
      <div class="delivery-field">
        <span class="delivery-label">Расстояние</span>
        <span class="delivery-value delivery-distance">${this._distance} км</span>
      </div>
    `;

    this.nameElement = this.cardElement.querySelector('.delivery-name');
    this.addressElement = this.cardElement.querySelector('.delivery-address');
    this.distanceElement = this.cardElement.querySelector('.delivery-distance');

    return this.cardElement;
  }
}
