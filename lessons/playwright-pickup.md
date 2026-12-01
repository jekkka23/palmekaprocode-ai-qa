# REST и UI в Playwright

## Цель урока

Проверить один заказ через API и через действие пользователя в браузере.

## Чему вы научитесь

- Запустить учебный стенд из самой спеки и сверить HTTP-статус и тело ответа.
- Проверить реквест после клика и убедиться, что браузер показывает нужный статус.

## Что используем и зачем

В tests/pickup/pickup.spec.js есть учебный сервер, к которому Playwright обращается двумя способами. Один тест отправит запрос напрямую, второй нажмет кнопку в браузере. Так можно отдельно проверить ответ сервера и то, что увидит человек.

[Открыть урок в PalmekaProCode](https://palmekaprocode.ru/courses/ai-qa/lessons/playwright-pickup)

Откройте тот же клон, который настроили в [первом уроке](engineering-first-run.md). Готовые файлы уже лежат на своих местах.

## Маршрут урока

- Что получится
- Что проверить на каждом уровне
- Подготовка Playwright
- Рабочий пример
- Ожидаемый результат
- Проверьте понимание

## Файлы

- [tests/pickup/pickup.spec.js](../tests/pickup/pickup.spec.js)
- [tests/pickup/pages/pickup_page.js](../tests/pickup/pages/pickup_page.js)
- [tests/pickup/helpers/server.js](../tests/pickup/helpers/server.js)
- [tests/pickup/helpers/functions_pickup_api.js](../tests/pickup/helpers/functions_pickup_api.js)
- [tests/pickup/helpers/functions_pickup_ui.js](../tests/pickup/helpers/functions_pickup_ui.js)
- [tests/pickup/helpers/assertions.js](../tests/pickup/helpers/assertions.js)

## Команды из урока

Откройте терминал в папке palmeka-ai-qa. Выполняйте команды сверху вниз.

Запустить API- и UI-тесты на Mac

```text
npx playwright test tests/pickup/pickup.spec.js --reporter=list
```

Запустить API- и UI-тесты в PowerShell

```text
npx.cmd playwright test tests/pickup/pickup.spec.js --reporter=list
```
