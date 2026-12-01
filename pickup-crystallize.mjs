import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
// Работаем с тем же артефактом, который выпускает pickup-ci.mjs.

const run = JSON.parse(await readFile("pickup-run.json", "utf8"));
assert.ok(["startup", "health", "tests"].includes(run.phase), "Неизвестная фаза");
assert.ok(Number.isInteger(run.exitCode) && run.exitCode >= 0, "Неверный код выхода");
// Неизвестные входы лучше отклонить до формирования отчета.

const verdict = run.exitCode === 0 ? "passed"
  : run.phase === "tests" ? "failed-tests"
  : "failed-environment";
// Сформулированное правило заменяет одинаковый запрос к модели.

console.log(JSON.stringify({ id: run.id, phase: run.phase, verdict }));
// Из одинакового артефакта при каждом запуске получается одинаковый итог.
