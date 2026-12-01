import assert from "node:assert/strict";
// Проверяем обработчик события на сохраненных сообщениях Kafka.

function applyEvent(order, event) {
  if (order.id !== event.orderId || order.version >= event.version) return order;
  // Чужое и уже обработанное сообщение не меняют заказ.

  return { ...order, status: event.status, version: event.version };
  // Для новой версии обновляем статус и номер версии вместе.
}

const before = { id: "P-17", status: "ready", version: 1 };
const issued = { orderId: "P-17", status: "issued", version: 2 };
const stale = { orderId: "P-17", status: "ready", version: 1 };
// Воспроизводим нормальную доставку, повтор и позднее старое сообщение.

const after = [issued, issued, stale].reduce(applyEvent, before);
// Сворачиваем последовательность событий, чтобы сверить итоговое состояние.

assert.deepEqual(after, { id: "P-17", status: "issued", version: 2 });
console.log(JSON.stringify(after));
// Идемпотентность проверяем по состоянию заказа, без зависимости от номера доставки.
