// 1. Проверка существования свойства
function hasKey(obj, key) {
  return Object.prototype.hasOwnProperty.call(obj, key);
}

// 2. Получение всех ключей объекта через запятую
function getKeys(obj) {
  return Object.keys(obj).join(', ');
}

// 3. Сравнение двух объектов (поверхностное сравнение ключей и значений)
function isEqual(obj1, obj2) {
  const keys1 = Object.keys(obj1);
  const keys2 = Object.keys(obj2);

  if (keys1.length !== keys2.length) return false;

  return keys1.every(
    (key) =>
      Object.prototype.hasOwnProperty.call(obj2, key) &&
      obj1[key] === obj2[key]
  );
}

// 4. Удаление свойства из объекта
function removeKey(obj, key) {
  delete obj[key];
  return obj;
}

// 5. Проверка значения свойства
function isValueEqual(obj, key, value) {
  return (
    Object.prototype.hasOwnProperty.call(obj, key) && obj[key] === value
  );
}
