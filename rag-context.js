const requirements = [
  { id: "storage-time-limit", terms: ["срок", "хранение", "часов"], text: "При возрасте от 72 часов заказ просрочен." },
  { id: "ready-for-pickup", terms: ["выдача", "получение"], text: "Выдача возможна только для заказа со статусом ready." },
];
// Каждая запись представляет короткий фрагмент документации с постоянным ID.

function retrieve(question) {
  const words = new Set(question.toLowerCase().match(/\p{L}+/gu) ?? []);
  // Разбиваем запрос на слова, сохраняя кириллицу.

  return requirements
    .map(requirement => ({ ...requirement, score: requirement.terms.filter(term => words.has(term)).length }))
    .filter(requirement => requirement.score > 0)
    .sort((first, second) => second.score - first.score)
    .slice(0, 1);
  // Оставляем только наиболее подходящий фрагмент. При отсутствии совпадений массив пуст.
}

const question = process.argv[2] ?? "Какой срок хранения заказа?";
const evidence = retrieve(question);
const context = evidence.map(({ id, text }) => id + ": " + text).join("\n");
// Такой контекст можно передать модели вместе с вопросом. В примере проверяем сам поиск.

console.log(context || "Недостаточно данных");
// Пустой поиск дает явный сигнал, что фактический ответ подтвердить нечем.
