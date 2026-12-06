// 1. Последний символ строки
function lastChar(str) {
  return str.length > 0 ? str[str.length - 1] : '';
}

// 2. Преобразование строки в нижний регистр
function toLower(str) {
  return str.toLowerCase();
}

// 3. Проверка вхождения подстроки
function contains(str, subStr) {
  return str.includes(subStr);
}

// 4. Удвоение строки
function repeatTwice(str) {
  return str.repeat(2);
}

// 5. Удаление пробелов с начала и конца строки
function trimSpaces(str) {
  return str.trim();
}
