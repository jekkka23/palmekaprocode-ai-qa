# Перед первым проектом. Проверяем готовность

## Цель урока

Убедиться, что проект готов к работе, и понять, где искать ошибку установки.

## Чему вы научитесь

- Проверить из терминала версию Node.js и наличие нужных файлов в клоне.
- Воспроизвести пропуск файла и подтвердить, что проект снова готов после восстановления.

[Открыть урок в PalmekaProCode](https://palmekaprocode.ru/courses/ai-qa/lessons/engineering-readiness)

Откройте тот же клон, который настроили в [первом уроке](engineering-first-run.md). Готовые файлы уже лежат на своих местах.

## Маршрут урока

- Как проходить курс
- Проверяем результат установки
- Проверяем рабочую папку
- Откройте readiness.mjs
- Проверьте себя
- Контрольный пример с пропуском
- Проверьте среду заново
- Восстановите один отсутствующий артефакт
- Разделите готовность по этапам

## Файлы

- [readiness.mjs](../readiness.mjs)
- [playwright.config.js](../playwright.config.js)
- [tests/setup-smoke.spec.js](../tests/setup-smoke.spec.js)

## Команды из урока

Используйте терминал VS Code в palmeka-ai-qa.

Узнать папку

```text
pwd
```

Проверить Node.js

```text
node --version
```

Из корня проекта.

Проверить готовность

```text
node readiness.mjs
```

Повторить первый Node.js-тест

```text
node --test engineering-first-run.test.mjs
```

Из корня клона курса.

Определить текущий каталог

```text
pwd
```

Проверить Node.js

```text
node --version
```

Проверить установленные файлы

```text
node readiness.mjs
```

Проверить установленный раннер

```text
npx --no-install playwright --version
```
