import { access } from "node:fs/promises";
// Проверим наличие файлов, подготовленных на вводном занятии.

const files = ["package.json", ".gitignore", "playwright.config.js", "tests/setup-smoke/setup-smoke.spec.js", "unit/engineering-first-run.test.js"];
const checks = await Promise.all(files.map(async (file) => {
  try {
    await access(file);
    return { file, ok: true };
  } catch {
    return { file, ok: false };
  }
}));
// Для каждого файла ставим отдельную отметку. Это помогает найти конкретный пропуск.

const nodeMajor = Number(process.versions.node.split(".")[0]);
const ready = nodeMajor >= 22 && checks.every(({ ok }) => ok);
console.log(JSON.stringify({ nodeMajor, ready, checks }, null, 2));
process.exitCode = ready ? 0 : 1;
// Готовность видна и человеку в JSON, и раннеру по коду выхода.
