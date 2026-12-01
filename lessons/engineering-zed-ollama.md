# Локальная модель в Zed и управление контекстом

## Цель урока

Подключить Ollama в Zed и увидеть, как контекст файла влияет на ответ агента.

## Чему вы научитесь

- Проверить локальный провайдер, тег модели и поддержку инструментов.
- Включить ручной список моделей в Zed и сверить тег с результатом ollama list.
- Сравнить ответы с приложенным кодом и без него по двум фактам из ассертов.

## Что используем и зачем

Ollama из предыдущего урока останется сервером модели. Теперь к ней подключится редактор Zed. Зададим один и тот же вопрос дважды. В первом диалоге без вложений, во втором со спекой, двумя флоу и ассертом.

[Открыть урок в PalmekaProCode](https://palmekaprocode.ru/courses/ai-qa/lessons/engineering-zed-ollama)

Откройте тот же клон, который настроили в [первом уроке](engineering-first-run.md). Готовые файлы уже лежат на своих местах.

## Маршрут урока

- Продолжаем с готовым локальным сервером
- Проверьте возможности модели
- Откройте проект и настройте провайдер
- Проверьте место и полную модель
- Откройте настройки Zed
- Зафиксируйте настройку для повторного запуска
- Проверьте модель до запуска агента
- Сделайте два запроса
- Разберите ошибку по конкретному шагу
- Когда нужен ручной список
- Пример для одной уже установленной модели
- Проверьте эффект одного изменения

## Файлы

- [examples/zed/ollama.settings.json](../examples/zed/ollama.settings.json)
- [examples/zed/manual-model.settings.json](../examples/zed/manual-model.settings.json)
- [ollama-check.js](../ollama-check.js)
- [tests/pickup-order/pickup-order.spec.js](../tests/pickup-order/pickup-order.spec.js)
- [tests/pickup-order/helpers/functions_pickup_order_api.js](../tests/pickup-order/helpers/functions_pickup_order_api.js)
- [tests/pickup-order/helpers/functions_pickup_order_ui.js](../tests/pickup-order/helpers/functions_pickup_order_ui.js)
- [tests/pickup-order/helpers/assertions.js](../tests/pickup-order/helpers/assertions.js)

## Разбор ожиданий API и UI

Попросите агента назвать реквест API, ожидаемый HTTP-статус и тело ответа. Для UI попросите назвать метод Playwright и ожидаемый текст. В обоих случаях агент должен сослаться на путь к файлу и имя функции. Задача ограничена приложенным кодом.

Сверьте ответ с `assertReadyOrder` и `assertReady`. У API ожидаются HTTP 200 и JSON `{"id":"P-17","status":"ready"}`. У UI метод `toHaveText("ready")` проверяет текст на экране.

В Zed отправьте один и тот же вопрос в двух новых диалогах. В обоих выберите одну модель, Zed Agent и профиль Minimal. В первом диалоге отправьте запрос без файлов. Во втором приложите четыре файла через `@`. [Профили Zed](https://zed.dev/docs/ai/agent-profiles)

```text
Use only the attached files. If a file required for the answer is missing, name it. Do not run commands or edit files.
Name the API request whose result is checked and state the expected HTTP status and response body.
Name the Playwright matcher used to check the displayed order status and state the expected text.
For each answer, cite the function and the repo-relative path that contains the check.
```

## Команды из урока

Из терминала проекта.

Посмотреть модели

```text
ollama list
```

Прочитать параметры llama3.2

```text
ollama show llama3.2
```

Загрузить gpt-oss при достаточных ресурсах

```text
ollama pull gpt-oss:20b
```

Загрузить Qwen3-Coder при достаточных ресурсах

```text
ollama pull qwen3-coder:30b
```

Загрузить более легкую модель для кода

```text
ollama pull qwen2.5-coder:7b
```

В терминале с доступом к Ollama.

Проверить модель и порт

```text
node ollama-check.js
```

Посмотреть возможности модели

```text
ollama show llama3.2
```
