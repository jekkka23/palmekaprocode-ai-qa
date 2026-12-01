import { PickupPage } from "../pages/pickup_page.js";
import { assertReady, assertReadyOrder } from "./assertions.js";

export async function checkPickupPage(page, baseURL, test) {
  const pickupPage = new PickupPage(page);

  await test.step("Шаг 1. Открыть учебную страницу", async () => {
    await pickupPage.open(baseURL);
    console.log("Шаг 1. Учебная страница открыта");
  });

  await test.step("Шаг 2. Найти заказ и проверить ответ API", async () => {
    const response = await pickupPage.loadOrder(baseURL + "/orders/P-17");
    await assertReadyOrder(response);
    console.log("Шаг 2. По клику получен готовый заказ");
  });

  await test.step("Шаг 3. Проверить статус на экране", async () => {
    await assertReady(pickupPage.status);
    console.log("Шаг 3. На экране готовый заказ");
  });
}
