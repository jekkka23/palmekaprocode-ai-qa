const endpoints = {
  groq: "https://api.groq.com/openai/v1/chat/completions",
  gemini: "https://generativelanguage.googleapis.com/v1beta/openai/chat/completions",
  openrouter: "https://openrouter.ai/api/v1/chat/completions",
};
// Для каждого провайдера используем его официальный OpenAI-совместимый адрес.

const provider = process.argv[2] ?? "groq";
const mode = process.argv[3] ?? "fixture";
if (!Object.hasOwn(endpoints, provider)) throw new Error("Неизвестный провайдер");
if (!["fixture", "rate-limit", "live"].includes(mode)) throw new Error("Неизвестный режим");
// Явный режим live нужен для отправки запроса. Тестовые режимы работают с Response из Node.js.

const prompt = "In the pickup lab, P-17 may be issued only when its status is ready. Return the word ready.";
let response = new Response(JSON.stringify({ choices: [{ message: { content: "ready" } }] }));
if (mode === "rate-limit") response = new Response("", { status: 429 });
// Контрольные ответы дают возможность проверить обработку успеха и лимита без сети.

if (mode === "live") {
  const { PICKUP_PROVIDER_KEY: key, PICKUP_MODEL: model } = process.env;
  if (!key || !model) throw new Error("Для live нужны PICKUP_PROVIDER_KEY и PICKUP_MODEL");
  response = await fetch(endpoints[provider], {
    method: "POST",
    redirect: "error",
    signal: AbortSignal.timeout(15_000),
    headers: { Authorization: "Bearer " + key, "Content-Type": "application/json" },
    body: JSON.stringify({ model, messages: [{ role: "user", content: prompt }] }),
  });
  // В реквесте учебный текст. Ключ берется только из окружения и идет на выбранный фиксированный адрес.
}

if (!response.ok) {
  console.log(JSON.stringify({ provider, status: response.status, ok: false }));
  process.exitCode = 1;
} else {
  const body = await response.json();
  const content = body.choices?.[0]?.message?.content;
  const ok = content?.trim().toLowerCase() === "ready";
  console.log(JSON.stringify({ provider, status: response.status, content, ok }));
  process.exitCode = ok ? 0 : 1;
}
// Успех HTTP и правильность ответа проверяем отдельно.
