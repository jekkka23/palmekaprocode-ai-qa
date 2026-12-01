# Агент в проекте. Контекст, план и приемка

## Цель урока

Довести небольшую правку агента от согласованного плана до проверяемого результата.

## Чему вы научитесь

- Передать агенту правило, нужный файл и границы правки, затем проверить сохраненный план.
- Продолжить выполнение в новом диалоге, передав только согласованный план и нужные файлы.
- Проверить дифф и двумя прогонами подтвердить, что тест по-прежнему ловит дефект.

## Что используем и зачем

У нас есть готовая спека для заказа № 17 и рабочая команда запуска. Агенту дадим небольшое изменение текста шага. Сначала он предложит план в pickup-plan.json, а отдельный скрипт проверит, сохранились ли нужный файл, ожидание и обе команды прогона.

[Открыть урок в PalmekaProCode](https://palmekaprocode.ru/courses/ai-qa/lessons/engineering-agent-project)

Откройте тот же клон, который настроили в [первом уроке](engineering-first-run.md). Готовые файлы уже лежат на своих местах.

## Маршрут урока

- Соберите минимальный контекст
- Разбейте работу на фазы
- Запишите запрос с критериями
- Откройте готовый pickup-plan.json
- Откройте pickup-plan-check.js
- Создайте расхождение и восстановите план
- Один сеанс для исследования
- План должен пережить перезапуск
- Выполните одну безопасную правку
- Снимите результат до и после
- Если агент зациклился или теряет контекст
- Короткое ревью для следующего инженера

## Файлы

- [pickup-plan.json](../pickup-plan.json)
- [pickup-plan-check.js](../pickup-plan-check.js)
- [tests/pickup-order/pickup-order.spec.js](../tests/pickup-order/pickup-order.spec.js)
- [tests/pickup-order/helpers/functions_pickup_order_ui.js](../tests/pickup-order/helpers/functions_pickup_order_ui.js)
- [pickup-ci.js](../pickup-ci.js)
- [Правило выдачи](../docs/knowledge/pickup-contract.md)
- [tests/pickup-order/helpers/functions_pickup_order_api.js](../tests/pickup-order/helpers/functions_pickup_order_api.js)
- [tests/pickup-order/helpers/assertions.js](../tests/pickup-order/helpers/assertions.js)

## Команды из урока

Из корня клона курса.

Проверить план

```text
node pickup-plan-check.js
```

В корне palmeka-ai-qa после предыдущей практики.

Проверить сохраненный план

```text
node pickup-plan-check.js
```

Посмотреть текущее изменение UI-флоу

```text
git diff -- tests/pickup-order/helpers/functions_pickup_order_ui.js
```

Из корня проекта при свободном порте учебного сервера.

Проверить обычный прогон после правки

```text
node pickup-ci.js
```

Убедиться, что тест ловит дефект

```text
node pickup-ci.js pending
```

Проверить изменения в рабочей папке

```text
git status --short
```
