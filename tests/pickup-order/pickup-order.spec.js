import { test } from "./helpers/fixtures.js";
import { checkOrderApi } from "./helpers/functions_pickup_order_api.js";
import { checkOrderScreen } from "./helpers/functions_pickup_order_ui.js";

test.describe("Статус заказа в пункте выдачи", () => {
  test("API возвращает готовый заказ", async ({ request, pickupURL }) => {
    await checkOrderApi(request, pickupURL, test);
  });

  test("Экран показывает готовый заказ", async ({ pickupPage, pickupURL }) => {
    await checkOrderScreen(pickupPage, pickupURL, test);
  });
});
