import { mkdir, readFile, writeFile } from "node:fs/promises";
import { dirname, join } from "node:path";
// Используем фиксированный список файлов из уже работающего проекта.

const files = [
  "package.json", "package-lock.json", "playwright.config.js", ".gitignore",
  "pickup-stack-server.js", "pickup-stack.html", "pickup-ci.js",
  "playwright.allure.config.js",
  "tests/setup-smoke/setup-smoke.spec.js", "tests/setup-smoke/pages/setup_smoke_page.js", "tests/setup-smoke/helpers/functions_setup_smoke.js", "tests/setup-smoke/helpers/assertions.js",
  "tests/pickup-order/pickup-order.spec.js", "tests/pickup-order/pages/pickup_order_page.js", "tests/pickup-order/helpers/fixtures.js", "tests/pickup-order/helpers/functions_pickup_order_api.js", "tests/pickup-order/helpers/functions_pickup_order_ui.js", "tests/pickup-order/helpers/assertions.js",
  "tests/pickup-session/pickup-session.spec.js", "tests/pickup-session/pages/pickup_session_page.js", "tests/pickup-session/helpers/session.js", "tests/pickup-session/helpers/functions_pickup_guest.js", "tests/pickup-session/helpers/functions_pickup_logout.js", "tests/pickup-session/helpers/assertions.js",
  "tests/pickup/pickup.spec.js", "tests/pickup/pages/pickup_page.js", "tests/pickup/helpers/server.js", "tests/pickup/helpers/functions_pickup_api.js", "tests/pickup/helpers/functions_pickup_ui.js", "tests/pickup/helpers/assertions.js",
  "unit/engineering-first-run.test.js", "unit/helpers/verify_order.js", "unit/pickup-gate.test.js", "unit/helpers/pickup_status.js",
  "AGENTS.md", "docs/knowledge/pickup-contract.md", ".agents/skills/pickup-review/SKILL.md",
  "pickup-plan.json", "pickup-plan-check.js",
];
const contents = await Promise.all(files.map((file) => readFile(file)));
// До создания каркаса убеждаемся, что все исходные файлы можно прочитать.

const target = "pickup-blueprint";
await mkdir(target);
// Если папка уже существует, создание остановится. Содержимое предыдущей копии сохраняется.

for (const [index, file] of files.entries()) {
  const destination = join(target, file);
  await mkdir(dirname(destination), { recursive: true });
  await writeFile(destination, contents[index], { flag: "wx" });
}
// Пишем только в новую папку, не переносим node_modules, .env и отчеты.

console.log("Каркас:", target, "файлов:", files.length);
