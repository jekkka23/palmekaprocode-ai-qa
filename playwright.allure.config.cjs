const base = require("./playwright.config.js");
// Берем браузер, трассировку и другие настройки из учебного проекта.

module.exports = {
  ...base,
  reporter: [
    ["list"],
    ["html", { open: "never" }],
    ["allure-playwright", { resultsDir: "allure-results" }],
  ],
};
// Playwright пишет сводку в терминал, локальный HTML и исходные результаты Allure.
