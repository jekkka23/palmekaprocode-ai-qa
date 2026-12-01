import assert from "node:assert/strict";
import { buildSchema, graphql } from "graphql";
// Используем GraphQL-движок с настоящей схемой, без сервера и базы.

const schema = buildSchema("type Query { order(id: ID!): Order } type Order { id: ID!, status: String! }");
const rootValue = { order: ({ id }) => id === "P-17" ? { id, status: "ready" } : null };
// Поле order принимает обязательный ID, а неизвестному ID соответствует null.

const result = await graphql({
  schema,
  rootValue,
  source: "query Lookup($id: ID!) { order(id: $id) { status } }",
  variableValues: { id: "P-17" },
});
// Переменная передает данные отдельно от документа запроса. Выбираем только status.

assert.equal(result.errors, undefined);
assert.equal(result.data.order.status, "ready");
assert.deepEqual(Object.keys(result.data.order), ["status"]);
// Проверяем и отсутствие ошибок, и то, что приложение вернуло только запрошенное поле.

console.log(JSON.stringify(result));
// Вывод показывает оболочку data, которую получает клиент GraphQL.
