# От запроса к проверяемому результату

[Открыть урок в PalmekaProCode](https://palmekaprocode.ru/courses/ai-qa/lessons/engineering-first-run)

## Файлы

- [.gitignore](../.gitignore)
- [playwright.config.js](../playwright.config.js)
- [tests/setup-smoke.spec.js](../tests/setup-smoke.spec.js)
- [engineering-first-run.test.mjs](../engineering-first-run.test.mjs)
- [package.json](../package.json)
- [package-lock.json](../package-lock.json)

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

Начните в том же терминале. Выберите одну команду npm по своей системе.

Создать учебную папку

```text
mkdir "$HOME/palmeka-ai-qa"
```

Если папка этого курса уже есть, сразу переходите к следующей команде.

Перейти в папку проекта

```text
cd "$HOME/palmeka-ai-qa"
```

Узнать полный путь к папке

```text
pwd
```

Скопируйте путь для Open Folder в VS Code. На PowerShell он показан под заголовком Path.

Инициализировать локальный репозиторий

```text
git init
```

Для новой папки появится Initialized empty Git repository.

Создать package.json на Mac

```text
npm init -y
```

Создать package.json в PowerShell

```text
npm.cmd init -y
```

Теперь выполняйте команды во встроенном терминале VS Code.

Убедиться, что открыт корень проекта

```text
pwd
```

Последняя часть пути должна быть palmeka-ai-qa.

Убедиться, что оба файла видны Git

```text
git status --short
```

В новом проекте видны ?? .gitignore и ?? package.json. Знаки ?? означают, что Git нашел новые файлы.

Сначала установите Playwright Test, затем Chromium и проверьте версию. На каждом шаге используйте команду для своей системы.

Playwright Test на Mac

```text
npm install --save-dev --save-exact @playwright/test@1.63.0
```

Playwright Test в PowerShell

```text
npm.cmd install --save-dev --save-exact @playwright/test@1.63.0
```

Chromium на Mac

```text
npx playwright install chromium
```

Chromium в PowerShell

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
npx playwright test tests/setup-smoke.spec.js
```

Ожидаем 1 passed.

Штатный прогон в PowerShell

```text
npx.cmd playwright test tests/setup-smoke.spec.js
```

Ожидаем 1 passed.

Подставить дефект на Mac

```text
PICKUP_ACTUAL_STATUS=pending npx playwright test tests/setup-smoke.spec.js
```

Ожидаем 1 failed и сообщение Expected: ready, Received: pending.

Подставить дефект в PowerShell

```text
$env:PICKUP_ACTUAL_STATUS="pending"; npx.cmd playwright test tests/setup-smoke.spec.js; Remove-Item Env:PICKUP_ACTUAL_STATUS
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

Выполните одну команду в корне palmeka-ai-qa. Она сохраняет текущее содержимое файлов в индексе Git. Коммит для упражнения не нужен.

Запомнить текущее содержимое учебных файлов

```text
git add .gitignore package.json package-lock.json playwright.config.js tests/setup-smoke.spec.js
```

Проверяйте в терминале VS Code после ответа агента.

Сравнить учебные файлы с исходным содержимым

```text
git diff --exit-code
```

Если изменений нет, команда ничего не выведет.

Проверить, не появились ли новые файлы

```text
git status --short
```

У подготовленных файлов ожидаем A в первой колонке. Строка с ?? означает новый файл, который еще не добавляли.

Используйте встроенный терминал VS Code с рабочей папкой palmeka-ai-qa. Сначала запустите штатный вариант. Затем выберите одну команду с дефектом для своей системы.

Штатный запуск, обе системы

```text
node --test engineering-first-run.test.mjs
```

Ожидаем 3 пройденных теста.

Проверить дефект на Mac

```text
PICKUP_ACTUAL_STATUS=pending node --test engineering-first-run.test.mjs
```

Ожидаем 2 пройденных теста и 1 падение.

Проверить дефект в PowerShell

```text
$env:PICKUP_ACTUAL_STATUS="pending"; node --test engineering-first-run.test.mjs; Remove-Item Env:PICKUP_ACTUAL_STATUS
```

Ожидаем 2 пройденных теста и 1 падение.
