import { readFile } from "node:fs/promises";
// Инструмент читает один известный учебный документ из корня проекта.

const id = process.argv[2] ?? "ready-for-pickup";
if (id !== "ready-for-pickup") {
  console.error("UNKNOWN_REQUIREMENT: " + id);
  process.exit(2);
}
// Аргумент выбирает правило. Правило с другим ID не обрабатываем.

const source = "docs/knowledge/pickup-contract.md";
const text = await readFile(source, "utf8");
const rule = text.split(/\r?\n/).find(line => line.startsWith(id + "."));
if (!rule) throw new Error("Правило не найдено в " + source);
// Путь выбирает реализация. Значение id не может открыть другой файл.

console.log(JSON.stringify({ id, source, rule }));
// Дальше можно сверить ID, открыть источник и показать конкретный текст.
