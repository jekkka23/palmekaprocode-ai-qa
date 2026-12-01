import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
// Получаем план как данные. Команды из него пока не выполняются.

const plan = JSON.parse(await readFile("pickup-plan.json", "utf8"));
assert.equal(plan.requirement, "PICKUP-02");
assert.equal(plan.expected, "ready");
// Правило продукта и ожидаемое значение фиксированы до работы модели.

assert.deepEqual(Object.keys(plan).sort(), ["checks", "expected", "files", "requirement"]);
assert.deepEqual(plan.files, ["tests/pickup-order.spec.js"]);
assert.deepEqual(plan.checks, ["node pickup-ci.mjs", "node pickup-ci.mjs pending"]);
// Проверяем форму, область изменения и обязательное доказательство в обе стороны.

console.log("План принят для ревью", plan.requirement);
// Валидный план остается предложением до подтверждения инженером.
