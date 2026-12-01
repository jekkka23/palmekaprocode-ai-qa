import assert from "node:assert/strict";
import { describe, test } from "node:test";
import { pickupStatus } from "./helpers/pickup_status.js";

describe("Срок хранения заказа", () => {
  test("PICKUP-01: на границе заказ просрочен", () => {
    assert.equal(pickupStatus(72), "expired");
    // При ошибочной настройке 73 эта проверка падает.
  });

  test("PICKUP-01: до границы заказ доступен", () => {
    assert.equal(pickupStatus(71), "ready");
    // Ловим сдвиг границы в другую сторону независимо от первого теста.
  });
});
