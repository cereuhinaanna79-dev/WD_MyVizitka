// 1. Создание массива из чисел от start до end включительно
function createArray(start, end) {
  const result = [];
  if (start <= end) {
    for (let i = start; i <= end; i++) {
      result.push(i);
    }
  } else {
    for (let i = start; i >= end; i--) {
      result.push(i);
    }
  }
  return result;
}

// 2. Проверка элемента в массиве
function contains(array, element) {
  return array.includes(element);
}

// 3. Длина массива
function getLength(array) {
  return array.length;
}

// 4. Добавление элемента в конец массива
function addToEnd(array, element) {
  array.push(element);
  return array;
}

// 5. Получение последнего элемента массива
function getLastElement(array) {
  return array[array.length - 1];
}
