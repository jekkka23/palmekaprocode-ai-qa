# Агент в проекте. Контекст, план и приемка

Разделим работу агента на чтение, план и проверку результата. Сохраним проверяемый план для небольшого изменения Playwright-теста.

[Открыть урок в PalmekaProCode](https://palmekaprocode.ru/courses/ai-qa/lessons/engineering-agent-project)

Откройте тот же клон, который настроили в [первом уроке](engineering-first-run.md). Готовые файлы уже лежат на своих местах.

## Маршрут урока

- Соберите минимальный контекст
- Разбейте работу на фазы
- Запишите запрос с критериями
- Откройте готовый pickup-plan.json
- Откройте pickup-plan-check.mjs
- Создайте расхождение и восстановите план
- Один сеанс для исследования
- План должен пережить перезапуск
- Выполните одну безопасную правку
- Снимите результат до и после
- Если агент зациклился или теряет контекст
- Короткое ревью для следующего инженера

## Файлы

- [pickup-plan.json](../pickup-plan.json)
- [pickup-plan-check.mjs](../pickup-plan-check.mjs)
- [tests/pickup-order.spec.js](../tests/pickup-order.spec.js)
- [pickup-ci.mjs](../pickup-ci.mjs)

## Команды из урока

Из корня клона курса.

Проверить план

```text
node pickup-plan-check.mjs
```

В корне palmeka-ai-qa после предыдущей практики.

Проверить сохраненный план

```text
node pickup-plan-check.mjs
```

Посмотреть текущее изменение спеки

```text
git diff -- tests/pickup-order.spec.js
```

Из корня проекта при свободном порте учебного сервера.

Проверить обычный прогон после правки

```text
node pickup-ci.mjs
```

Убедиться, что тест ловит дефект

```text
node pickup-ci.mjs pending
```

Проверить изменения в рабочей папке

```text
git status --short
```
