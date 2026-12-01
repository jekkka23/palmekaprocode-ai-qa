# Координация агентов, MCP и бюджет

[Открыть урок в PalmekaProCode](https://palmekaprocode.ru/courses/ai-qa/lessons/mcp-qa-tools)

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

Установить SDK и схему аргументов на Mac

```text
npm install --save-exact @modelcontextprotocol/sdk@1.32.2 zod@4
```

Установить SDK и схему аргументов в PowerShell

```text
npm.cmd install --save-exact @modelcontextprotocol/sdk@1.32.2 zod@4
```

Запустить MCP-клиент и сервер

```text
node mcp-qa.mjs
```
