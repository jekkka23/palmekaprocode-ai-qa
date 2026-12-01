import assert from "node:assert/strict";
import { describe, test } from "node:test";
import { verifyOrder } from "./helpers/verify_order.js";

describe("Проверка плана и статуса заказа", () => {
  test("Статус заказа соответствует правилу выдачи", () => {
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
});
