import assert from "node:assert/strict";
// assert останавливает скрипт, если полученный ответ нарушает проверяемый контракт.

const requirement = { id: "storage-time-limit", resultAtLimit: "expired", limitHours: 72 };
// Требование содержит идентификатор, границу и ожидаемый статус на границе.

const system = "Верни JSON с полями requirementId, ageHours, expectedStatus. Не добавляй фактов.";
const user = JSON.stringify(requirement);
// Инструкцию отделяем от данных. Эти две строки составляют вход для модели.

function validate(answer) {
  const result = JSON.parse(answer);
  // Сначала проверяем, что ответ можно разобрать как JSON.

  assert.deepEqual(Object.keys(result).sort(), ["ageHours", "expectedStatus", "requirementId"]);
  // Контролируем форму данных, включая отсутствие лишних полей.

  assert.equal(result.requirementId, requirement.id);
  assert.equal(result.ageHours, requirement.limitHours);
  assert.equal(result.expectedStatus, requirement.resultAtLimit);
  // Сверяем смысл с источником. Правильная структура не гарантирует правильный статус.

  return result;
}

const answer = '{"requirementId":"storage-time-limit","ageHours":72,"expectedStatus":"expired"}';
// Подставляем сохраненный ответ для повторяемой проверки промпта.

console.log(system, user);
console.log("Принят:", validate(answer).requirementId);
// Выводим идентификатор принятой проверки, чтобы связать ее с требованием.
