import assert from "node:assert/strict";
// Чистую функцию можно тестировать без HTTP, UI и модели.

function pickupStatus(ageHours) {
  if (!Number.isInteger(ageHours) || ageHours < 0) throw new RangeError("Некорректный возраст");
  // Контракт принимает только неотрицательные целые часы.

  return ageHours >= 72 ? "expired" : "ready";
  // Саму границу и значение выше нее относим к просроченным заказам.
}

const cases = [
  { id: "before-storage-limit", input: 71, expected: "ready" },
  { id: "at-storage-limit", input: 72, expected: "expired" },
  { id: "after-storage-limit", input: 73, expected: "expired" },
];
// Ожидания фиксируем по требованию. Они не вычисляются той же формулой, что и результат.

for (const { id, input, expected } of cases) {
  assert.equal(pickupStatus(input), expected, id);
  // Третий аргумент сообщения ассерта показывает, какая проверка нашла расхождение.
}
assert.throws(() => pickupStatus(-1), RangeError);
// Отдельно проверяем недопустимый вход. Здесь ожидаем исключение, а не строку состояния.

console.log("Проверено:", cases.length + 1);
// При успешном прогоне получим три границы и один негативный случай.
