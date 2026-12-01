# Практикум. Ревью плана и домашней работы

[Открыть урок в PalmekaProCode](https://palmekaprocode.ru/courses/ai-qa/lessons/engineering-practice-review)

## Файлы

- [pickup-plan.json](../pickup-plan.json)
- [pickup-plan-check.mjs](../pickup-plan-check.mjs)
- [pickup-ci.mjs](../pickup-ci.mjs)

## Команды из урока

В корне palmeka-ai-qa.

Проверить план

```text
node pickup-plan-check.mjs
```

Запустить тесты

```text
node pickup-ci.mjs
```

Из корня проекта после восстановления плана.

Увидеть провал контракта

```text
node pickup-ci.mjs pending
```

Из учебной папки с готовой базовой установкой.

Показать версию раннера

```text
npx --no-install playwright --version
```

Проверить исходный план

```text
node pickup-plan-check.mjs
```

Собрать контрольный прогон

```text
node pickup-ci.mjs
```
