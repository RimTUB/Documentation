---
id: examples-filtered-handler
slug: /examples/filtered-handler
title: Обработчик с фильтром
description: Обрабатывай только текст в Избранном.
---

# Обработчик с фильтром

Обрабатывай только текст в Избранном.

1. Создай два файла ниже.
2. Отправь текст в Избранное и проверь лог RimTUB. Другие чаты игнорируются.
3. Укажи группу обработчика модуля, чтобы RimTUB удалил его при перезагрузке.

## Структура файлов

```text
plugins/SavedMessagesLog/
├── __init__.py
└── manifest.yaml
```

## Код модуля

```python title="plugins/SavedMessagesLog/__init__.py" showLineNumbers {7}
from pyrogram import filters
from utils import *

async def main(app: Client, mod: Module):
    # Это не команда, поэтому нужен обработчик Kurigram с фильтром.
    @app.on_message(
        filters.chat(app.me.id) & filters.text,
        group=mod.get_group(),
    )
    async def log_saved_message(_, msg: M):
        mod.logger.info("Текст из Избранного: %s", msg.text)
```

## Манифест

```yaml title="plugins/SavedMessagesLog/manifest.yaml" showLineNumbers
module_name: SavedMessagesLog
version: 1.0.0

native_RimTUB_version: 2.4
available_RimTUB_versions:
  - 2.4
online_check_RimTUB_versions: Off

description: Обрабатывай только текст в Избранном.
author: Ваше имя

sections:
  _:
    features:
      - title: Логирование Избранного
        description: Пишет текст из Избранного в лог.
```

Для команды используй mod.cmd. Фильтр не допускает срабатывания в других чатах.

## Как это работает

- Фильтр ограничивает события по чату и типу.
- mod.get_group относит обработчик к этому модулю.
- Обработчик пишет подходящий текст в лог и не отвечает сообщением.

