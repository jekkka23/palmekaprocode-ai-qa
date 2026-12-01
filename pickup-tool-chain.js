import { execFileSync } from "node:child_process";
// Вызываем локальный инструмент с фиксированным именем файла, без оболочки.

const proposed = process.argv[2] ?? "ready";
const budget = Number(process.argv[3] ?? 8);
if (!Number.isSafeInteger(budget) || budget < 0) throw new Error("Некорректный бюджет");
// В лабораторной бюджет задан в условных единицах.

const stages = { read: 2, propose: 3, review: 3 };
const total = Object.values(stages).reduce((sum, cost) => sum + cost, 0);
// Считаем весь флоу до запуска инструмента.

if (total > budget) {
  console.log("hold: для цепочки нужно " + total + ", доступно " + budget);
  process.exit(2);
}
// При отказе ни одна роль не получает запрос.

const result = execFileSync(process.execPath, ["pickup-read-rule.js", "ready-for-pickup"], { encoding: "utf8" });
const evidence = JSON.parse(result);
// Результат чтения передаем как маленький структурированный артефакт.

const candidate = { id: evidence.id, expected: proposed };
// Роль исполнения в этом упражнении представлена фиксированным предложением.

const [verifiedStatus] = evidence.rule.match(/\b(?:ready|pending)\b/g) ?? [];
const accepted = evidence.id === "ready-for-pickup" && verifiedStatus === candidate.expected;
console.log(JSON.stringify({ candidate, source: evidence.source, total, decision: accepted ? "accepted" : "rejected" }));
// Ревью сопоставляет предложение с фактом, полученным первым инструментом.

if (!accepted) process.exitCode = 1;
