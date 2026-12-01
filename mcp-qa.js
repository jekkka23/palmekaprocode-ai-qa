import { Client } from "@modelcontextprotocol/sdk/client/index.js";
import { InMemoryTransport } from "@modelcontextprotocol/sdk/inMemory.js";
import { McpServer } from "@modelcontextprotocol/sdk/server/mcp.js";
import { z } from "zod";
// SDK реализует MCP, а Zod проверяет форму аргументов инструмента.

const server = new McpServer({ name: "palmeka-pickup", version: "1.0.0" });
const client = new Client({ name: "palmeka-qa-lab", version: "1.0.0" });
// Клиент обнаруживает и вызывает инструменты, сервер хранит их описание и реализацию.

server.registerTool("read_requirement", {
  description: "Вернуть учебное правило выдачи заказа",
  inputSchema: { id: z.enum(["storage-time-limit", "ready-for-pickup"]) },
}, ({ id }) => {
  const rules = {
    "storage-time-limit": "Срок хранения составляет 72 часа.",
    "ready-for-pickup": "Выдача доступна для статуса ready.",
  };
  return { content: [{ type: "text", text: rules[id] }] };
});
// Инструмент читает две фиксированные записи. Аргумент не может стать путем или командой.

const [clientTransport, serverTransport] = InMemoryTransport.createLinkedPair();
// Связываем обе стороны внутри одного процесса без сетевого порта.

await server.connect(serverTransport);
await client.connect(clientTransport);
try {
  const { tools } = await client.listTools();
  console.log(tools.map(tool => tool.name).join(", "));
  // Клиент получает список инструментов, который приложение может показать модели.

  const result = await client.callTool({ name: "read_requirement", arguments: { id: "storage-time-limit" } });
  console.log(result.content[0].text);
  // Клиент вызывает выбранный инструмент с аргументами и читает текст результата.
} finally {
  await client.close();
  await server.close();
  // Закрываем обе стороны после прогона, даже если вызов завершился ошибкой.
}
