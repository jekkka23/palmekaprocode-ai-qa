import assert from "node:assert/strict";
// Закрепим контрольные суммы на одинаковых учебных запусках.

const plans = [
  [{ step: "plan", input: 900, output: 120 }, { step: "retry", input: 900, output: 100 }],
  [{ step: "plan", input: 900, output: 120 }, { step: "apply", input: 250, output: 60 }],
];
// Это учебные числа. При живом запуске берите значения usage на каждом вызове.

function total(steps) {
  return steps.reduce((sum, { input, output }) => sum + input + output, 0);
  // Складываем оба направления обмена, поэтому повторный запрос тоже учитывается.
}

const [repeated, split] = plans.map(total);
assert.equal(repeated, 2020);
assert.equal(split, 1330);
// Если изменить состав этапов, ассерты покажут, что прежнее сравнение устарело.

console.log("Повтор:", repeated, "| Разделение:", split, "| Разница:", repeated - split);
// Это сравнение расхода токенов при одинаковом принимаемом результате.
