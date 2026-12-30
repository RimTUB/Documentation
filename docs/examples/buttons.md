---
id: examples-buttons
slug: /examples/buttons
title: Buttons Example
description: Complete RimTUB 2.4 module with an inline button and callback.
---

# Buttons Example

1. Create `plugins/ButtonsExample/` with the two files below. No third-party package or `requirements.txt` is needed.
2. Send `.butest` to open an inline button.
3. Press the button to see a notification from the callback.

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
        buttons = Buttons([[Button("Hello", callback_data="hello")]])
        await mod.send_buttons(msg.chat.id, "Press the button", buttons)
        await msg.delete()

    @mod.callback("hello", group=group, is_private=False)
    async def say_hello(query: C):
        await query.answer("Hello!", True)
```

```yaml title="plugins/ButtonsExample/manifest.yaml" showLineNumbers
module_name: ButtonsExample
version: 1.0.0
native_RimTUB_version: 2.4
available_RimTUB_versions:
  - 2.4
online_check_RimTUB_versions: Off
description: Inline button example.
author: Your name
sections:
  _:
    commands:
      - names: [butest]
        description: Show an inline button.
```

To send a photo with the same buttons, pass `photo` and `caption` to `mod.send_buttons` as shown on [Buttons](/docs/buttons). For private callbacks and extra data, see that page's API reference.
