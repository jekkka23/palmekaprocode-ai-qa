# Локальный агент в VS Code через Ollama

## Цель урока

Подключить локальную модель к Cline и проверить, что она получает нужный код.

## Чему вы научитесь

- Проверить запуск Ollama, наличие модели и ответ на короткий запрос из Cline.
- Настроить модели для Plan и Act с учетом доступной памяти и проверить каждую отдельно.
- Приложить спеку, два флоу и файл ассертов. Сверить ответ агента с реальными проверками API и UI.

## Что используем и зачем

Ollama запускает модель у вас на компьютере. Cline подключается к ней из VS Code и может передать ей учебную спеку. Сначала проверим, что Ollama отвечает, затем отправим короткий запрос из Cline и только после этого приложим код.

[Открыть урок в PalmekaProCode](https://palmekaprocode.ru/courses/ai-qa/lessons/engineering-cline-ollama)

Откройте тот же клон, который настроили в [первом уроке](engineering-first-run.md). Готовые файлы уже лежат на своих местах.

## Маршрут урока

- Модель и редактор выполняют разные роли
- Выберите размер под свой компьютер
- Проверьте локальную службу
- Установите расширение и проверьте адрес
- При желании разделите модели для Plan и Act
- Проверьте настройки вручную или запросите ревью
- Откройте ollama-check.js
- Подключите Cline
- Отделите ответ модели от результата теста
- Разложите проверку по слоям
- Два запроса в новом диалоге
- Отберите доказательства установки

## Файлы

- [ollama-check.js](../ollama-check.js)
- [tests/pickup-order/pickup-order.spec.js](../tests/pickup-order/pickup-order.spec.js)
- [tests/pickup-order/helpers/functions_pickup_order_api.js](../tests/pickup-order/helpers/functions_pickup_order_api.js)
- [tests/pickup-order/helpers/functions_pickup_order_ui.js](../tests/pickup-order/helpers/functions_pickup_order_ui.js)
- [tests/pickup-order/helpers/assertions.js](../tests/pickup-order/helpers/assertions.js)

## Разбор ожиданий API и UI

Попросите агента назвать реквест API, ожидаемый HTTP-статус и тело ответа. Для UI попросите назвать метод Playwright и ожидаемый текст. В обоих случаях агент должен сослаться на путь к файлу и имя функции. Задача ограничена приложенным кодом.

Сверьте ответ с `assertReadyOrder` и `assertReady`. У API ожидаются HTTP 200 и JSON `{"id":"P-17","status":"ready"}`. У UI метод `toHaveText("ready")` проверяет текст на экране.

В новом диалоге Cline выберите Plan и приложите все четыре файла через `@`.

```text
Use only the attached files. If a file required for the answer is missing, name it. Do not run commands or edit files.
Name the API request whose result is checked and state the expected HTTP status and response body.
Name the Playwright matcher used to check the displayed order status and state the expected text.
For each answer, cite the function and the repo-relative path that contains the check.
```

## Команды из урока

Откройте терминал проекта.

Проверить версию

```text
ollama --version
```

Показать установленные модели

```text
ollama list
```

Установить учебную модель

```text
ollama pull llama3.2
```

Выполняйте при наличии свободной памяти и места на диске.

Скачать вариант для короткой работы с кодом

```text
ollama pull qwen2.5-coder:7b
```

Скачать вариант для планирования

```text
ollama pull qwen2.5-coder:14b
```

Проверить наличие модели 7b

```text
ollama show qwen2.5-coder:7b
```

Выполните после запуска Ollama.

Найти учебную модель

```text
node ollama-check.js
```

Проверить обработку отсутствующей модели

```text
node ollama-check.js model-not-installed
```

В macOS используйте curl, в PowerShell curl.exe.

Список моделей на macOS

```text
curl -fsS http://127.0.0.1:11434/api/tags
```

Список моделей в PowerShell

```text
curl.exe -fsS http://127.0.0.1:11434/api/tags
```

Проверить нужный тег Node.js-скриптом

```text
node ollama-check.js llama3.2
```
