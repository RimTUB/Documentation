---
id: examples-hello
slug: /examples/hello
title: Привет
description: Минимальный полный модуль RimTUB 2.4.
---

# Привет

1. Создай `plugins/Hello/` с двумя файлами ниже. Сторонних зависимостей нет.
2. Отправь `.hello`. Модуль изменит твоё сообщение на «Привет!».

```text
plugins/Hello/
├── __init__.py
└── manifest.yaml
```

```python title="plugins/Hello/__init__.py" showLineNumbers {5-7}
from utils import *


async def main(app: Client, mod: Module):
    @mod.cmd("hello")
    async def hello(_, msg: M):
        await msg.edit("Привет!")
```

```yaml title="plugins/Hello/manifest.yaml" showLineNumbers
module_name: Hello
version: 1.0.0
native_RimTUB_version: 2.4
available_RimTUB_versions:
  - 2.4
online_check_RimTUB_versions: Off
description: Простая команда приветствия.
author: Ваше имя
sections:
  _:
    commands:
      - names: [hello]
        description: Поздороваться.
```

Описание полей манифеста, необязательных файлов и установки зависимостей — на странице [Структура модуля](/ru/docs/module_structure).
