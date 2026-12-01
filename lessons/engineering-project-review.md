# Практикум. Ревью собранного проекта

Проверим проект в отдельной папке и сверим, можно ли принять изменение по артефактам одного заказа.

[Открыть урок в PalmekaProCode](https://palmekaprocode.ru/courses/ai-qa/lessons/engineering-project-review)

Откройте тот же клон, который настроили в [первом уроке](engineering-first-run.md). Готовые файлы уже лежат на своих местах.

## Маршрут урока

- Ревью начинается с запуска
- Свяжите каждый артефакт с утверждением
- Приемка учитывает обе стороны
- Откройте pickup-blueprint
- Проведите независимое ревью
- Сдайте доказательство приемки
- Подготовьте пакет воспроизведения
- Проведите проверку как новый человек
- Оформите решение о приемке

## Файлы

- [pickup-scaffold.mjs](../pickup-scaffold.mjs)
- [pickup-ci.mjs](../pickup-ci.mjs)
- [docs/knowledge/pickup-contract.md](../docs/knowledge/pickup-contract.md)

## Команды из урока

Из корня pickup-blueprint.

Проверить план копии

```text
node pickup-plan-check.mjs
```

Выполнить штатный набор

```text
node pickup-ci.mjs
```

Запустить контрольный дефект

```text
node pickup-ci.mjs pending
```
