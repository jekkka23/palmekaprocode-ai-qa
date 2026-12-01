import { test } from "@playwright/test";
import { checkPickupApi } from "./helpers/functions_pickup_api.js";
import { checkPickupPage } from "./helpers/functions_pickup_ui.js";
import { startPickupServer } from "./helpers/server.js";

test.describe("Заказ через учебный API и браузер", () => {
  let server;

  test.beforeAll(async () => {
    server = await startPickupServer();
  });

  test.afterAll(async () => {
    await server?.close();
  });

  test("API возвращает заказ по контракту", async ({ request }) => {
    await checkPickupApi(request, server.baseURL, test);
  });

  test("Страница показывает состояние заказа", async ({ page }) => {
    await checkPickupPage(page, server.baseURL, test);
  });
});
