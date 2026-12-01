# Как собрать повторяемый каркас автотестов

## Цель урока

Получить переносимый каркас автотестов, который запускается в чистой папке.

## Чему вы научитесь

- Собрать копию из проверенных файлов и установить зависимости из lock-файла.
- Запустить тесты в копии и проверить, что повторная генерация сохраняет существующие файлы.

## Что используем и зачем

Представьте, что нужно передать работающий стенд другому ученику. pickup-scaffold.js переносит выбранные файлы в отдельную папку pickup-blueprint. Проверим состав копии, затем установим зависимости по lock-файлу и запустим ее тесты.

[Открыть урок в PalmekaProCode](https://palmekaprocode.ru/courses/ai-qa/lessons/engineering-scaffold)

Откройте тот же клон, который настроили в [первом уроке](engineering-first-run.md). Готовые файлы уже лежат на своих местах.

## Маршрут урока

- Минимальный каркас строится из рабочего примера
- Проверьте состав шаблона
- Контроль каждого шага
- Откройте pickup-scaffold.js
- Запустите копию
- Проверка повторного запуска
- Начните с минимального каркаса
- Проверьте копию по уровням
- Примите добавленный случай

## Файлы

- [pickup-scaffold.js](../pickup-scaffold.js)
- [package.json](../package.json)
- [package-lock.json](../package-lock.json)
- [tests/pickup-order/pickup-order.spec.js](../tests/pickup-order/pickup-order.spec.js)

## Команды из урока

Сначала корень palmeka-ai-qa, далее новая учебная папка.

Создать каркас

```text
node pickup-scaffold.js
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
node pickup-ci.js
```

Из корня palmeka-ai-qa.

Попытаться повторить копирование

```text
node pickup-scaffold.js
```

В терминале, открытом в pickup-blueprint.

Установить зависимости из lock-файла

```text
npm ci
```

Убедиться, что раннер видит две проверки

```text
npx playwright test tests/pickup-order/pickup-order.spec.js --list
```

Запустить сквозной набор

```text
node pickup-ci.js
```
