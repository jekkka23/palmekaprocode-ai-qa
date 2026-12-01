# Минимальная обвязка агента. Правила, знания и скилы

[Открыть урок в PalmekaProCode](https://palmekaprocode.ru/courses/ai-qa/lessons/engineering-minimal-harness)

## Файлы

- [AGENTS.md](../AGENTS.md)
- [docs/knowledge/pickup-contract.md](../docs/knowledge/pickup-contract.md)
- [.agents/skills/pickup-review/SKILL.md](../.agents/skills/pickup-review/SKILL.md)
- [pickup-read-rule.mjs](../pickup-read-rule.mjs)
- [pickup-plan-check.mjs](../pickup-plan-check.mjs)

## Команды из урока

В корне проекта с файлами предыдущих уроков.

Проверить план

```text
node pickup-plan-check.mjs
```

Проверить готовый тестовый набор

```text
node pickup-ci.mjs
```

Из корня проекта, после сохранения файла со скриптом.

Прочитать известное правило

```text
node pickup-read-rule.mjs PICKUP-02
```

Проверить ответ на неизвестный ID

```text
node pickup-read-rule.mjs PICKUP-99
```
