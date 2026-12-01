const { defineConfig } = require("@playwright/test");
// Берем настройки из Playwright Test, установленного по package-lock.json.

module.exports = defineConfig({
  testDir: "./tests",
  // Раннер ищет браузерные спеки внутри tests.
  reporter: [["line"], ["html", { open: "never" }]],
  // Прогон пишет итог в терминал и сохраняет HTML-отчет.
  use: { browserName: "chromium", trace: "retain-on-failure" },
  // Трасса сохраняется, когда проверка падает.
});
