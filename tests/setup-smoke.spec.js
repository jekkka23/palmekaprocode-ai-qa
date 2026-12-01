const { test, expect } = require("@playwright/test");
// Playwright запускает проверку и дает ассерт для текста на странице.

test("Готовый заказ P-17 показан сотруднику", async ({ page }) => {
  const shownStatus = process.env.PICKUP_ACTUAL_STATUS ?? "ready";
  // По умолчанию интерфейс показывает готовый заказ. Для прогона с дефектом подставим pending.

  await page.setContent('<main><h1>Заказ P-17</h1><output aria-label="Статус заказа">' + shownStatus + "</output></main>");
  // Учебный HTML позволяет проверить окружение на своем компьютере без запуска веб-сервиса.

  const status = page.locator('xpath=//output[@aria-label="Статус заказа"]');
  // XPath находит элемент, в котором сотрудник видит статус.

  await expect(status, "PICKUP-02: Заказ P-17 должен быть готов к выдаче").toHaveText("ready");
  // Ассерт берет ожидание из требования и сверяет его с текстом интерфейса.
});
