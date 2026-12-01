# От повторяющегося запроса к JavaScript-скрипту

[Открыть урок в PalmekaProCode](https://palmekaprocode.ru/courses/ai-qa/lessons/engineering-deterministic-report)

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
