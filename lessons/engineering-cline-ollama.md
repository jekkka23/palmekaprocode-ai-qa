# Локальный агент в VS Code через Ollama

[Открыть урок в PalmekaProCode](https://palmekaprocode.ru/courses/ai-qa/lessons/engineering-cline-ollama)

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
