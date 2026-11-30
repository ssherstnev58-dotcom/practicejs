const catImages = ['./img/cat1.jpg', './img/cat2.jpg', './img/cat3.jpg'];
const dogImages = ['./img/dog1.jpg', './img/dog2.jpg', './img/dog3.jpg'];

const catsRow = document.querySelector('.cats-row');
const catsProgress = document.querySelector('.cats-progress');
const catsBar = document.querySelector('.cats-bar');
const catsTimer = document.querySelector('.cats-timer');

const dogsRow = document.querySelector('.dogs-row');
const dogsProgress = document.querySelector('.dogs-progress');
const dogsBar = document.querySelector('.dogs-bar');
const dogsTimer = document.querySelector('.dogs-timer');

const getRandomSeconds = () => Math.floor(Math.random() * 4) + 2;

const progress = (time, progressBar, timerElement) => {
  const duration = Math.max(time, 2);
  let elapsedSeconds = 0;

  timerElement.textContent = `${elapsedSeconds} с`;
  progressBar.style.transition = 'none';
  progressBar.style.transform = 'scaleX(0)';

  requestAnimationFrame(() => {
    requestAnimationFrame(() => {
      progressBar.style.transition = `transform ${duration}s linear`;
      progressBar.style.transform = 'scaleX(1)';
    });
  });

  const intervalId = setInterval(() => {
    elapsedSeconds += 1;
    timerElement.textContent = `${elapsedSeconds} с`;

    if (elapsedSeconds >= duration) {
      clearInterval(intervalId);
    }
  }, 1000);
};

const renderImages = (container, images) => {
  container.innerHTML = images
    .map((url) => `<img class="gallery-image" src="${url}" alt="Изображение">`)
    .join('');
};

const createImageRequest = (images, progressWrapper, progressBar, timerElement) => new Promise((resolve) => {
  const delaySeconds = getRandomSeconds();

  progressWrapper.classList.remove('hidden');
  progress(delaySeconds, progressBar, timerElement);

  setTimeout(() => {
    resolve(images);
  }, delaySeconds * 1000);
});

const loadCats = () => createImageRequest(catImages, catsProgress, catsBar, catsTimer);
const loadDogs = () => createImageRequest(dogImages, dogsProgress, dogsBar, dogsTimer);

loadCats()
  .then((images) => {
    renderImages(catsRow, images);
    return loadDogs();
  })
  .then((images) => {
    renderImages(dogsRow, images);
  });
