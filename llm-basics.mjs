const messages = [
  { role: "system", content: "Назови одну граничную проверку срока хранения заказа." },
  { role: "user", content: "Хранение длится 72 часа. При ageHours >= 72 заказ просрочен." },
];
// Системная инструкция задает задачу, а сообщение пользователя передает правило предметной области.

const fixture = { message: { content: "Через 72 часа заказ должен быть просрочен." } };
// Фикстура позволяет воспроизвести ответ модели без сети и ключа.

async function askModel() {
  if (!process.argv.includes("--live")) return fixture;
  // Без флага --live всегда используем учебный ответ.

  const response = await fetch("http://127.0.0.1:11434/api/chat", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ model: "qwen2.5:1.5b", messages, stream: false, options: { temperature: 0 } }),
    signal: AbortSignal.timeout(60_000),
  });
  // При --live отправляем тот же запрос локальной модели и ограничиваем ожидание.

  if (!response.ok) throw new Error("Ollama HTTP " + response.status);
  // Отделяем сетевой или серверный сбой от результата генерации.

  return response.json();
  // В режиме stream: false сервер возвращает один JSON-ответ.
}

const { message, prompt_eval_count, eval_count } = await askModel();
// Берем текст, а в живом режиме еще и фактические счетчики токенов.

console.log(message.content);
if (prompt_eval_count !== undefined) console.log({ prompt_eval_count, eval_count });
// Фикстура печатает постоянную строку. Вывод живой модели проверяем по смыслу.
