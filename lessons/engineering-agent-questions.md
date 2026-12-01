# Разбор вопросов. Доступ, контекст и расход модели

[Открыть урок в PalmekaProCode](https://palmekaprocode.ru/courses/ai-qa/lessons/engineering-agent-questions)

## Файлы

- [pickup-context-size.mjs](../pickup-context-size.mjs)
- [pickup-budget-compare.mjs](../pickup-budget-compare.mjs)
- [pickup-provider.mjs](../pickup-provider.mjs)
- [docs/knowledge/pickup-contract.md](../docs/knowledge/pickup-contract.md)

## Команды из урока

Из корня проекта.

Измерить контекст

```text
node pickup-context-size.mjs
```

Повторить контрольный лимит

```text
node pickup-provider.mjs openrouter rate-limit
```

Из корня palmeka-ai-qa после сохранения примера.

Сравнить числа на двух цепочках

```text
node pickup-budget-compare.mjs
```
