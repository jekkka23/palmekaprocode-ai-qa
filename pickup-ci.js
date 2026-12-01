import { spawn } from "node:child_process";
import { once } from "node:events";
import { writeFile } from "node:fs/promises";
import { createRequire } from "node:module";
import { createInterface } from "node:readline";
// Node.js запустит сервис и Playwright, дождется результата и запишет метаданные.

const require = createRequire(import.meta.url);
const playwright = require.resolve("@playwright/test/cli");
// Точку входа раннера берем из установленной зависимости проекта.

const baseURL = "http://127.0.0.1:43863";
const spec = "tests/pickup-order/pickup-order.spec.js";
const serverArgs = ["pickup-stack-server.js", ...process.argv.slice(2)];
// Переданный аргумент pending используют только для воспроизведения дефекта на локальном стенде.

const server = spawn(process.execPath, serverArgs, { stdio: ["ignore", "pipe", "inherit"] });
const exit = once(server, "exit");
const lines = createInterface({ input: server.stdout });
// Поднимаем собственный процесс сервиса и слушаем его лог готовности.

const report = { id: process.env.BUILD_NUMBER ?? process.env.CI_PIPELINE_ID ?? process.env.GITHUB_RUN_ID ?? "local", spec, phase: "startup", exitCode: 1 };
// У каждого CI есть идентификатор запуска. Для локального прогона используем local.

try {
  const timeout = AbortSignal.timeout(15_000);
  const started = await Promise.race([
    once(lines, "line", { signal: timeout }).then(([line]) => line.includes("Сервис запущен")),
    exit.then(() => false),
  ]);
  if (!started) throw new Error("Сервис завершился до старта");
  // Соединение с уже запущенным на этом порту чужим процессом не считаем готовностью своего стенда.

  report.phase = "health";
  const response = await fetch(baseURL + "/api/orders/P-17", { signal: AbortSignal.timeout(5_000) });
  if (!response.ok) throw new Error("Проверка доступности вернула HTTP " + response.status);
  // Перед тестами проверяем, что API отвечает. Ожидаемый статус заказа проверит сам тест.

  report.phase = "tests";
  const tests = spawn(process.execPath, [playwright, "test", spec], {
    stdio: "inherit",
    env: { ...process.env, PICKUP_BASE_URL: baseURL },
  });
  [report.exitCode] = await once(tests, "exit");
  // Playwright создает собственный отчет. Его код выхода сохраняем для CI.
} catch (error) {
  console.error(report.phase + ": " + error.message);
} finally {
  if (server.exitCode === null && server.signalCode === null) server.kill();
  await exit;
  lines.close();
  // Стенд нужен только на время прогона и закрывается после успеха и после ошибки.

  report.exitCode ??= 1;
  await writeFile("pickup-run.json", JSON.stringify(report, null, 2) + "\n");
  process.exitCode = report.exitCode;
  // Сохраняем фазу и возвращаем исходный результат вызывающей системе.
}
