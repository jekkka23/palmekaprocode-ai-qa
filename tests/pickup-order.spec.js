const { test, expect } = require("./pickup-order.fixtures.js");
// Общая подготовка берется из фикстур этого проекта.

test("API возвращает готовый заказ", async ({ request, pickupURL }) => {
  const response = await request.get(pickupURL + "/api/orders/P-17");
  // Встроенная фикстура request выполняет запрос без открытия браузера.

  expect(response.status()).toBe(200);
  expect(await response.json()).toEqual({ id: "P-17", status: "ready" });
  // По контракту должны совпасть HTTP-статус и поля записи.
});

test("Экран показывает готовый заказ", async ({ pickupPage }) => {
  await test.step("Сотрудник запрашивает заказ", async () => {
    await pickupPage.loadOrder();
    // Page Object выполняет действие на странице.
  });

  await test.step("На экране виден готовый статус", async () => {
    await expect(pickupPage.status).toHaveText("ready");
    // Ожидание остается в спеке. Playwright повторно читает текст, пока не получит ready или не истечет таймаут.
  });
});
