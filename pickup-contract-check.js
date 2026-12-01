import assert from "node:assert/strict";
// Ассерты останавливают программу при первом расхождении с контрактом.

const base = new URL("http://127.0.0.1:43863");
// Этот адрес принадлежит учебному серверу пункта выдачи.

async function readOrder(id) {
  const url = new URL("/api/orders/" + id, base);
  const response = await fetch(url, { signal: AbortSignal.timeout(3000) });
  // Привязываем запрос к конкретному заказу и ограничиваем ожидание ответа.

  return { http: response.status, body: await response.json() };
  // HTTP-статус и данные заказа проверяются отдельно.
}

const existing = await readOrder("17");
assert.equal(existing.http, 200);
assert.deepEqual(existing.body, { id: "17", status: "ready" });
// Транспортный успех и бизнес-состояние должны подтвердиться одновременно.

const missing = await readOrder("999");
assert.equal(missing.http, 404);
console.log("Заказ № 17: HTTP 200, ready | Заказ № 999: HTTP 404");
// Строка появляется только после прохождения обоих путей.
