# Проверки перед выпуском и итоговый проект

## Цель урока

Собрать итоговый регресс и проверить, что дефект блокирует выпуск.

## Чему вы научитесь

- Подключить в CI проверку границы хранения и автотесты API и UI.
- Воспроизвести два контрольных отказа и объяснить решение о выпуске по результатам прогонов.
- Оформить черновик дефекта с окружением, шагами воспроизведения и ссылкой на отчет.

## Что используем и зачем

В итоговом проекте есть два риска. Граница времени хранения может сдвинуться, а статус заказа может оказаться неправильным. Проверим первое тестом Node.js, второе запуском API и UI, затем посмотрим, как эти команды используются в CI.

[Открыть урок в PalmekaProCode](https://palmekaprocode.ru/courses/ai-qa/lessons/ci-capstone)

Откройте тот же клон, который настроили в [первом уроке](engineering-first-run.md). Готовые файлы уже лежат на своих местах.

## Маршрут урока

- Что получится
- Тесты должны ловить изменение
- Готовим критерий выпуска
- Рабочий пример
- Ожидаемый результат
- Проверьте понимание
- Сборка в GitHub Actions
- Проверьте правило блокировки и подготовьте черновик дефекта
- Сверьте покрытие с рисками
- Проведите учебный выпуск
- Соберите доказательства для наставника

## Файлы

- [unit/pickup-gate.test.js](../unit/pickup-gate.test.js)
- [examples/ci/pickup-qa.yml](../examples/ci/pickup-qa.yml)
- [pickup-ci.js](../pickup-ci.js)
- [test-design.js](../test-design.js)
- [llm-eval.js](../llm-eval.js)
- [examples/ci/README.md](../examples/ci/README.md)
- [unit/helpers/pickup_status.js](../unit/helpers/pickup_status.js)

## Команды из урока

Из корня palmeka-ai-qa. Ручной сервер перед запуском раннера должен быть остановлен.

Запустить тесты границы

```text
node --test unit/pickup-gate.test.js
```

Собрать штатный отчет API и UI

```text
node pickup-ci.js
```

Проверить блокировку по заказу

```text
node pickup-ci.js pending
```

Откройте терминал в папке palmeka-ai-qa. Выполняйте команды сверху вниз.

Проверить штатную границу

```text
node --test unit/pickup-gate.test.js
```

Имитировать ошибку границы в bash или zsh

```text
PICKUP_LIMIT=73 node --test unit/pickup-gate.test.js
```

Имитировать ошибку границы в PowerShell

```text
$env:PICKUP_LIMIT="73"; node --test unit/pickup-gate.test.js; Remove-Item Env:PICKUP_LIMIT
```
