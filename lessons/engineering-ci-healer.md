# Агент в CI. Диагностика и проверка предложенной правки

[Открыть урок в PalmekaProCode](https://palmekaprocode.ru/courses/ai-qa/lessons/engineering-ci-healer)

## Файлы

- [pickup-healer-review.mjs](../pickup-healer-review.mjs)
- [pickup-ci.mjs](../pickup-ci.mjs)

## Команды из урока

Выполняйте в корне проекта, читая результат после каждого прогона.

Запустить штатный набор

```text
node pickup-ci.mjs
```

Разобрать последний результат

```text
node pickup-healer-review.mjs
```

Воспроизвести дефект продукта

```text
node pickup-ci.mjs pending
```

Разобрать контрольное падение

```text
node pickup-healer-review.mjs
```
