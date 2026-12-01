import { readFile } from "node:fs/promises";
import { createServer } from "node:http";
import { PGlite } from "@electric-sql/pglite";
// Node.js отвечает на HTTP-запросы, а PGlite выполняет PostgreSQL-запросы внутри процесса.

const host = "127.0.0.1";
const port = 43863;
// По этому адресу к серверу можно обратиться с того же компьютера.

const page = await readFile(new URL("./pickup-stack.html", import.meta.url), "utf8");
// Путь считается от файла сервера. До запуска нужно сохранить HTML рядом с ним.

const db = new PGlite();
// В этой практике база живет в памяти. Каждый запуск начинается с пустой таблицы.

await db.exec("CREATE TABLE pickup_orders (id text PRIMARY KEY, status text NOT NULL)");
// Создаем таблицу. PRIMARY KEY задает уникальный номер заказа.

await db.query("INSERT INTO pickup_orders (id, status) VALUES ($1, $2)", ["P-17", process.argv[2] ?? "ready"]);
// Добавляем исходные данные. Первый аргумент после имени файла меняет статус для эксперимента.

function sendJson(response, status, body) {
  response.writeHead(status, { "Content-Type": "application/json; charset=utf-8" });
  // Заголовок сообщает клиенту формат тела, а HTTP-статус описывает результат запроса.

  response.end(JSON.stringify(body));
  // Превращаем объект JavaScript в JSON и заканчиваем ответ.
}

const server = createServer(async (request, response) => {
  // Эта функция выполняется для каждого запроса к учебному серверу.

  if (request.method === "GET" && request.url === "/") {
    response.writeHead(200, { "Content-Type": "text/html; charset=utf-8" });
    response.end(page);
    // По корневому адресу браузер получает HTML, чтобы показать страницу.
    return;
  }

  const orderPath = "/api/orders/";
  if (request.method === "GET" && request.url?.startsWith(orderPath)) {
    const id = request.url.slice(orderPath.length);
    // Адрес P-17 после префикса становится параметром запроса к базе.

    try {
      const result = await db.query("SELECT id, status FROM pickup_orders WHERE id = $1", [id]);
      // $1 получает значение id отдельно от SQL. result.rows содержит подходящие записи.

      if (!result.rows.length) {
        sendJson(response, 404, { code: "ORDER_NOT_FOUND" });
        // Пустой результат запроса означает, что такого заказа нет.
        return;
      }

      sendJson(response, 200, result.rows[0]);
      // API возвращает браузеру поля первой записи как JSON.
    } catch {
      sendJson(response, 500, { code: "DATA_UNAVAILABLE" });
      // Ошибка обращения к базе отличается от отсутствия заказа.
    }
    return;
  }

  sendJson(response, 404, { code: "ROUTE_NOT_FOUND" });
  // Остальные адреса не обслуживаются этим приложением.
});

server.listen(port, host, () => console.log("Сервис запущен на http://" + host + ":" + port));
// После запуска адрес появится в терминале. Остановить сервер можно через Ctrl+C.
