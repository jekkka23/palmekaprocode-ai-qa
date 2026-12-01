# Выбор стека и запуск учебного сервиса

[Открыть урок в PalmekaProCode](https://palmekaprocode.ru/courses/ai-qa/lessons/engineering-stack)

## Файлы

- [pickup-stack.html](../pickup-stack.html)
- [pickup-stack-server.mjs](../pickup-stack-server.mjs)
- [pickup-contract-check.mjs](../pickup-contract-check.mjs)

## Команды из урока

Откройте Terminal, New Terminal во вкладке VS Code с проектом palmeka-ai-qa.

Проверить папку

```text
pwd
```

Путь должен заканчиваться на palmeka-ai-qa.

Проверить Node.js

```text
node --version
```

В первом уроке ставили Node.js 22 LTS. Используйте тот же терминал и версию.

Узнать объем памяти

```text
node -e "const os = require('node:os'); console.log((os.totalmem() / 2 ** 30).toFixed(1) + ' GiB RAM')"
```

Вывод показывает общий объем, одинаковая команда для macOS и Windows.

Проверить место на диске на Mac

```text
df -h .
```

Смотрите колонку Avail для диска, где находится проект.

Проверить место на дисках в PowerShell

```text
Get-PSDrive -PSProvider FileSystem
```

Смотрите колонку Free (GB) для нужного диска.

Из корня palmeka-ai-qa выполните одну команду.

Установить PGlite на Mac

```text
npm install --save-exact @electric-sql/pglite@0.6.1
```

Установить PGlite в PowerShell

```text
npm.cmd install --save-exact @electric-sql/pglite@0.6.1
```

Команда одинаковая на Mac и Windows. Выполняйте ее в корне palmeka-ai-qa.

Запустить сервер

```text
node pickup-stack-server.mjs
```

Ожидаем Сервис запущен на http://127.0.0.1:43863.

В новом терминале выполните по одной команде для своего компьютера в каждой паре.

Известный заказ на Mac

```text
curl -i http://127.0.0.1:43863/api/orders/P-17
```

Известный заказ в PowerShell

```text
curl.exe -i http://127.0.0.1:43863/api/orders/P-17
```

Неизвестный заказ на Mac

```text
curl -i http://127.0.0.1:43863/api/orders/P-999
```

Неизвестный заказ в PowerShell

```text
curl.exe -i http://127.0.0.1:43863/api/orders/P-999
```

Из первого терминала запускайте только один экземпляр сервера за раз.

Воспроизвести статус pending в API

```text
node pickup-stack-server.mjs pending
```

Вернуть обычный запуск

```text
node pickup-stack-server.mjs
```

Во втором терминале из корня проекта после запуска сервера.

Проверить два ответа API

```text
node pickup-contract-check.mjs
```

В первом терминале. Останавливайте предыдущий сервер через Ctrl+C до нового запуска.

Запустить контрольный дефект данных

```text
node pickup-stack-server.mjs pending
```

Вернуть готовый заказ

```text
node pickup-stack-server.mjs
```
