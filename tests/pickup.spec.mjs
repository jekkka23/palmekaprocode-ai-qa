import { createServer } from "node:http";
import { once } from "node:events";
import { test, expect } from "@playwright/test";
// node:http поднимет учебный сервис, Playwright проверит его через HTTP и браузер.

const server = createServer((request, response) => {
  if (request.url === "/orders/P-17") {
    response.setHeader("Content-Type", "application/json");
    response.end(JSON.stringify({ id: "P-17", status: "ready" }));
    return;
    // API отдает конкретный заказ. Ожидаемый статус описан в тесте отдельно.
  }

  response.setHeader("Content-Type", "text/html; charset=utf-8");
  response.end('<button id="lookup">Найти заказ</button><output id="status"></output><script>document.getElementById("lookup").onclick = async () => { const response = await fetch("/orders/P-17"); const order = await response.json(); document.getElementById("status").textContent = order.status; };</script>');
  // Страница читает тот же API и показывает пользователю его состояние.
});

let baseURL;
test.beforeAll(async () => {
  server.listen(0, "127.0.0.1");
  await once(server, "listening");
  baseURL = "http://127.0.0.1:" + server.address().port;
  // ОС выделяет свободный порт, а тесты получают URL после старта сервиса.
});
test.afterAll(() => new Promise((resolve, reject) => {
  server.close(error => error ? reject(error) : resolve());
}));
// Закрываем сервер после тестов, чтобы команда завершалась сама.

test("API возвращает заказ по контракту", async ({ request }) => {
  const response = await request.get(baseURL + "/orders/P-17");
  expect(response.status()).toBe(200);
  expect(await response.json()).toEqual({ id: "P-17", status: "ready" });
  // Проверяем HTTP-статус и поля. Это независимая проверка уровня API.
});

test("Страница показывает состояние заказа", async ({ page }) => {
  await page.goto(baseURL);
  const responsePromise = page.waitForResponse(response => response.url() === baseURL + "/orders/P-17" && response.request().method() === "GET");
  await page.locator('xpath=//button[@id="lookup"]').click();
  const response = await responsePromise;
  // Регистрируем ожидание до клика, чтобы не пропустить быстрый ответ.

  expect(response.status()).toBe(200);
  await expect(page.locator('xpath=//output[@id="status"]')).toHaveText("ready");
  // Проверяем пользовательский результат с ожиданием, встроенным в ассерт Playwright.
});
