const progressBar = document.querySelector('.progress-bar');
const timerElement = document.querySelector('.progress-timer');

const progress = (time) => {
  const duration = Math.max(time, 2);
  let elapsedSeconds = 0;

  timerElement.textContent = `${elapsedSeconds} с`;
  progressBar.style.animation = `fillProgress ${duration}s linear forwards`;

  const intervalId = setInterval(() => {
    elapsedSeconds += 1;
    timerElement.textContent = `${elapsedSeconds} с`;

    if (elapsedSeconds >= duration) {
      clearInterval(intervalId);
    }
  }, 1000);
};

progress(5);
