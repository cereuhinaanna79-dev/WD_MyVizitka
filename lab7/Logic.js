// 1. Логическое "И НЕ" (NAND)
function andNot(a, b) {
  return !(a && b);
}

// 2. Проверка значения (строго true)
function isTrue(value) {
  return value === true;
}

// 3. Сравнение двух логических значений
function isSame(a, b) {
  return Boolean(a) === Boolean(b);
}

// 4. Логическое исключающее "ИЛИ" (XOR)
function xor(a, b) {
  return Boolean(a) !== Boolean(b);
}

// 5. Обратное значение
function toggle(value) {
  return !value;
}
