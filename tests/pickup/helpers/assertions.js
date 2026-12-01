import { expect } from "@playwright/test";

export async function assertReady(status) {
  await expect(status, "Заказ должен быть готов к выдаче").toHaveText("ready");
}


export async function assertReadyOrder(response) {
  expect(response.status()).toBe(200);
  expect(await response.json()).toEqual({ id: "P-17", status: "ready" });
}
