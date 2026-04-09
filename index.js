// Ссылка на тестовый API
const url = 'https://jsonplaceholder.typicode.com/todos/1';

// Создаем функцию для запроса
const getData = () => {
  return new Promise((resolve, reject) => {
    fetch(url)
      .then((response) => {
        // Проверяем, успешен ли ответ (статус 200-299)
        if (response.ok) {
          return response.json(); // Если да, парсим JSON
        } else {
          reject(`Ошибка сервера: ${response.status}`); // Если нет, идем в rejected
        }
      })
      .then((data) => {
        resolve(data); // Передаем данные в состояние fulfilled
      })
      .catch((error) => {
        reject(`Сетевая ошибка или неверный URL: ${error.message}`); // Ошибка сети
      });
  });
};

// Запускаем и обрабатываем результаты
getData()
  .then((result) => {
    console.log("Статус: Fulfilled (Успех!)");
    console.log("Данные:", result);
  })
  .catch((error) => {
    console.log("Статус: Rejected (Ошибка!)");
    console.log("Причина:", error);
  });