import { assertReady } from "./assertions.js";

export async function checkOrderScreen(pickupPage, pickupURL, test) {
  await test.step("Шаг 1. Открыть пункт выдачи", async () => {
    await pickupPage.open(pickupURL);
    console.log("Шаг 1. Пункт выдачи открыт");
  });

  await test.step("Шаг 2. Запросить заказ", async () => {
    await pickupPage.loadOrder();
    console.log("Шаг 2. Заказ запрошен");
  });

  await test.step("Шаг 3. Проверить статус на экране", async () => {
    await assertReady(pickupPage.status);
    console.log("Шаг 3. На экране готовый заказ");
  });
}
