const catImages = ['./img/cat1.jpg', './img/cat2.jpg', './img/cat3.jpg'];
const dogImages = ['./img/dog1.jpg', './img/dog2.jpg', './img/dog3.jpg'];

const gallery = document.querySelector('.gallery');

const getRandomDelay = () => Math.floor(Math.random() * 3000) + 2000;

const createImageRequest = (images) => new Promise((resolve) => {
  setTimeout(() => {
    resolve(images);
  }, getRandomDelay());
});

const loadCats = () => createImageRequest(catImages);
const loadDogs = () => createImageRequest(dogImages);

const renderImages = (images) => {
  const row = document.createElement('div');
  row.classList.add('image-row');
  row.innerHTML = images
    .map((url) => `<img class="gallery-image" src="${url}" alt="Изображение">`)
    .join('');
  gallery.appendChild(row);
};

loadCats().then((images) => {
  renderImages(images);
});

loadDogs().then((images) => {
  renderImages(images);
});
