import { readFile } from "node:fs/promises";
// Источники можно обновить независимо от скрипта.

const source = "pickup-rag-sources.json";
const records = JSON.parse(await readFile(source, "utf8"));
const question = process.argv[2] ?? "Какой срок хранения?";
const words = new Set(question.toLowerCase().match(/\p{L}+/gu) ?? []);
// Приводим вопрос к словам и не считаем одно слово несколько раз.

const ranked = records.map(record => ({
  ...record,
  score: record.terms.filter(term => words.has(term)).length,
})).filter(record => record.score > 0).sort((a, b) => b.score - a.score);
// Оценка зависит от числа совпавших ключей в каждом фрагменте.

const [best, next] = ranked;
if (!best || best.score === next?.score) {
  console.log("Недостаточно данных");
} else {
  console.log(JSON.stringify({ id: best.id, source, section: best.section, fact: best.text }));
}
// Ответ содержит адрес своего фрагмента, а одинаковые оценки требуют уточнения.
