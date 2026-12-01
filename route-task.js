import assert from "node:assert/strict";
// Тестируем решение о выборе исполнителя на входных данных с фиксированными свойствами.

function chooseRoute({ kind, privateData, estimatedTokens }) {
  if (kind === "known-status") return "js";
  // Для известного правила JavaScript дает одинаковый ответ при одинаковом входе.

  if (privateData) return "local";
  // Данные с таким признаком не должны попасть в облачный запрос.

  return estimatedTokens <= 1000 ? "cloud" : "manual-review";
  // Планировщик выделяет ограниченный бюджет. При превышении нужен пересмотр входа.
}

const examples = [
  { kind: "known-status", privateData: false, estimatedTokens: 0 },
  { kind: "summary", privateData: true, estimatedTokens: 250 },
  { kind: "summary", privateData: false, estimatedTokens: 600 },
  { kind: "summary", privateData: false, estimatedTokens: 1001 },
];
// Одна строка на каждый ожидаемый маршрут.

const routes = examples.map(chooseRoute);
assert.deepEqual(routes, ["js", "local", "cloud", "manual-review"]);
console.log(routes.join(" | "));
// В этом примере возвращаем решение. Ни одна строка не уходит провайдеру.
