# Один тестовый запуск в GitHub Actions, GitLab CI и Jenkins

## Цель урока

Перенести один тестовый запуск в CI и сохранить доказательства при падении.

## Чему вы научитесь

- Разобрать запуск одной команды в GitHub Actions, GitLab CI и Jenkins.
- Найти артефакт красного прогона и связать его с джобой, коммитом и отчетом.
- Определить, какие исходные файлы отчета передавать в Allure TestOps.

[Открыть урок в PalmekaProCode](https://palmekaprocode.ru/courses/ai-qa/lessons/engineering-ci-platforms)

Откройте тот же клон, который настроили в [первом уроке](engineering-first-run.md). Готовые файлы уже лежат на своих местах.

## Маршрут урока

- Подготовьте один и тот же контракт запуска
- GitHub Actions
- Проверьте контрольное падение
- GitLab CI
- Jenkins
- Свяжите прогон с Allure TestOps
- Граница запуска остается на раннере
- Проверьте зеленый и красный случаи по одному шаблону
- От HTML к Allure TestOps

## Файлы

- [examples/ci/pickup-ci.yml](../examples/ci/pickup-ci.yml)
- [examples/ci/gitlab-ci.yml](../examples/ci/gitlab-ci.yml)
- [examples/ci/Jenkinsfile](../examples/ci/Jenkinsfile)
- [pickup-ci.mjs](../pickup-ci.mjs)
- [examples/ci/README.md](../examples/ci/README.md)

## Команды из урока

Откройте корень своего проекта.

Единая команда

```text
node pickup-ci.mjs
```
