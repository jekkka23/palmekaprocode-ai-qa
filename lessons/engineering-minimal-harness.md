# Минимальная обвязка агента. Правила, знания и скилы

## Цель урока

Передать агенту правила проекта так, чтобы он мог повторить ревью в новом сеансе.

## Чему вы научитесь

- Различать назначение AGENTS.md, базы знаний, скила и исполняемого инструмента.
- Найти требование по ID и проверить, как процедура реагирует на неизвестный ID.
- Проследить, как агент находит скил по правилам проекта в новом сеансе.

[Открыть урок в PalmekaProCode](https://palmekaprocode.ru/courses/ai-qa/lessons/engineering-minimal-harness)

Откройте тот же клон, который настроили в [первом уроке](engineering-first-run.md). Готовые файлы уже лежат на своих местах.

## Маршрут урока

- Точка входа AGENTS.md
- Знания и скилы выполняют разные задачи
- Границы инструментов и приемка
- Откройте AGENTS.md
- Откройте карту знаний
- Откройте скил и проверьте маршрутизацию
- Сделайте одно чтение повторяемым
- Откройте pickup-read-rule.mjs
- Запишите контракт вызова в скил
- Разложите файлы по назначению
- Сравните два отдельных диалога
- Уберите одно повторяющееся чтение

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

Из корня клона курса.

Прочитать известное правило

```text
node pickup-read-rule.mjs PICKUP-02
```

Проверить ответ на неизвестный ID

```text
node pickup-read-rule.mjs PICKUP-99
```
