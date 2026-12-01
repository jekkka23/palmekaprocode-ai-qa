import { readFile } from "node:fs/promises";
// Повторно используем два фрагмента и идентификаторы исходных требований.

const source = "pickup-rag-sources.json";
const records = JSON.parse(await readFile(source, "utf8"));
const mode = process.argv[2] ?? "fixture";
const input = process.argv[3] ?? "storage";
const questions = {
  storage: "Когда истекает время хранения заказа?",
  pickup: "При каком состоянии разрешено вручить заказ клиенту?",
  unknown: "Как поменять адрес пункта выдачи?",
};
if (!Object.hasOwn(questions, input)) throw new Error("Выберите storage, pickup или unknown");
// Сравниваем режимы на одних и тех же вопросах.

async function embed(texts) {
  const response = await fetch("http://127.0.0.1:11434/api/embed", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ model: "embeddinggemma", input: texts }),
    signal: AbortSignal.timeout(60_000),
  });
  if (!response.ok) throw new Error("Ollama вернула HTTP " + response.status);
  return (await response.json()).embeddings;
  // Ollama возвращает один вектор на каждый элемент массива входов.
}

const fixtures = { storage: [1, 0, 0], pickup: [0, 1, 0], unknown: [0, 0, 1] };
let vectors;
if (mode === "fixture") vectors = [[1, 0, 0], [0, 1, 0], fixtures[input]];
else if (mode === "live") vectors = await embed([...records.map(({ text }) => text), questions[input]]);
else throw new Error("Выберите fixture или live");
// Фикстура проверяет ранжирование независимо от модели. Live измеряет реальные эмбеддинги.

const dimensions = vectors?.[0]?.length;
if (!Array.isArray(vectors) || vectors.length !== records.length + 1 || !dimensions || !vectors.every(vector =>
  Array.isArray(vector) && vector.length === dimensions && vector.every(Number.isFinite) && vector.some(value => value !== 0))) {
  throw new Error("Нужен один непустой вектор одинаковой размерности на каждый текст и вопрос");
}
// Проверяем форму ответа, прежде чем сравнивать кандидатов.

function similarity(left, right) {
  const dot = left.reduce((sum, value, index) => sum + value * right[index], 0);
  return dot / (Math.hypot(...left) * Math.hypot(...right));
  // Косинусная близость измеряет сходство направления двух векторов.
}

const query = vectors.at(-1);
const ranked = records.map((record, index) => ({ ...record, score: similarity(vectors[index], query) }))
  .sort((a, b) => b.score - a.score);
const [best, next] = ranked;
const accepted = best && best.score >= 0.5 && (!next || best.score - next.score >= 0.1);
// В учебном примере нужен и минимальный балл, и отрыв от второго места.

console.log(JSON.stringify({
  question: questions[input], source,
  candidates: ranked.map(({ id, score }) => ({ id, score: Number(score.toFixed(3)) })),
  decision: accepted ? best.id : "Недостаточно данных",
}));
// Кандидаты позволяют объяснить, почему выбран источник или почему нужен отказ.
