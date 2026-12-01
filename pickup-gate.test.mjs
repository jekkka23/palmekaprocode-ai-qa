import assert from "node:assert/strict";
import test from "node:test";
// Встроенный раннер превращает сломанное ожидание в ненулевой код завершения.

function pickupStatus(ageHours) {
  const limit = process.env.PICKUP_LIMIT === undefined ? 72 : Number(process.env.PICKUP_LIMIT);
  // Через переменную окружения имитируем изменение правила для проверки самого барьера.

  return ageHours >= limit ? "expired" : "ready";
}

test("PICKUP-01: на границе заказ просрочен", () => {
  assert.equal(pickupStatus(72), "expired");
  // При ошибочной настройке 73 эта проверка падает.
});

test("PICKUP-01: до границы заказ доступен", () => {
  assert.equal(pickupStatus(71), "ready");
  // Ловим сдвиг границы в другую сторону независимо от первого теста.
});
