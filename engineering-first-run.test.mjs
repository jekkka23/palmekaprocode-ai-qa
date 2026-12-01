import assert from "node:assert/strict";
import test from "node:test";
// Стандартные модули Node.js дают тестовый раннер и строгие ассерты.

const requirement = { id: "PICKUP-02", expectedStatus: "ready" };
const approvedPlan = ["readOrder", "assertStatus"];
// Контракт хранит ожидаемый статус. Список шагов описывает разрешенные действия.

function verifyOrder(order, plan) {
  assert.deepEqual(plan, approvedPlan, "Разрешены чтение заказа и проверка статуса");
  // Сравниваем действия и порядок до чтения данных. Неизвестный шаг останавливает работу.

  assert.equal(order.status, requirement.expectedStatus, requirement.id + " " + order.id);
  // Сверяем фактический статус из данных заказа с ожиданием, взятым из требования.

  return { requirementId: requirement.id, orderId: order.id, actualStatus: order.status };
  // Возвращаем доказательство со ссылкой на требование и конкретную запись.
}

test("Проверка статуса заказа по PICKUP-02", () => {
  const order = { id: "P-17", status: process.env.PICKUP_ACTUAL_STATUS ?? "ready" };
  // Переменная окружения позволяет воспроизвести неправильный ответ сервиса.

  const evidence = verifyOrder(order, ["readOrder", "assertStatus"]);
  // Массив играет роль заранее сохраненного предложения модели.

  assert.deepEqual(evidence, { requirementId: "PICKUP-02", orderId: "P-17", actualStatus: "ready" });
  console.log("Доказательство:", JSON.stringify(evidence));
  // После прохождения ассертов фиксируем наблюдение, которое увидит ревьюер.
});

test("План с записью отклоняется", () => {
  const order = { id: "P-17", status: "ready" };
  assert.throws(
    () => verifyOrder(order, ["readOrder", "updateOrder", "assertStatus"]),
    /Разрешены чтение заказа и проверка статуса/,
  );
  // Просьба модели добавить изменение не расширяет набор разрешений.
});

test("План без проверки статуса отклоняется", () => {
  const order = { id: "P-17", status: "ready" };
  assert.throws(
    () => verifyOrder(order, ["readOrder"]),
    /Разрешены чтение заказа и проверка статуса/,
  );
  // Прочитать данные недостаточно. Нужен ассерт, который сравнивает факт с контрактом.
});
