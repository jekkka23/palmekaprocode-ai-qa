# Локальная модель в Zed и управление контекстом

[Открыть урок в PalmekaProCode](https://palmekaprocode.ru/courses/ai-qa/lessons/engineering-zed-ollama)

## Файлы

- [examples/zed/ollama.settings.json](../examples/zed/ollama.settings.json)
- [examples/zed/manual-model.settings.json](../examples/zed/manual-model.settings.json)
- [ollama-check.mjs](../ollama-check.mjs)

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
node ollama-check.mjs
```

Посмотреть возможности модели

```text
ollama show llama3.2
```
