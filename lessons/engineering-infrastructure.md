# Сервисы, доступы и путь тестового прогона

[Открыть урок в PalmekaProCode](https://palmekaprocode.ru/courses/ai-qa/lessons/engineering-infrastructure)

## Файлы

- [pickup-ci.mjs](../pickup-ci.mjs)
- [tests/pickup-order.spec.js](../tests/pickup-order.spec.js)

## Команды из урока

Выполните из корня palmeka-ai-qa.

Штатный прогон

```text
node pickup-ci.mjs
```

Ожидаем 2 passed и exitCode 0 в pickup-run.json.

Прогон с дефектом данных

```text
node pickup-ci.mjs pending
```

Ожидаем 2 failed, phase tests и exitCode 1.

Прочитать итоговую запись

```text
node -p "require('./pickup-run.json')"
```

Из корня palmeka-ai-qa. Скопируйте команды в указанном порядке.

Выполнить штатный набор

```text
node pickup-ci.mjs
```

Сохранить штатный результат

```text
node -e "require('node:fs').copyFileSync('pickup-run.json', 'pickup-baseline.json')"
```

Выполнить контрольное падение

```text
node pickup-ci.mjs pending
```

Сохранить результат падения

```text
node -e "require('node:fs').copyFileSync('pickup-run.json', 'pickup-failure.json')"
```
