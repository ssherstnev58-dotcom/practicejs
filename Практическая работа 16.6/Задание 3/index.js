const globalError = () => {
  const error = new Error('Глобальная ошибка');
  error.name = 'GlobalError';
  throw error;
};

const localError = () => {
  const error = new Error('Локальная ошибка');
  error.name = 'LocalError';
  throw error;
};

const testErrorScope = (callback) => {
  try {
    try {
      callback();
    } catch (error) {
      if (error.name !== 'LocalError') {
        throw error;
      }
      console.log('Обнаружена локальная ошибка');
      console.error(error);
    }
  } catch (error) {
    console.log('Обнаружена глобальная ошибка');
    console.error(error);
  }
};

testErrorScope(localError);
testErrorScope(globalError);
