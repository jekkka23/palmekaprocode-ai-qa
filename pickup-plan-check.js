import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
// Получаем план как данные. Команды из него пока не выполняются.

const plan = JSON.parse(await readFile("pickup-plan.json", "utf8"));
assert.equal(plan.requirement, "ready-for-pickup");
assert.equal(plan.expected, "ready");
// Правило продукта и ожидаемое значение фиксированы до работы модели.

assert.deepEqual(Object.keys(plan).sort(), ["checks", "expected", "files", "requirement"]);
assert.deepEqual(plan.files, ["tests/pickup-order/helpers/functions_pickup_order_ui.js"]);
assert.deepEqual(plan.checks, ["node pickup-ci.js", "node pickup-ci.js pending"]);
// Проверяем форму, область изменения и обязательное доказательство в обе стороны.

console.log("План принят для ревью", plan.requirement);
// Валидный план остается предложением до подтверждения инженером.
