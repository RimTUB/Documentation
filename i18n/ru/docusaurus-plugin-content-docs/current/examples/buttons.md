---
id: examples-buttons
slug: /examples/buttons
title: Пример кнопок
description: Полный модуль RimTUB 2.4 с inline-кнопкой и обработчиком нажатия.
---

# Пример кнопок

1. Создай `plugins/ButtonsExample/` с двумя файлами ниже. Сторонних пакетов и `requirements.txt` не нужно.
2. Отправь `.butest`, чтобы открыть inline-кнопку.
3. Нажми кнопку и проверь уведомление от обработчика.

```text
plugins/ButtonsExample/
├── __init__.py
└── manifest.yaml
```

```python title="plugins/ButtonsExample/__init__.py" showLineNumbers {9-10,13-15}
from utils import *


async def main(app: Client, mod: Module):
    group = mod.get_group()

    @mod.cmd("butest")
    async def show_button(_, msg: M):
        buttons = Buttons([[Button("Привет", callback_data="hello")]])
        await mod.send_buttons(msg.chat.id, "Нажмите кнопку", buttons)
        await msg.delete()

    @mod.callback("hello", group=group, is_private=False)
    async def say_hello(query: C):
        await query.answer("Привет!", True)
```

```yaml title="plugins/ButtonsExample/manifest.yaml" showLineNumbers
module_name: ButtonsExample
version: 1.0.0
native_RimTUB_version: 2.4
available_RimTUB_versions:
  - 2.4
online_check_RimTUB_versions: Off
description: Пример inline-кнопки.
author: Ваше имя
sections:
  _:
    commands:
      - names: [butest]
        description: Показать inline-кнопку.
```

Чтобы отправить фотографию с теми же кнопками, передайте `photo` и `caption` в `mod.send_buttons`, как показано на странице [Кнопки](/ru/docs/buttons). Там же описаны приватные обработчики и дополнительные данные.
