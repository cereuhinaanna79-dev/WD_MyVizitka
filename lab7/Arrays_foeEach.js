// 1. Вывод всех элементов массива в консоль
function logElements(array) {
  array.forEach((item) => {
    console.log(item);
  });
}

// 2. Сумма чисел массива
function sumArray(array) {
  let sum = 0;
  array.forEach((num) => {
    sum += num;
  });
  return sum;
}

// 3. Преобразование строк в верхний регистр (без изменения массива)
function toUpperCase(array) {
  array.forEach((str) => {
    console.log(String(str).toUpperCase());
  });
}

// 4. Подсчёт количества отрицательных чисел
function countNegatives(array) {
  let count = 0;
  array.forEach((num) => {
    if (num < 0) count++;
  });
  return count;
}

// 5. Проверка чётных чисел (вывод только чётных в консоль)
function logEven(array) {
  array.forEach((num) => {
    if (num % 2 === 0) {
      console.log(num);
    }
  });
}
