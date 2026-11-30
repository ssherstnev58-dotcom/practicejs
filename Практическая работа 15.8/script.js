const API_URL = 'https://sb-film.skillbox.cc/films';
const USER_EMAIL = 'ssherstnev58@gmail.com';

const form = document.querySelector('.film-form');
const filterForm = document.querySelector('.filter-form');
const deleteAllButton = document.querySelector('.delete-all-button');
const tableBody = document.querySelector('.film-tbody');

const dict = {
  required: (value) => value.trim().length > 0,
  year: (value) => +value > 0 && +value % 1 === 0
};

const validators = [
  {
    field: 'title',
    checkers: ['required'],
    error: 'Введите название фильма!'
  },
  {
    field: 'genre',
    checkers: ['required'],
    error: 'Введите жанр фильма!'
  },
  {
    field: 'releaseYear',
    checkers: ['required', 'year'],
    error: 'Введите правильный год выпуска!'
  }
];

const validateForm = (formData) => {
  let isValid = true;

  validators.forEach(({ field, checkers, error }) => {
    const value = formData.get(field) || '';
    const errorElement = form.querySelector(`[data-error="${field}"]`);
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

const getFilterQuery = () => {
  const formData = new FormData(filterForm);
  const searchParams = Array.from(formData.entries()).reduce((accumulator, [key, value]) => {
    const trimmedValue = value.trim();
    if (trimmedValue) {
      accumulator.append(key, trimmedValue);
    }
    return accumulator;
  }, new URLSearchParams());

  const queryString = searchParams.toString();
  return queryString ? `?${queryString}` : '';
};

const createFilmRow = ({ id, title, genre, releaseYear, isWatched }) => {
  const row = document.createElement('tr');
  row.dataset.filmId = id;
  row.innerHTML = `
    <td>${title}</td>
    <td>${genre}</td>
    <td>${releaseYear}</td>
    <td>${isWatched ? 'Да' : 'Нет'}</td>
    <td>
      <button type="button" class="delete-button">Удалить</button>
    </td>
  `;
  return row;
};

const renderTable = async () => {
  const query = getFilterQuery();
  const response = await fetch(`${API_URL}${query}`, {
    headers: {
      email: USER_EMAIL
    }
  });
  const films = await response.json();

  tableBody.innerHTML = '';
  films.forEach((film) => {
    tableBody.appendChild(createFilmRow(film));
  });
};

const addFilm = async (film) => {
  await fetch(API_URL, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      email: USER_EMAIL
    },
    body: JSON.stringify(film)
  });

  form.reset();
  await renderTable();
};

const deleteFilm = async (filmId, row) => {
  await fetch(`${API_URL}/${filmId}`, {
    method: 'DELETE',
    headers: {
      email: USER_EMAIL
    }
  });

  row.remove();
};

const deleteAllFilms = async () => {
  await fetch(API_URL, {
    method: 'DELETE',
    headers: {
      email: USER_EMAIL
    }
  });

  tableBody.innerHTML = '';
};

form.addEventListener('submit', async (event) => {
  event.preventDefault();

  const formData = new FormData(form);

  if (!validateForm(formData)) {
    return;
  }

  await addFilm({
    title: formData.get('title').trim(),
    genre: formData.get('genre').trim(),
    releaseYear: formData.get('releaseYear').trim(),
    isWatched: !!formData.get('isWatched')
  });
});

filterForm.addEventListener('submit', (event) => {
  event.preventDefault();
});

filterForm.addEventListener('input', () => {
  renderTable();
});

tableBody.addEventListener('click', (event) => {
  if (!event.target.classList.contains('delete-button')) {
    return;
  }

  const row = event.target.closest('tr');
  if (!row) {
    return;
  }

  deleteFilm(row.dataset.filmId, row);
});

deleteAllButton.addEventListener('click', () => {
  deleteAllFilms();
});

renderTable();
