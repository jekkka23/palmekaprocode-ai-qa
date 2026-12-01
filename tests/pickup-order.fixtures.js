const { test: base, expect } = require("@playwright/test");
const { PickupOrderPage } = require("./pickup-order.page.js");
// base дает встроенные фикстуры Playwright, а класс описывает наш экран.

const test = base.extend({
  pickupURL: [process.env.PICKUP_BASE_URL ?? "http://127.0.0.1:43863", { option: true }],
  // Если адрес передали через переменную окружения, тесты возьмут его вместо локального значения.

  pickupPage: async ({ page, pickupURL }, use) => {
    const orderPage = new PickupOrderPage(page);
    await orderPage.open(pickupURL);
    // До теста подготавливаем экран и открываем адрес выбранного стенда.

    await use(orderPage);
    // После use управление передается в тест. Браузерную страницу закроет Playwright.
  },
});

module.exports = { test, expect };
// Спеки используют расширенный test и стандартный ассерт expect.
