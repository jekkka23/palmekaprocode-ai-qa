# Координация агентов, MCP и бюджет

Поднимем учебный MCP-сервер на JavaScript, получим список инструментов и прочитаем правило по ID.

[Открыть урок в PalmekaProCode](https://palmekaprocode.ru/courses/ai-qa/lessons/mcp-qa-tools)

Откройте тот же клон, который настроили в [первом уроке](engineering-first-run.md). Готовые файлы уже лежат на своих местах.

## Маршрут урока

- Что получится
- Где проходит вызов инструмента
- Готовим учебный инструмент
- Рабочий пример
- Ожидаемый результат
- Проверьте понимание
- Разделите получение факта и решение
- Отделите протокол от координации
- Откройте pickup-tool-chain.mjs
- Сверьте промежуточные результаты

## Файлы

- [mcp-qa.mjs](../mcp-qa.mjs)
- [pickup-tool-chain.mjs](../pickup-tool-chain.mjs)
- [pickup-read-rule.mjs](../pickup-read-rule.mjs)

## Команды из урока

Из учебной папки, после проверки инструмента из урока харнеса.

Выполнить принятую цепочку

```text
node pickup-tool-chain.mjs ready 8
```

Передать ошибочное предложение

```text
node pickup-tool-chain.mjs pending 8
```

Проверить ограничение на весь флоу

```text
node pickup-tool-chain.mjs ready 7
```

Откройте терминал в папке palmeka-ai-qa. Выполняйте команды сверху вниз.

Запустить MCP-клиент и сервер

```text
node mcp-qa.mjs
```
