const records = [
  { id: "run-41", test: "lookup", layer: "api", error: "expected 200, received 503" },
  { id: "run-42", test: "lookup", layer: "api", error: "expected 200, received 503" },
  { id: "run-43", test: "order-status", layer: "ui", error: "expected ready, received expired" },
];
// Используем синтетические строки отчета, чтобы ни в какой запрос не ушли секреты.

const groups = Map.groupBy(records, record => record.layer + " | " + record.error);
// Сначала детерминированно группируем одинаковые симптомы и сохраняем связь с прогонами.

for (const [signature, items] of groups) {
  console.log(signature + " | " + items.map(item => item.id).join(", "));
  // Строка отчета показывает сигнатуру ошибки и ID доказательств для дальнейшей диагностики.
}
