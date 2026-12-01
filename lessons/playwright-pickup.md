# REST и UI в Playwright

## Цель урока

Проверить один заказ через API и через действие пользователя в браузере.

## Чему вы научитесь

- Запустить учебный стенд из самой спеки и сверить HTTP-статус и тело ответа.
- Проверить реквест после клика и убедиться, что браузер показывает нужный статус.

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

- [tests/pickup.spec.mjs](../tests/pickup.spec.mjs)

## Команды из урока

Откройте терминал в папке palmeka-ai-qa. Выполняйте команды сверху вниз.

Запустить API- и UI-тесты на Mac

```text
npx playwright test tests/pickup.spec.mjs --reporter=list
```

Запустить API- и UI-тесты в PowerShell

```text
npx.cmd playwright test tests/pickup.spec.mjs --reporter=list
```
