import { readFile } from "node:fs/promises";
// Разбираем готовый локальный результат. Скрипт не меняет тесты.

const run = JSON.parse(await readFile("pickup-run.json", "utf8"));
const outcome = run.exitCode === 0 ? "already-passing"
  : run.phase === "tests" ? "review-test-evidence"
  : "check-environment";
// Если тесты не стартовали, правка спеки не может устранить причину запуска.

const evidence = {
  id: run.id,
  phase: run.phase,
  decision: outcome,
  allowedChange: outcome === "review-test-evidence" ? "предложение после анализа первого падения" : "нет",
};
console.log(JSON.stringify(evidence, null, 2));
// Пакет результата готов для ручного ревью. Статус самого CI остается в pickup-run.json.
