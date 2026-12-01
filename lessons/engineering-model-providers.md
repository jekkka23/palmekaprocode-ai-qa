# Внешние провайдеры моделей и лимиты

[Открыть урок в PalmekaProCode](https://palmekaprocode.ru/courses/ai-qa/lessons/engineering-model-providers)

## Файлы

- [pickup-provider.mjs](../pickup-provider.mjs)

## Команды из урока

Из корня palmeka-ai-qa.

Штатная фикстура Groq

```text
node pickup-provider.mjs groq fixture
```

Та же фикстура Gemini

```text
node pickup-provider.mjs gemini fixture
```

Проверка лимита OpenRouter

```text
node pickup-provider.mjs openrouter rate-limit
```

Из корня проекта, после настройки своего доступа.

Отправить учебный запрос в Groq

```text
node --env-file=.env pickup-provider.mjs groq live
```

Из корня palmeka-ai-qa, после сохранения pickup-provider.mjs.

Groq на учебном ответе

```text
node pickup-provider.mjs groq fixture
```

Gemini на учебном ответе

```text
node pickup-provider.mjs gemini fixture
```

OpenRouter на учебном ответе

```text
node pickup-provider.mjs openrouter fixture
```

Воспроизвести ограничение

```text
node pickup-provider.mjs openrouter rate-limit
```
