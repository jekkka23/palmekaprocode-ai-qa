import { test } from "@playwright/test";
import { checkPickupStatus } from "./helpers/functions_setup_smoke.js";

test.describe("Первый прогон Playwright", () => {
  test("Готовый заказ P-17 показан сотруднику", async ({ page }) => {
    await checkPickupStatus(page, test);
  });
});
