---
id: examples-duration
slug: /examples/duration
title: Модуль с зависимостью
description: Полный пример RimTUB 2.4 с requirements.txt и check_requirements.
---

# Модуль с зависимостью

1. Создай `plugins/Duration/` с тремя файлами ниже.
2. Отправь `.duration 2m`, чтобы перевести длительность в секунды.
3. Если меняешь пакет, обнови и `requirements.txt`, и `check_requirements`.

```python title="plugins/Duration/__init__.py" showLineNumbers {7,13}
from utils import *


async def main(app: Client, mod: Module):
    @mod.cmd("duration")
    async def duration(_, msg: M):
        from pytimeparse2 import parse

        parts = msg.text.split(maxsplit=1)
        if len(parts) != 2:
            await msg.edit("Использование: .duration 2m")
            return
        seconds = parse(parts[1])
        if seconds is None:
            await msg.edit("Неверная длительность")
            return
        await msg.edit(f"{seconds} секунд")
```

```yaml title="plugins/Duration/manifest.yaml" showLineNumbers {16-17}
module_name: Duration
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
      - names: [duration]
        arguments:
          - {text: длительность, req: Yes}
        description: Перевести длительность в секунды.
check_requirements: |
  import pytimeparse2
```

```text title="plugins/Duration/requirements.txt"
pytimeparse2>=1.7.1,<2
```

RimTUB проверяет импорт до установки пакета. Все зависимости модуля держи в этом файле, а не в корневом `requirements.txt` RimTUB. Описание всех файлов и полей — на странице [Структура модуля](/ru/docs/module_structure).
