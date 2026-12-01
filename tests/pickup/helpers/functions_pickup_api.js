import { assertReadyOrder } from "./assertions.js";

export async function checkPickupApi(request, baseURL, test) {
  await test.step("Шаг 1. Получить заказ P-17 по API", async () => {
    const response = await request.get(baseURL + "/orders/P-17");
    await assertReadyOrder(response);
    console.log("Шаг 1. API вернул готовый заказ");
  });
}
