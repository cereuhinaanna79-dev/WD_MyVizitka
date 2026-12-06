// 1. Квадраты чисел
function squareNumbers(array) {
  return array.map((num) => num ** 2);
}

// 2. Удвоение элементов массива
function doubleElements(array) {
  return array.map((num) => num * 2);
}

// 3. Извлечение первых букв строк
function getFirstLetters(array) {
  return array.map((str) => (str.length > 0 ? str[0] : ''));
}

// 4. Добавление префикса к строкам
function addPrefix(array, prefix) {
  return array.map((str) => `${prefix}${str}`);
}

// 5. Приведение чисел к строкам
function numbersToStrings(array) {
  return array.map((num) => String(num));
}
