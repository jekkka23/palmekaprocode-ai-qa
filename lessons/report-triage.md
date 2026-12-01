# Инструменты и отчеты. Разбор падений с помощью ИИ

[Открыть урок в PalmekaProCode](https://palmekaprocode.ru/courses/ai-qa/lessons/report-triage)

## Файлы

- [triage.mjs](../triage.mjs)
- [playwright.allure.config.cjs](../playwright.allure.config.cjs)
- [playwright.config.js](../playwright.config.js)
- [tests/pickup-order.spec.js](../tests/pickup-order.spec.js)

## Команды из урока

Во втором терминале в корне учебной папки. Команду установки выбирайте по своей системе.

Установить репортер на Mac

```text
npm install --save-dev allure-playwright
```

Установить репортер в PowerShell

```text
npm.cmd install --save-dev allure-playwright
```

Запустить проверки заказа с двумя отчетами

```text
npx playwright test tests/pickup-order.spec.js --config playwright.allure.config.cjs
```

Проверить появление файлов результатов

```text
node -p "require('node:fs').readdirSync('allure-results').filter(file => file.endsWith('-result.json')).length"
```

Откройте терминал в папке palmeka-ai-qa. Выполняйте команды сверху вниз.

Запустить пример

```text
node triage.mjs
```
