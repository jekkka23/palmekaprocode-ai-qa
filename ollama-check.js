const url = "http://127.0.0.1:11434";
const model = process.argv[2] ?? "llama3.2";
// Проверяем локальный экземпляр. Третий элемент argv задает модель, которую ожидаем увидеть.

try {
  const response = await fetch(url + "/api/tags", { signal: AbortSignal.timeout(5_000) });
  if (!response.ok) throw new Error("Ollama вернула HTTP " + response.status);
  // До настройки редактора убеждаемся, что локальный HTTP API доступен.

  const payload = await response.json();
  const found = payload.models.some(({ name }) => name === model || name === model + ":latest");
  console.log(JSON.stringify({ url, model, found }));
  // Сравниваем имя из настроек с фактически установленными моделями.

  process.exitCode = found ? 0 : 1;
} catch (error) {
  console.error("Проверьте приложение Ollama и порт 11434: " + error.message);
  process.exitCode = 1;
}
