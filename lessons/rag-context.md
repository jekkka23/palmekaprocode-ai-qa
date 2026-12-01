# RAG и поиск по документации

[Открыть урок в PalmekaProCode](https://palmekaprocode.ru/courses/ai-qa/lessons/rag-context)

## Файлы

- [rag-context.mjs](../rag-context.mjs)
- [pickup-rag-sources.json](../pickup-rag-sources.json)
- [pickup-rag-index.mjs](../pickup-rag-index.mjs)
- [pickup-rag-vector.mjs](../pickup-rag-vector.mjs)

## Команды из урока

Из корня palmeka-ai-qa, после сохранения двух файлов.

Найти правило хранения

```text
node pickup-rag-index.mjs "Какой срок хранения?"
```

Найти правило выдачи

```text
node pickup-rag-index.mjs "Когда доступна выдача?"
```

Проверить отсутствие факта

```text
node pickup-rag-index.mjs "Как сменить адрес?"
```

Проверить два равных результата

```text
node pickup-rag-index.mjs "Срок и выдача"
```

Из корня проекта. Последние две команды нужны только для локальной модели.

Проверить выбор документа о хранении

```text
node pickup-rag-vector.mjs fixture storage
```

Проверить выбор документа о выдаче

```text
node pickup-rag-vector.mjs fixture pickup
```

Проверить отказ без подходящего источника

```text
node pickup-rag-vector.mjs fixture unknown
```

Загрузить локальную модель эмбеддингов

```text
ollama pull embeddinggemma
```

Сравнить результат с локальной моделью

```text
node pickup-rag-vector.mjs live pickup
```

Откройте терминал в папке palmeka-ai-qa. Выполняйте команды сверху вниз.

Найти условие о сроке хранения

```text
node rag-context.mjs
```

Найти правило выдачи

```text
node rag-context.mjs "Когда возможна выдача?"
```

Проверить вопрос вне базы

```text
node rag-context.mjs "Сколько стоит доставка?"
```
