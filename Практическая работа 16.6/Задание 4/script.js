const topbar = document.querySelector('.topbar');
const userName = document.querySelector('.user-name');
const userEmail = document.querySelector('.user-email');
const authForm = document.querySelector('.authForm');
const filmsContainer = document.querySelector('.films');
const globalError = document.querySelector('.error');
const globalErrorMessage = document.querySelector('.error-message');
const networkStatus = document.querySelector('.network-status');

let currentUser;

const setUser = (userData) => {
  currentUser = userData;
};

const getUser = () => currentUser;

const handleErrorResponse = (data) => {
  const isNeedAuth = data.errors?.some(
    ({ location, param }) => location === 'headers' && param === 'email'
  );

  if (!isNeedAuth) {
    return;
  }

  const error = new Error('Некорректный email');
  error.name = 'AuthError';
  throw error;
};

const handleError = (error) => {
  if (error.name === 'AuthError') {
    throw error;
  }
  console.error(error);
};

const getFilms = async () => {
  try {
    const user = getUser();
    const response = await fetch('https://sb-film.skillbox.cc/films', {
      headers: {
        email: user?.email
      }
    });

    const data = await response.json();

    if (!response.ok) {
      handleErrorResponse(data);
    }

    return data;
  } catch (error) {
    handleError(error);
    return [];
  }
};

const showTopBar = ({ name, email }) => {
  userName.textContent = name;
  userEmail.textContent = email;
  topbar.classList.remove('hidden');
};

const showFilms = (films) => {
  filmsContainer.innerHTML = '';
  filmsContainer.classList.remove('hidden');

  if (films.length === 0) {
    filmsContainer.textContent = 'Список фильмов пока пуст';
    return;
  }

  films.forEach(({ title, releaseYear, isWatched }) => {
    const filmCard = document.createElement('div');
    filmCard.classList.add('films-card');
    filmCard.dataset.watched = isWatched;
    filmCard.textContent = `${title} (${releaseYear})`;

    filmsContainer.append(filmCard);
  });
};

const showGlobalError = (message) => {
  globalErrorMessage.textContent = message;
  globalError.classList.remove('hidden');
};

const hideAllSections = () => {
  topbar.classList.add('hidden');
  authForm.classList.add('hidden');
  filmsContainer.classList.add('hidden');
  globalError.classList.add('hidden');
};

const showAuth = () => {
  hideAllSections();
  authForm.classList.remove('hidden');
};

const initApp = async () => {
  hideAllSections();

  try {
    const user = getUser();
    if (!user) {
      showAuth();
      return;
    }

    const films = await getFilms();
    showTopBar(user);
    showFilms(films);
  } catch (error) {
    console.error(error);

    if (error.name === 'AuthError') {
      showAuth();
      return;
    }

    showGlobalError(error.message);
  }
};

authForm.addEventListener('submit', (event) => {
  event.preventDefault();

  const formData = new FormData(authForm);
  const formValues = Object.fromEntries(formData);

  setUser(formValues);
  initApp();
});

const hideNetworkStatus = () => {
  networkStatus.classList.add('hidden');
  networkStatus.classList.remove('network-status-slow', 'network-status-error');
  networkStatus.textContent = '';
};

const showNetworkStatus = (message, statusClass) => {
  networkStatus.classList.remove('hidden', 'network-status-slow', 'network-status-error');
  networkStatus.classList.add(statusClass);
  networkStatus.textContent = message;
};

const checkNetwork = async () => {
  const startTime = Date.now();

  try {
    const response = await fetch('https://sb-film.skillbox.cc/ping', {
      method: 'POST'
    });

    if (!response.ok) {
      throw new Error('Неполадки с сетью');
    }

    const requestDuration = Date.now() - startTime;

    if (requestDuration > 500) {
      showNetworkStatus('Медленное соединение', 'network-status-slow');
      return;
    }

    hideNetworkStatus();
  } catch (error) {
    showNetworkStatus('Неполадки с сетью', 'network-status-error');
  }
};

initApp();
checkNetwork();
setInterval(() => {
  checkNetwork();
}, 5000);
