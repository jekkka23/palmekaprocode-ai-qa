# Один тестовый запуск в GitHub Actions, GitLab CI и Jenkins

Перенесем локальный раннер в три конфигурации CI. Проследим, где задается образ, как сохраняется отчет и как один прогон связан с Allure TestOps.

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
