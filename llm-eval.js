import assert from "node:assert/strict";
// Ассерты проверят, что оценщик помечает хороший и два разных плохих результата.

const dataset = [
  { id: "boundary", expected: "expired", source: "storage-time-limit", answer: { status: "expired", source: "storage-time-limit" } },
  { id: "wrong-status", expected: "expired", source: "storage-time-limit", answer: { status: "ready", source: "storage-time-limit" } },
  { id: "unknown-source", expected: "expired", source: "storage-time-limit", answer: { status: "expired", source: "unknown-rule" } },
];
// Фикстуры имитируют корректный ответ, ошибку смысла и выдуманную ссылку.

function evaluate({ expected, source, answer }) {
  if (answer.source !== source) return "unknown-source";
  // Реальный ID источника нужен даже при правильном статусе.

  return answer.status === expected ? "pass" : "wrong-status";
  // Значение поля оцениваем независимо от текста ответа.
}

const results = dataset.map(evaluate);
// Получаем метку качества для каждого входа, сохраняя порядок случаев.

assert.deepEqual(results, ["pass", "wrong-status", "unknown-source"]);
console.log(results.join(", "));
// Сначала проверяем сам оценщик. Потом его можно применять к новым ответам модели.
