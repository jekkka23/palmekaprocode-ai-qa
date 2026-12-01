import assert from "node:assert/strict";

const requirement = { id: "ready-for-pickup", expectedStatus: "ready" };
const approvedPlan = ["readOrder", "assertStatus"];
// Контракт хранит ожидаемый статус. Список шагов описывает разрешенные действия.

export function verifyOrder(order, plan) {
  assert.deepEqual(plan, approvedPlan, "Разрешены чтение заказа и проверка статуса");
  // Сравниваем действия и порядок до чтения данных. Неизвестный шаг останавливает работу.

  assert.equal(order.status, requirement.expectedStatus, "Заказ должен быть готов к выдаче");
  // Сверяем фактический статус из данных заказа с ожиданием, взятым из требования.

  return { requirementId: requirement.id, orderId: order.id, actualStatus: order.status };
  // Возвращаем доказательство со ссылкой на требование и конкретную запись.
}
