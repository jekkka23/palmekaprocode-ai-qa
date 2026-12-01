# Где запускать модели. Локальная и облачная инфраструктура

## Цель урока

Выбирать, где запускать модель, с учетом доступности, данных и бюджета.

## Чему вы научитесь

- Проверить локальный и облачный маршруты на готовых профилях.
- Остановить запрос, если разрешенный маршрут недоступен или оценка превышает бюджет.

[Открыть урок в PalmekaProCode](https://palmekaprocode.ru/courses/ai-qa/lessons/engineering-model-infrastructure)

Откройте тот же клон, который настроили в [первом уроке](engineering-first-run.md). Готовые файлы уже лежат на своих местах.

## Маршрут урока

- Планируйте ресурсы вокруг задачи
- Разделите политику и клиент
- Сравните результат в одинаковых условиях
- Откройте pickup-placement.mjs
- Проверьте три ветки
- Проверьте один разрешенный маршрут
- Выберите профиль среды
- Разберите переходы при сбое
- Сравните результаты на одинаковых входах

## Файлы

- [pickup-placement.mjs](../pickup-placement.mjs)
- [ollama-check.mjs](../ollama-check.mjs)
- [pickup-provider.mjs](../pickup-provider.mjs)

## Команды из урока

Из корня palmeka-ai-qa.

Задача с локальными данными

```text
node pickup-placement.mjs private
```

Доступный облачный вариант

```text
node pickup-placement.mjs routine
```

Отказ при превышении бюджета

```text
node pickup-placement.mjs overBudget
```

Из корня palmeka-ai-qa.

Доступность локальной модели

```text
node ollama-check.mjs
```

Контроль совместимого ответа

```text
node pickup-provider.mjs groq fixture
```
