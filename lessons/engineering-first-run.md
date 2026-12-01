# От запроса к проверяемому результату

## Цель урока

Понять, как из ручной проверки карточки заказа получается первый автотест.

## Чему вы научитесь

- Открыть карточку заказа в тренажере и вручную сравнить ожидаемый и фактический статусы.
- Подготовить учебный проект и запустить готовый тест Playwright.
- Проверить, что тест замечает неправильный статус, и найти расхождение в отчете.
- Объяснить проверку ИИ и сверить предложенные шаги с правилом выдачи.

[Открыть урок в PalmekaProCode](https://palmekaprocode.ru/courses/ai-qa/lessons/engineering-first-run)

Для автотестов используйте один локальный клон. Установка и первый запуск описаны ниже.

В `package.json` указано `"type": "module"`. Поэтому файлы `.js` в учебном проекте поддерживают `import` и `export`.

## Первые две страницы

Заказ № 17 уже собрали. Сотрудник должен увидеть в карточке статус "Готов к выдаче".

1. Откройте тренажер по ссылке в тренировочном поле. Для входа используйте аккаунт с доступом к курсу.
2. Оставьте выбранным вариант "Без ошибки" и нажмите "Открыть карточку заказа". В обоих полях отображается "Готов к выдаче". Нажмите "Совпадает".
3. Выберите вариант "С ошибкой" и снова нажмите "Открыть карточку заказа". Ожидаем "Готов к выдаче", на экране видно "Еще готовится". Нажмите "Есть расхождение".
4. Вернитесь в урок и перейдите на вторую страницу.

В коде "Готов к выдаче" записывается как `ready`, "Еще готовится" как `pending`. Заказ № 17 представлен полем `id` со значением `"17"`. Правило "Выдача готового заказа" в репе называется `ready-for-pickup`.

Спека `tests/setup-smoke/setup-smoke.spec.js` вызывает флоу из `helpers/functions_setup_smoke.js`. На первом шаге Page Object создает карточку в Chromium через `page.setContent`. На втором ассерт из `helpers/assertions.js` сверяет статус с правилом через `toHaveText("ready")`. ИИ можно попросить найти эту строку и объяснить, почему тест проходит с `ready` и падает с `pending`. Сверьте ответ с кодом и отчетом Playwright.

LLM - языковая модель, которая получает вопрос и доступный ей контекст и генерирует ответ по токенам. Промпт - инструкция для модели. Укажите задачу, файлы, формат ответа и допустимые действия. Для первого запроса приложите спеку, флоу и ассерт. Попросите назвать `toHaveText`, ожидание `ready` и результат при `ready` и `pending`. Если у модели нет файла, она должна указать, какого контекста не хватает.

В Cline выберите Plan. С помощью `@` добавьте три файла из списка ниже, затем отправьте запрос со страницы про локальную модель. Сравните ответ с двумя отчетами. Если подключение к модели пока не работает, переходите к упражнению на Node.js.

```text
Use the attached spec, flow and assertions.js to identify the matcher and its expected text. Do not edit files or run commands.
Rule ready-for-pickup: an order can be picked up only when it is ready.
There are two separate runs of the same test. In the first run the displayed status is ready. In the second run it is pending. For each run compare the displayed status with the same expected text.
If an attachment is missing, reply with its name. Otherwise fill in all three lines below:
Assertion: <matcher> expects <text>
ready: <PASS or FAIL>
pending: <PASS or FAIL>
```

Сверьте три факта в ответе, даже если модель оформила его списком. Метод `toHaveText` ожидает `ready`. При `ready` тест проходит, при `pending` падает.

[Проверка готовности заказа](https://palmekaprocode.ru/practice/pickup-order-practice) · [От ручной проверки к автотесту](https://palmekaprocode.ru/courses/ai-qa/lessons/engineering-first-run?page=2)

## Маршрут урока

- С чего начинается курс
- Когда заказ можно выдать
- Зачем в этом уроке ИИ
- Как ручная проверка становится автотестом
- Зачем запускать один тест дважды
- Что такое LLM и как составить промпт
- 1. Установите VS Code, Node.js и Git
- 2. Склонируйте репозиторий курса
- 3. Откройте готовые файлы в VS Code
- 1. Установите зависимости и Chromium
- 2. Разберите готовый playwright.config.js
- 3. Откройте и запустите первый тест
- 1. Запустите Ollama и получите первый ответ модели
- 2. Подключите Ollama к VS Code через Cline
- 3. Дайте агенту первую задачу по QA
- Рабочий пример
- Что увидеть в терминале
- Проверьте понимание
- Какие метрики нужны до смены модели
- Что переносим в CI, отчеты и ревью
- Короткая памятка на рабочую задачу
- Найдите три факта до первого запроса
- Проведите приемку по двум результатам
- Что поручить дальше

## Файлы

- [.gitignore](../.gitignore)
- [playwright.config.js](../playwright.config.js)
- [tests/setup-smoke/setup-smoke.spec.js](../tests/setup-smoke/setup-smoke.spec.js)
- [unit/engineering-first-run.test.js](../unit/engineering-first-run.test.js)
- [package.json](../package.json)
- [package-lock.json](../package-lock.json)
- [tests/setup-smoke/pages/setup_smoke_page.js](../tests/setup-smoke/pages/setup_smoke_page.js)
- [tests/setup-smoke/helpers/functions_setup_smoke.js](../tests/setup-smoke/helpers/functions_setup_smoke.js)
- [tests/setup-smoke/helpers/assertions.js](../tests/setup-smoke/helpers/assertions.js)
- [unit/helpers/verify_order.js](../unit/helpers/verify_order.js)

## Команды из урока

Введите команды в Terminal на Mac или в PowerShell на Windows. Для Windows в уроке используются npm.cmd и npx.cmd, которые запускаются и при ограничении PowerShell на выполнение .ps1.

Node.js, обе системы

```text
node --version
```

Ожидаем v22 с номером установленной версии, например v22.22.0.

npm на Mac

```text
npm --version
```

Ожидаем номер версии.

npm в PowerShell

```text
npm.cmd --version
```

Ожидаем номер версии.

Git, обе системы

```text
git --version
```

Ожидаем строку, начинающуюся с git version.

Установить инструменты Git, только если Git недоступен на Mac

```text
xcode-select --install
```

После установки повторите git --version.

Выполните первую команду, затем выберите одну пару команд для клонирования и перехода.

Перейти в домашний каталог

```text
cd "$HOME"
```

Склонировать проект

```text
git clone https://github.com/jekkka23/palmekaprocode-ai-qa.git palmeka-ai-qa
```

Перейти в основную папку проекта

```text
cd palmeka-ai-qa
```

Склонировать в другую папку, если основная занята

```text
git clone https://github.com/jekkka23/palmekaprocode-ai-qa.git palmeka-ai-qa-course
```

Перейти в альтернативную папку

```text
cd palmeka-ai-qa-course
```

Узнать полный путь к папке

```text
pwd
```

Скопируйте путь для Open Folder в VS Code. В PowerShell он показан под заголовком Path.

Выполните команды во встроенном терминале VS Code.

Проверить адрес репозитория

```text
git remote get-url origin
```

В адресе должен быть jekkka23/palmekaprocode-ai-qa.

Проверить состояние файлов

```text
git status --short
```

У свежей копии вывод пустой.

Из папки проекта. На каждом шаге выберите команду для своей системы.

Установить зависимости на Mac

```text
npm ci
```

Установить зависимости в PowerShell

```text
npm.cmd ci
```

Установить Chromium на Mac

```text
npx playwright install chromium
```

Установить Chromium в PowerShell

```text
npx.cmd playwright install chromium
```

Проверить версию на Mac

```text
npx playwright --version
```

Ожидаем Version 1.63.0.

Проверить версию в PowerShell

```text
npx.cmd playwright --version
```

Ожидаем Version 1.63.0.

В терминале VS Code выполните штатный прогон, прогон с дефектом и открытие отчета. В каждой паре выберите команду только для своей системы.

Если видите No tests found, проверьте рабочую папку, путь и расширение файла. Если Playwright сообщает об отсутствующем браузере, повторите установку Chromium со шага 1.

Штатный прогон на Mac

```text
npx playwright test tests/setup-smoke/setup-smoke.spec.js
```

Ожидаем 1 passed.

Штатный прогон в PowerShell

```text
npx.cmd playwright test tests/setup-smoke/setup-smoke.spec.js
```

Ожидаем 1 passed.

Подставить дефект на Mac

```text
PICKUP_ACTUAL_STATUS=pending npx playwright test tests/setup-smoke/setup-smoke.spec.js
```

Ожидаем `1 failed` и сообщение "Заказ должен быть готов к выдаче". В отчете откройте тест "Сотрудник видит, что заказ готов к выдаче" и найдите `Expected: ready` и `Received: pending`.

Подставить дефект в PowerShell

```text
$env:PICKUP_ACTUAL_STATUS="pending"; npx.cmd playwright test tests/setup-smoke/setup-smoke.spec.js; Remove-Item Env:PICKUP_ACTUAL_STATUS
```

Ожидаем то же падение. Последняя часть команды убирает подмену для следующих запусков.

Открыть отчет на Mac

```text
npx playwright show-report
```

Открыть отчет в PowerShell

```text
npx.cmd playwright show-report
```

После запуска приложения выполните list, pull и run. Все три команды одинаковы на macOS и Windows.

Запустить сервер при установке только консольной версии

```text
ollama serve
```

Только если приложение не запущено. Оставьте сервер открытым в отдельном терминале.

Проверить, что Ollama отвечает

```text
ollama list
```

Должны появиться заголовки NAME, ID, SIZE и MODIFIED.

Скачать модель

```text
ollama pull llama3.2
```

Дождитесь завершения загрузки и строки success.

Получить первый ответ

```text
ollama run llama3.2 "The order can be picked up. Output only its status: ready."
```

Ожидаем ready. Регистр или оформление ответа могут отличаться.

Выполните одну команду в корне palmeka-ai-qa. В свежем клоне вывод будет пустым. Если у вас есть свои изменения, запомните их перед запросом.

Посмотреть исходное состояние

```text
git status --short
```

Проверяйте в терминале VS Code после ответа агента.

Сравнить учебные файлы с исходным содержимым

```text
git diff HEAD --exit-code
```

Если изменений нет, команда ничего не выведет.

Проверить, не появились ли новые файлы

```text
git status --short
```

В свежем клоне ожидаем пустой вывод. Если свои изменения уже были, сравните с исходным выводом.

Используйте встроенный терминал VS Code с рабочей папкой palmeka-ai-qa. Сначала запустите штатный вариант. Затем выберите одну команду с дефектом для своей системы.

Штатный запуск, обе системы

```text
node --test unit/engineering-first-run.test.js
```

Ожидаем 3 пройденных теста.

Проверить дефект на Mac

```text
PICKUP_ACTUAL_STATUS=pending node --test unit/engineering-first-run.test.js
```

Ожидаем 2 пройденных теста и 1 падение.

Проверить дефект в PowerShell

```text
$env:PICKUP_ACTUAL_STATUS="pending"; node --test unit/engineering-first-run.test.js; Remove-Item Env:PICKUP_ACTUAL_STATUS
```

Ожидаем 2 пройденных теста и 1 падение.
