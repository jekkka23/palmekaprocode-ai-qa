import { expect } from "@playwright/test";

export async function assertReady(status) {
  await expect(status, "Заказ должен быть готов к выдаче").toHaveText("ready");
}
