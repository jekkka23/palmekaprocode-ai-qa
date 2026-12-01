# Локальный агент в VS Code через Ollama

Настроим локальную модель в Cline. Проверим по отдельности процесс Ollama, выбранную модель и доступ агента к учебному файлу.

[Открыть урок в PalmekaProCode](https://palmekaprocode.ru/courses/ai-qa/lessons/engineering-cline-ollama)

Откройте тот же клон, который настроили в [первом уроке](engineering-first-run.md). Готовые файлы уже лежат на своих местах.

## Маршрут урока

- Модель и редактор выполняют разные роли
- Выберите размер под свой компьютер
- Проверьте локальную службу
- Установите расширение и проверьте адрес
- При желании разделите модели для Plan и Act
- Проверьте настройки вручную или запросите ревью
- Откройте ollama-check.mjs
- Подключите Cline
- Отделите ответ модели от результата теста
- Разложите проверку по слоям
- Два запроса в новом диалоге
- Отберите доказательства установки

## Файлы

- [ollama-check.mjs](../ollama-check.mjs)
- [tests/pickup-order.spec.js](../tests/pickup-order.spec.js)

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
node ollama-check.mjs
```

Проверить обработку отсутствующей модели

```text
node ollama-check.mjs model-not-installed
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
node ollama-check.mjs llama3.2
```
