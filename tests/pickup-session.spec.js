const { test, expect } = require("@playwright/test");
// Используем Playwright из проекта и отдельный контекст для каждого теста.

const address = "https://pickup-session.test/";
const session = { cookies: [], origins: [{
  origin: new URL(address).origin,
  localStorage: [{ name: "pickup-role", value: "clerk" }],
}] };
// Здесь только роль вымышленного сотрудника. Мы не копируем живую сессию.

test.beforeEach(async ({ page }) => {
  await page.route(address, (route) => route.fulfill({
    contentType: "text/html; charset=utf-8",
    body: '<h1>Вход</h1><button hidden>Выйти</button><script>' +
      'const heading = document.querySelector("h1");' +
      'const button = document.querySelector("button");' +
      'function render() { const signedIn = localStorage.getItem("pickup-role") === "clerk";' +
      'heading.textContent = signedIn ? "Кабинет" : "Вход"; button.hidden = !signedIn; }' +
      'button.onclick = () => { localStorage.removeItem("pickup-role"); render(); }; render();' +
      '</script>',
  }));
  // HTML приходит из фикстуры Playwright, обращений к реальному сайту нет.
});

test("Гость видит вход", async ({ page }) => {
  await page.goto(address);
  await expect(page.locator("xpath=//h1")).toHaveText("Вход");
  // Контекст без начальных данных остается гостевым.
});

test.describe("Подготовленная сессия", () => {
  test.use({ storageState: session });
  // Playwright загружает состояние до первого перехода на страницу.

  test("После выхода кабинет недоступен", async ({ page }) => {
    await page.goto(address);
    await expect(page.locator("xpath=//h1")).toHaveText("Кабинет");
    await page.locator('xpath=//button[normalize-space()="Выйти"]').click();
    await expect(page.locator("xpath=//h1")).toHaveText("Вход");
    await page.reload();
    await expect(page.locator("xpath=//h1")).toHaveText("Вход");
    // Перезагрузка проверяет, что выход изменил состояние, а не только текст.
  });
});
