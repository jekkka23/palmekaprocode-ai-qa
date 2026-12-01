# Код автотестов. Фикстуры и Page Object

## Цель урока

Разобраться в структуре автотестов, которые можно запускать независимо.

## Чему вы научитесь

- Различать роли фикстуры, Page Object и спеки на примере проверок API и UI.
- Запустить API- и UI-проверки по отдельности и определить, на каком слое заметен дефект.
- Подготовить тестовую сессию и проверить, что выход сохраняется после обновления страницы.

## Что используем и зачем

Стенд из предыдущего урока уже отдает статус по API и показывает его на странице. В tests лежат спека с ожиданиями, Page Object с действиями на странице и фикстура, которая готовит саму страницу для теста. Начнем с запуска знакомого сервера.

[Открыть урок в PalmekaProCode](https://palmekaprocode.ru/courses/ai-qa/lessons/engineering-framework)

Откройте тот же клон, который настроили в [первом уроке](engineering-first-run.md). Готовые файлы уже лежат на своих местах.

## Маршрут урока

- Запустите знакомый стенд
- У каждого файла своя задача
- Как выбрать окружение запуска
- 1. Page Object для экрана заказа
- 2. Фикстуры для адреса и экрана
- 3. Две независимые спеки по контракту
- Запустите набор и один тест
- Проверьте, что набор ловит дефект
- Что проверить перед ревью
- Проверка входа и подготовленная сессия
- Откройте tests/pickup-session.spec.js
- Проверьте два независимых отказа

## Файлы

- [tests/pickup-order.page.js](../tests/pickup-order.page.js)
- [tests/pickup-order.fixtures.js](../tests/pickup-order.fixtures.js)
- [tests/pickup-order.spec.js](../tests/pickup-order.spec.js)
- [tests/pickup-session.spec.js](../tests/pickup-session.spec.js)
- [playwright.config.js](../playwright.config.js)

## Команды из урока

Откройте первый терминал в корне palmeka-ai-qa и оставьте его запущенным.

Запустить сервер

```text
node pickup-stack-server.mjs
```

Дождитесь строки с адресом http://127.0.0.1:43863.

Для каждого действия выполните команду своей системы.

Обе проверки на Mac

```text
npx playwright test tests/pickup-order.spec.js
```

Обе проверки в PowerShell

```text
npx.cmd playwright test tests/pickup-order.spec.js
```

Только API на Mac

```text
npx playwright test tests/pickup-order.spec.js --grep "API возвращает"
```

Только API в PowerShell

```text
npx.cmd playwright test tests/pickup-order.spec.js --grep "API возвращает"
```

Первая команда для терминала с сервером. Команду отчета запускайте во втором терминале после повторного теста.

Подставить неправильный статус

```text
node pickup-stack-server.mjs pending
```

Отчет на Mac

```text
npx playwright show-report
```

Отчет в PowerShell

```text
npx.cmd playwright show-report
```

Из корня palmeka-ai-qa с установленным Chromium.

Запустить только тесты сессии

```text
npx playwright test tests/pickup-session.spec.js
```
