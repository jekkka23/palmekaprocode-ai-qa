class PickupOrderPage {
  constructor(page) {
    this.page = page;
    // Фикстура передает Playwright-страницу, открытую в браузере для текущего теста.

    this.heading = page.locator('xpath=//h1[normalize-space()="Пункт выдачи"]');
    this.loadButton = page.locator('xpath=//button[@id="load-order"]');
    this.status = page.locator('xpath=//p[@id="order-status"]');
    // Page Object хранит способ найти каждую часть интерфейса.
  }

  async open(baseURL) {
    await this.page.goto(baseURL);
    // Открываем адрес стенда, полученный при подготовке теста.

    await this.heading.waitFor({ state: "visible" });
    // Проверяем, что открылся нужный экран, прежде чем искать на нем кнопку.
  }

  async loadOrder() {
    await this.loadButton.click();
    // Сотрудник нажимает кнопку, а страница запрашивает данные заказа.
  }
}

module.exports = { PickupOrderPage };
// Класс доступен в фикстуре через require.
