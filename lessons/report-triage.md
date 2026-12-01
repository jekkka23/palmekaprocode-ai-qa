# Инструменты и отчеты. Разбор падений с помощью ИИ

## Цель урока

Собрать доказательства падения и подготовить проверяемую гипотезу о причине.

## Чему вы научитесь

- Сгруппировать симптомы по слою и сравнить результаты Playwright, trace и Allure.
- Связать ошибку с требованием и прогоном и составить короткое уведомление.

[Открыть урок в PalmekaProCode](https://palmekaprocode.ru/courses/ai-qa/lessons/report-triage)

Откройте тот же клон, который настроили в [первом уроке](engineering-first-run.md). Готовые файлы уже лежат на своих местах.

## Маршрут урока

- Что получится
- Соберите факты до разбора
- Подготовьте вход для модели и проверку результата
- Рабочий пример
- Ожидаемый результат
- Проверьте понимание
- Добавьте связь кейса, требования и прогона
- Соберите идентификаторы и реальные вложения
- Откройте playwright.allure.config.cjs
- Свяжите результат с задачей и отчетом

## Файлы

- [triage.mjs](../triage.mjs)
- [playwright.allure.config.cjs](../playwright.allure.config.cjs)
- [playwright.config.js](../playwright.config.js)
- [tests/pickup-order.spec.js](../tests/pickup-order.spec.js)

## Команды из урока

Во втором терминале в корне клона. Первый терминал держит учебный сервер.

Запустить проверки заказа с двумя отчетами на Mac

```text
npm run test:allure
```

Запустить проверки заказа с двумя отчетами в PowerShell

```text
npm.cmd run test:allure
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
