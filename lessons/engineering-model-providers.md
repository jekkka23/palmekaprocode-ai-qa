# Внешние провайдеры моделей и лимиты

## Цель урока

Понять, как подключать внешнюю модель и разбирать ошибки ее API.

## Чему вы научитесь

- Проверить общий клиент на учебных ответах Groq, Gemini и OpenRouter.
- Подготовить настройки живого вызова и передать ключ через переменную окружения.
- Воспроизвести HTTP 429 и отличить лимит от проблем с ключом, моделью или адресом.

## Что используем и зачем

Локальная модель уже была в Ollama. Здесь pickup-provider.mjs отправляет один учебный вопрос разным внешним провайдерам через общий формат запроса. Начнем с заранее сохраненных ответов, чтобы разобраться с успехом и лимитом до настройки ключа.

[Открыть урок в PalmekaProCode](https://palmekaprocode.ru/courses/ai-qa/lessons/engineering-model-providers)

Откройте тот же клон, который настроили в [первом уроке](engineering-first-run.md). Готовые файлы уже лежат на своих местах.

## Маршрут урока

- Зачем нужен внешний провайдер
- Адрес, ключ и модель
- Коды ответа и ограничения
- Откройте pickup-provider.mjs
- Запустите оба контрольных ответа
- Подготовьте необязательный живой вызов
- Зафиксируйте контракт вызова
- Прогоните успех и лимит для трех маршрутов
- Начните диагностику с первой ошибки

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

Из корня клона курса.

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
