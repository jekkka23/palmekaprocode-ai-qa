# Как собрать повторяемый каркас автотестов

[Открыть урок в PalmekaProCode](https://palmekaprocode.ru/courses/ai-qa/lessons/engineering-scaffold)

## Файлы

- [pickup-scaffold.mjs](../pickup-scaffold.mjs)
- [package.json](../package.json)
- [package-lock.json](../package-lock.json)
- [tests/pickup-order.spec.js](../tests/pickup-order.spec.js)

## Команды из урока

Сначала корень palmeka-ai-qa, далее новая учебная папка.

Создать каркас

```text
node pickup-scaffold.mjs
```

Открыть копию

```text
cd pickup-blueprint
```

Поставить зависимости на Mac

```text
npm ci
```

Поставить зависимости в PowerShell

```text
npm.cmd ci
```

Поставить Chromium на Mac

```text
npx playwright install chromium
```

Поставить Chromium в PowerShell

```text
npx.cmd playwright install chromium
```

Проверить перенос

```text
node pickup-ci.mjs
```

Из корня palmeka-ai-qa.

Попытаться повторить копирование

```text
node pickup-scaffold.mjs
```

В терминале, открытом в pickup-blueprint.

Установить зависимости из lock-файла

```text
npm ci
```

Убедиться, что раннер видит две проверки

```text
npx playwright test tests/pickup-order.spec.js --list
```

Запустить сквозной набор

```text
node pickup-ci.mjs
```
