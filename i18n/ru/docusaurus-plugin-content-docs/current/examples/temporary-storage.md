---
id: examples-temporary-storage
slug: /examples/temporary-storage
title: Временное хранилище
description: Храни счётчик в RAM, который сбрасывается при перезапуске.
---

# Временное хранилище

Храни счётчик в RAM, который сбрасывается при перезапуске.

1. Создай два файла ниже.
2. Вызови .sessioncount дважды. Во второй раз увидишь 2.
3. Перезапусти RimTUB и вызови команду снова: счёт начнётся с 1.

## Структура файлов

```text
plugins/SessionCounter/
├── __init__.py
└── manifest.yaml
```

## Код модуля

```python title="plugins/SessionCounter/__init__.py" showLineNumbers {8}
from utils import *

async def main(app: Client, mod: Module):
    @mod.cmd("sessioncount")
    async def session_count(_, msg: M):
        # st живёт в RAM и не переживает перезапуск.
        value = mod.st.get("count", 0) + 1
        mod.st.set("count", value)
        await msg.edit(f"В этой сессии: {value}")
```

## Манифест

```yaml title="plugins/SessionCounter/manifest.yaml" showLineNumbers
module_name: SessionCounter
version: 1.0.0

native_RimTUB_version: 2.4
available_RimTUB_versions:
  - 2.4
online_check_RimTUB_versions: Off

description: Храни счётчик в RAM, который сбрасывается при перезапуске.
author: Ваше имя

sections:
  _:
    commands:
      - names: [sessioncount]
        description: Показать временный счётчик.
```

Выбирай st для временных объектов, а db — для постоянных настроек и счётчиков.

## Как это работает

- get возвращает 0, если ключа ещё нет.
- set обновляет значение в памяти.
- Перезапуск RimTUB очищает st, в отличие от базы данных.

