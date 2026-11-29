const networkStatus = document.querySelector('.network-status');

let currentUser;

const sanitize = (html) => {
  const element = document.createElement('div');
  element.innerHTML = html;
  return element.textContent;
};

const setUser = (userData) => {
  currentUser = userData;
};

const getUser = () => currentUser;

const handleErrorResponse = (data) => {
  const isNeedAuth = data.errors?.some(
    ({ location, param }) => location === 'headers' && param === 'email'
  );

  if (isNeedAuth) {
    const error = new Error('Некорректный email');
    error.name = 'AuthError';
    throw error;
  }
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

const renderTopBar = ({ name, email }) => {
  const element = document.createElement('div');
  element.classList.add('topbar');

  element.innerHTML = `
    <span class="topbar-logo">Фильмотека</span>
    <div class="topbar-user user">
      <div class="user-name">${sanitize(name)}</div>
      <div class="user-email">${sanitize(email)}</div>
    </div>
  `;

  return element;
};

const renderFilms = (films) => {
  const element = document.createElement('div');
  element.classList.add('films');

  if (films.length === 0) {
    element.textContent = 'Список фильмов пока пуст';
    return element;
  }

  films.forEach(({ title, releaseYear, isWatched }) => {
    const filmCard = document.createElement('div');
    filmCard.classList.add('films-card');
    filmCard.dataset.watched = isWatched;
    filmCard.textContent = `${title} (${releaseYear})`;

    element.append(filmCard);
  });

  return element;
};

const renderGlobalError = (message) => {
  const element = document.createElement('div');

  element.innerHTML = `
    <div class="error">
      <div class="error-title">Упс... Возникла ошибка</div>
      <div class="error-message">${sanitize(message)}</div>
    </div>
  `;

  return element;
};

const renderAuthForm = ({ onSubmit }) => {
  const form = document.createElement('form');
  form.classList.add('authForm');

  form.innerHTML = `
    <label class="authForm-label">
      Ваше имя
      <input type="text" name="name" required placeholder="Василий" />
    </label>
    <label class="authForm-label">
      Эл. почта
      <input type="text" name="email" required placeholder="example@mail.com" />
    </label>
    <button class="authForm-submit" type="submit">Войти</button>
  `;

  form.addEventListener('submit', (event) => {
    event.preventDefault();

    const formData = new FormData(form);
    const formValues = Object.fromEntries(formData);

    onSubmit(formValues);
  });

  return form;
};

const initAuth = () => {
  const app = document.querySelector('.app');
  app.innerHTML = '';

  app.append(renderAuthForm({
    onSubmit: (user) => {
      setUser(user);
      initApp();
    }
  }));
};

const initApp = async () => {
  const app = document.querySelector('.app');
  app.innerHTML = '';

  try {
    const user = getUser();
    if (!user) {
      initAuth();
      return;
    }
    const films = await getFilms();
    app.append(renderTopBar(user));
    app.append(renderFilms(films));
  } catch (error) {
    console.error(error);

    if (error.name === 'AuthError') {
      initAuth();
      return;
    }

    app.append(renderGlobalError(error.message));
  }
};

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
