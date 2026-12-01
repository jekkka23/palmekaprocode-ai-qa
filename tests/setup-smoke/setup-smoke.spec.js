import { test } from "@playwright/test";
import { checkPickupStatus } from "./helpers/functions_setup_smoke.js";

test.describe("Первый прогон Playwright", () => {
  test("Сотрудник видит, что заказ готов к выдаче", async ({ page }) => {
    await checkPickupStatus(page, test);
  });
});
