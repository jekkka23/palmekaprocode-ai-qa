# Агент в проекте. Контекст, план и приемка

[Открыть урок в PalmekaProCode](https://palmekaprocode.ru/courses/ai-qa/lessons/engineering-agent-project)

## Файлы

- [pickup-plan.json](../pickup-plan.json)
- [pickup-plan-check.mjs](../pickup-plan-check.mjs)
- [tests/pickup-order.spec.js](../tests/pickup-order.spec.js)
- [pickup-ci.mjs](../pickup-ci.mjs)

## Команды из урока

Из корня проекта, после сохранения двух файлов.

Проверить план

```text
node pickup-plan-check.mjs
```

В корне palmeka-ai-qa после предыдущей практики.

Проверить сохраненный план

```text
node pickup-plan-check.mjs
```

Посмотреть текущее изменение спеки

```text
git diff -- tests/pickup-order.spec.js
```

Из корня проекта при свободном порте учебного сервера.

Проверить обычный прогон после правки

```text
node pickup-ci.mjs
```

Убедиться, что тест ловит дефект

```text
node pickup-ci.mjs pending
```

Проверить изменения в рабочей папке

```text
git status --short
```
