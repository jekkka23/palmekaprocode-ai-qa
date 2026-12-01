# Сервисы, доступы и путь тестового прогона

## Цель урока

Проследить тестовый прогон от требования до артефакта, по которому можно разобрать сбой.

## Чему вы научитесь

- Запустить тесты вместе с учебным стендом одной командой и найти отчет по заказу.
- По фазе, коду выхода и первому падению отличить проблему окружения от нарушения контракта.

[Открыть урок в PalmekaProCode](https://palmekaprocode.ru/courses/ai-qa/lessons/engineering-infrastructure)

Откройте тот же клон, который настроили в [первом уроке](engineering-first-run.md). Готовые файлы уже лежат на своих местах.

## Маршрут урока

- От задачи до артефакта
- Зачем нужны соседние сервисы
- Проверьте доступы руками до подключения агента
- Проверьте файлы в клоне курса
- Откройте pickup-ci.mjs
- Штатный прогон и контрольный дефект
- Отделите сбой среды от дефекта продукта
- Как дать агенту задачу на разбор
- Свяжите результат с требованием
- Что подтверждает каждый сервис
- Сохраните два независимых результата
- Разберите фазу до исправления

## Файлы

- [pickup-ci.mjs](../pickup-ci.mjs)
- [tests/pickup-order.spec.js](../tests/pickup-order.spec.js)

## Команды из урока

Выполните из корня palmeka-ai-qa.

Штатный прогон

```text
node pickup-ci.mjs
```

Ожидаем 2 passed и exitCode 0 в pickup-run.json.

Прогон с дефектом данных

```text
node pickup-ci.mjs pending
```

Ожидаем 2 failed, phase tests и exitCode 1.

Прочитать итоговую запись

```text
node -p "require('./pickup-run.json')"
```

Из корня palmeka-ai-qa. Скопируйте команды в указанном порядке.

Выполнить штатный набор

```text
node pickup-ci.mjs
```

Сохранить штатный результат

```text
node -e "require('node:fs').copyFileSync('pickup-run.json', 'pickup-baseline.json')"
```

Выполнить контрольное падение

```text
node pickup-ci.mjs pending
```

Сохранить результат падения

```text
node -e "require('node:fs').copyFileSync('pickup-run.json', 'pickup-failure.json')"
```
