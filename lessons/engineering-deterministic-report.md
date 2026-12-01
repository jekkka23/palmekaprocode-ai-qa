# От повторяющегося запроса к JavaScript-скрипту

## Цель урока

Перенести однозначную классификацию прогонов из запроса к модели в JavaScript.

## Чему вы научитесь

- Определить результат по фазе и коду завершения из pickup-run.json.
- Проверить повторяемость вывода и обработку неизвестной фазы или неверного типа.

[Открыть урок в PalmekaProCode](https://palmekaprocode.ru/courses/ai-qa/lessons/engineering-deterministic-report)

Откройте тот же клон, который настроили в [первом уроке](engineering-first-run.md). Готовые файлы уже лежат на своих местах.

## Маршрут урока

- Когда нужен обычный код
- Где модель еще пригодится
- Как сравнить два подхода
- Откройте pickup-crystallize.mjs
- Подайте штатный и красный вход
- Проверьте неизвестный формат
- Сначала зафиксируйте входы
- Проверьте повторяемость на одинаковом входе
- Сравните объем оставшейся работы

## Файлы

- [pickup-crystallize.mjs](../pickup-crystallize.mjs)
- [pickup-ci.mjs](../pickup-ci.mjs)

## Команды из урока

Из корня проекта, читая итог после каждого прогона.

Штатный прогон

```text
node pickup-ci.mjs
```

Получить итог

```text
node pickup-crystallize.mjs
```

Контрольное падение

```text
node pickup-ci.mjs pending
```

Получить итог падения

```text
node pickup-crystallize.mjs
```

Из корня проекта с актуальным pickup-run.json.

Получить классификацию

```text
node pickup-crystallize.mjs
```

Следом получить ее на том же входе

```text
node pickup-crystallize.mjs
```
