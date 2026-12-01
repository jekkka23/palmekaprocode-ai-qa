import { mkdir, readFile, writeFile } from "node:fs/promises";
import { dirname, join } from "node:path";
// Используем фиксированный список файлов из уже работающего проекта.

const files = [
  "package.json", "package-lock.json", "playwright.config.js", ".gitignore",
  "pickup-stack-server.mjs", "pickup-stack.html", "pickup-ci.mjs",
  "tests/pickup-order.page.js", "tests/pickup-order.fixtures.js", "tests/pickup-order.spec.js",
  "AGENTS.md", "docs/knowledge/pickup-contract.md", ".agents/skills/pickup-review/SKILL.md",
  "pickup-plan.json", "pickup-plan-check.mjs",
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
