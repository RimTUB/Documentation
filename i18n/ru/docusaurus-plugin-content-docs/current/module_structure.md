---
id: module_structure
slug: /module_structure
title: Структура модуля
description: Модуль в проекте - это папка с python файлами в директории plugins.
---

# Структура модуля

Модуль в проекте - это папка с python файлами в директории `plugins`.  
Папка модуля - это твое маленькое государство. В нем можешь делать все что угодно, распределяй свой код на файлы сколько тебе надо. Нужны какие-то дополнительные файлы - загружай! Надо где-то что-то хранить - создавай там свое хранилище! Главное укажи что нужно передавать, а что нет в [`.rimtubignore`](#rimtubignore)

:::info
- Папку следует называть в **CamelCase**. Например, `ExampleModule`.
- Название модуля должно отображать его функционал. Например, `PythonRunner`, `TimeTools`, `Terminal`.
- Смешные созвучные названия приветствуются. Например, `Carbonara` (от Carbon).
:::

Сначала создай папку. Потом добавь обязательные `__init__.py` и `manifest.yaml`. `requirements.txt` нужен только для сторонних пакетов.

```text
plugins/
└── ExampleModule/
    ├── __init__.py       # обязательно: код модуля
    ├── manifest.yaml     # обязательно: описание модуля
    ├── requirements.txt  # если нужны сторонние пакеты
    └── .rimtubignore     # если нужно исключить файлы при отправке
```

Этот полный пример переводит длительность вида `2m` в секунды. Он использует `pytimeparse2` — пакет, который также применяет встроенный модуль Calculator.

<!-- id:__init__py -->

## `__init__.py`

Главный файл модуля. В нем обязательно должна быть функция `main(app, mod)`, в которой объявляются хендлеры. Необязательные тяжёлые пакеты импортируй внутри использующей их команды.

```python title="plugins/ExampleModule/__init__.py" showLineNumbers
from utils import *


async def main(app: Client, mod: Module):
    @mod.cmd("seconds")
    async def seconds(_, msg: M):
        from pytimeparse2 import parse

        parts = msg.text.split(maxsplit=1)
        if len(parts) != 2:
            await msg.edit("Использование: .seconds 2m")
            return

        value = parse(parts[1])
        if value is None:
            await msg.edit("Неверная длительность")
            return
        await msg.edit(f"{value} секунд")
```

<!-- id:manifestyaml -->

## `manifest.yaml`

Все техническая информация о модуле.  
В этом файле хранится вся информация о модуле: версия, автор, разработчик, зависимости, хелплист и т.д.

1. Укажи в `module_name` точное название папки и выбери собственную `version` модуля.
2. Заполни `native_RimTUB_version`, `available_RimTUB_versions` и `online_check_RimTUB_versions`, как показано ниже. Эти поля зарезервированы для будущего использования и пока почти ни на что не влияют, но мы советуем указывать их в манифесте.
3. Заполни `description`, `author` и `sections`. Поле `sections` формирует Хелплист модуля: добавь команды и возможности, которые пользователь должен увидеть в `.help`. Названия команд в `sections` должны совпадать с `@mod.cmd`. Подробнее о секциях, аргументах и возможностях — в [Хелплисте](/ru/docs/helplist#sections).
4. Если нужны сторонние библиотеки, добавь `check_requirements`, как в примере ниже.

```yaml title="plugins/ExampleModule/manifest.yaml" showLineNumbers
module_name: ExampleModule
version: 1.0.0

native_RimTUB_version: 2.4
available_RimTUB_versions:
  - 2.4
online_check_RimTUB_versions: Off

description: Переводит длительность в секунды.
author: Ваше имя

sections:
  _:
    commands:
      - names: [seconds]
        arguments:
          - {text: длительность, req: Yes}
        description: Перевести длительность вида 2m в секунды.

check_requirements: |
  import pytimeparse2
```

Эти три поля пока не дают надёжной проверки совместимости. Не считай их наличие доказательством того, что модуль работает с указанной версией: проверь модуль самостоятельно. Исходные поля `description`, `author` и `sections` сохранили смысл; `sections` регистрирует записи Хелплиста.

<span id="manifest-yaml--requirements"></span>

## `requirements.txt` и проверка зависимостей

1. Создай `requirements.txt` внутри папки модуля, а не в корне RimTUB. Запиши каждый сторонний пакет отдельной строкой. Без необходимости не закрепляй одну точную версию:

```text title="plugins/ExampleModule/requirements.txt"
pytimeparse2>=1.7.1,<2
```

2. Добавь `check_requirements` в `manifest.yaml`, если хочешь пропускать установку уже доступного пакета. Напиши **самостоятельный код Python**: обычно достаточно `import package`. Если нужна определённая версия или возможность библиотеки, добавь проверку через `assert`. Имя Python-модуля может отличаться от имени пакета для установки: например, пакет `Pillow` импортируется как `PIL`.
3. RimTUB запускает этот код в отдельном процессе, **если у модуля есть `requirements.txt`**. Код завершился с кодом 0 — зависимости готовы и установка пропускается. Ошибка импорта, неуспешный `assert` или другой ненулевой код — RimTUB устанавливает пакеты из файла. Без `check_requirements` файл устанавливается при загрузке модуля. Сам код проверки ничего не устанавливает; не выполняй в нём сетевых запросов и других побочных действий.
4. Не добавляй старый словарь `requirements:` в новый манифест. Он ещё работает при отсутствии отдельного файла, но устарел и вызывает предупреждение.

Если в файле несколько пакетов, импортируй в `check_requirements` **каждый** из них. Неуспешная проверка приводит к установке всего `requirements.txt`, а не только отсутствующего пакета. В текстовом файле пиши спецификации вроде `Pillow>=13,<14`, а в манифесте — код Python вроде `from PIL import Image`. Не помещай команды `pip install` внутрь проверки.

Если модуль использует только RimTUB и стандартную библиотеку Python, не создавайте `requirements.txt` и не добавляйте `check_requirements`.

<!-- id:rimtubignore -->

## `.rimtubignore`

Файл `.rimtubignore` используется в модуле для указания файлов и директорий, которые должны быть проигнорированы при отправке модуля (командой `.sm`, например). Это аналогично файлу `.gitignore` в Git, который исключает определённые файлы или папки из версионного контроля.

Подробнее про такие файлы можно узнать [тут](https://git-scm.com/docs/gitignore). Создай файл при необходимости и перечисли исключаемые пути:

```gitignore title="plugins/ExampleModule/.rimtubignore"
*.log
tmp/
config/secrets.json
```

Приёмы ленивого импорта и обработки файлов находятся на странице [Оптимизация модулей](/ru/docs/optimization).
