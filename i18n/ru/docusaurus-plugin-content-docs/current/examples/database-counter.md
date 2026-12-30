---
id: examples-database-counter
slug: /examples/database-counter
title: Постоянный счётчик
description: Сохрани счётчик в базе модуля между перезапусками.
---

# Постоянный счётчик

Сохрани счётчик в базе модуля между перезапусками.

1. Создай два файла ниже.
2. Вызови .count дважды, перезапусти RimTUB и повтори команду. Счёт продолжится.
3. Вызови .resetcount, чтобы удалить сохранённое значение.

## Структура файлов

```text
plugins/PersistentCounter/
├── __init__.py
└── manifest.yaml
```

## Код модуля

```python title="plugins/PersistentCounter/__init__.py" showLineNumbers {8}
from utils import *

async def main(app: Client, mod: Module):
    @mod.cmd("count")
    async def count(_, msg: M):
        # db сохраняет данные для этого модуля и аккаунта.
        value = await mod.db.get("count", 0) + 1
        await mod.db.set("count", value)
        await msg.edit(f"Счёт: {value}")

    @mod.cmd("resetcount")
    async def reset_count(_, msg: M):
        await mod.db.remove("count")
        await msg.edit("Счёт сброшен")
```

## Манифест

```yaml title="plugins/PersistentCounter/manifest.yaml" showLineNumbers
module_name: PersistentCounter
version: 1.0.0

native_RimTUB_version: 2.4
available_RimTUB_versions:
  - 2.4
online_check_RimTUB_versions: Off

description: Сохрани счётчик в базе модуля между перезапусками.
author: Ваше имя

sections:
  _:
    commands:
      - names: [count]
        description: Увеличить и показать счётчик.
      - names: [resetcount]
        description: Сбросить счётчик.
```

Используй db для значений, которые должны пережить перезапуск. В примере временного хранилища показано обратное поведение.

## Как это работает

- get читает сохранённое значение или 0 при первом вызове.
- set записывает увеличенное значение в постоянное хранилище.
- remove удаляет ключ, и следующий счёт начинается заново.

