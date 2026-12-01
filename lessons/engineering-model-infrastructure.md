# Где запускать модели. Локальная и облачная инфраструктура

[Открыть урок в PalmekaProCode](https://palmekaprocode.ru/courses/ai-qa/lessons/engineering-model-infrastructure)

## Файлы

- [pickup-placement.mjs](../pickup-placement.mjs)
- [ollama-check.mjs](../ollama-check.mjs)
- [pickup-provider.mjs](../pickup-provider.mjs)

## Команды из урока

Из корня palmeka-ai-qa.

Задача с локальными данными

```text
node pickup-placement.mjs private
```

Доступный облачный вариант

```text
node pickup-placement.mjs routine
```

Отказ при превышении бюджета

```text
node pickup-placement.mjs overBudget
```

Из корня palmeka-ai-qa.

Доступность локальной модели

```text
node ollama-check.mjs
```

Контроль совместимого ответа

```text
node pickup-provider.mjs groq fixture
```
