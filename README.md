# Учебный проект PalmekaProCode

Готовые примеры курса "AI в автоматизации тестирования". В проекте есть Node.js, Playwright и учебный пункт выдачи с HTTP API и PostgreSQL в процессе. [Оглавление](LESSONS.md) ведет к командам, исходникам и соответствующим урокам школы.

## Быстрый запуск

Установите Node.js 22 или новее и Git. Клонируйте проект один раз. Откройте в VS Code папку palmeka-ai-qa. Для следующих занятий используйте эту же копию.

```text
git clone https://github.com/jekkka23/palmekaprocode-ai-qa.git palmeka-ai-qa
cd palmeka-ai-qa
npm ci
npx playwright install chromium
npm test
```

В PowerShell при блокировке npm.ps1 и npx.ps1 используйте npm.cmd и npx.cmd. На Linux установите системные зависимости Chromium через npx playwright install --with-deps chromium.

Файлы из блоков кода уже есть в репозитории. Открывайте их по путям из текущего урока. Для домашней работы изменяйте свою копию.

Для ручного исследования приложения запустите npm start и откройте http://127.0.0.1:43863. Перед npm test или npm run test:pickup остановите ручной сервер через Ctrl+C. Раннер сам поднимет свой процесс на том же порту.

## Как устроены тесты

В файлах .js используется import и export. Режим ES-модулей задан в package.json.

- В tests/<тема> спека запускает независимые проверки. Откройте helpers/functions_*.js, чтобы увидеть шаги в test.step.
- В pages лежат локаторы и действия, в helpers/assertions.js - проверки результата. Настройки подготовки хранятся рядом с флоу.
- В unit лежат проверки JavaScript, которые запускает node --test.

## Результаты и контрольное падение

npm run test:pickup проверяет API и UI заказа. npm run test:pickup:negative подставляет pending и должен завершиться ошибкой. Откройте отчет из playwright-report и метаданные pickup-run.json. Отчет обновляется после нового запуска, поэтому фиксируйте нужные артефакты сразу.

Для локального анализа графа инструментов запустите node mcp-qa.js. Для поиска по требованиям запустите node pickup-rag-vector.js fixture pickup. Фикстуры и стандартный npm test работают без аккаунта провайдера. Живые вызовы через Ollama и внешние API описаны в соответствующих уроках.

Готовые примеры конфигураций CI лежат в [examples/ci](examples/ci/README.md). Домашние задания и объяснения остаются на странице урока.
