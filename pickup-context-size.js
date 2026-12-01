import { readFile } from "node:fs/promises";
// В измерение входят только выбранные файлы учебного проекта.

const files = ["docs/knowledge/pickup-contract.md", "tests/pickup-order/pickup-order.spec.js", "AGENTS.md"];
const contents = await Promise.all(files.map((file) => readFile(file, "utf8")));
const sample = files.map((file, index) => ({ file, bytes: Buffer.byteLength(contents[index], "utf8") }));
// Размер в байтах помогает увидеть вклад файла; это не расчет токенов.

console.log(JSON.stringify({
  focused: sample[0].bytes,
  full: sample.reduce((sum, item) => sum + item.bytes, 0),
  files: sample,
}, null, 2));
// Сравниваем один контракт с полным набором, который могли бы передать модели.
