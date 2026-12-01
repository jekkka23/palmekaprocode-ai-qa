# Разбор вопросов. Доступ, контекст и расход модели

## Цель урока

Найти причину медленного, неточного или прерванного ответа модели.

## Чему вы научитесь

- Различить проблему соединения, ограничение провайдера и недостаток контекста.
- Сравнить расход двух цепочек и оформить вопрос с командой, фактом и ожиданием.

[Открыть урок в PalmekaProCode](https://palmekaprocode.ru/courses/ai-qa/lessons/engineering-agent-questions)

Откройте тот же клон, который настроили в [первом уроке](engineering-first-run.md). Готовые файлы уже лежат на своих местах.

## Маршрут урока

- Опасно исправлять все сразу
- Оцените контекст до добавления файлов
- Сравните один и тот же вопрос
- Откройте pickup-context-size.mjs
- Посмотрите размер и четыре поля диагностики
- Оформите вопрос для разбора
- Разделите проблему на четыре входа
- Откройте pickup-budget-compare.mjs
- Повторите измерение на одной задаче

## Файлы

- [pickup-context-size.mjs](../pickup-context-size.mjs)
- [pickup-budget-compare.mjs](../pickup-budget-compare.mjs)
- [pickup-provider.mjs](../pickup-provider.mjs)
- [docs/knowledge/pickup-contract.md](../docs/knowledge/pickup-contract.md)

## Команды из урока

Из корня проекта.

Измерить контекст

```text
node pickup-context-size.mjs
```

Повторить контрольный лимит

```text
node pickup-provider.mjs openrouter rate-limit
```

Из корня клона курса.

Сравнить числа на двух цепочках

```text
node pickup-budget-compare.mjs
```
