import { expect } from "@playwright/test";

export async function assertReady(status) {
  await expect(status, "PICKUP-02: Заказ P-17 должен быть готов к выдаче").toHaveText("ready");
}
