import { createServer } from "node:http";
import { once } from "node:events";

export async function startPickupServer() {
  const server = createServer((request, response) => {
    if (request.url === "/orders/P-17") {
      response.setHeader("Content-Type", "application/json");
      response.end(JSON.stringify({ id: "P-17", status: "ready" }));
      return;
    }

    response.setHeader("Content-Type", "text/html; charset=utf-8");
    response.end('<button id="lookup">Найти заказ</button><output id="status"></output><script>document.getElementById("lookup").onclick = async () => { const response = await fetch("/orders/P-17"); const order = await response.json(); document.getElementById("status").textContent = order.status; };</script>');
  });

  server.listen(0, "127.0.0.1");
  await once(server, "listening");

  return {
    baseURL: "http://127.0.0.1:" + server.address().port,
    close: () => new Promise((resolve, reject) => {
      server.close(error => error ? reject(error) : resolve());
    }),
  };
}
