import { test } from "@playwright/test";
import { checkGuest } from "./helpers/functions_pickup_guest.js";
import { checkLogout } from "./helpers/functions_pickup_logout.js";
import { preparedSession, stubPickupSession } from "./helpers/session.js";

test.describe("Сессия сотрудника пункта выдачи", () => {
  test.beforeEach(async ({ page }) => {
    await stubPickupSession(page);
  });

  test("Гость видит вход", async ({ page }) => {
    await checkGuest(page, test);
  });

  test.describe("Подготовленная сессия", () => {
    test.use({ storageState: preparedSession });

    test("После выхода кабинет недоступен", async ({ page }) => {
      await checkLogout(page, test);
    });
  });
});
