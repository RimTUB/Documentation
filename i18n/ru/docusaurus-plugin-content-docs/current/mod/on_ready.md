---
id: "mod-on_ready"
slug: /mod/on_ready
title: "@mod.on_ready"
description: "@mod.on_ready - Это декоратор который срабатывает при запуске ЮБ. В нем ты можешь, например, запускать воркеры"
---

# @mod.on\_ready

`@mod.on_ready` - Это декоратор который срабатывает при запуске ЮБ. В нем ты можешь, например, запускать [воркеры](/ru/docs/glossary#worker--воркер)

:::danger
Воркеры или любые другие долгие процессы **нельзя** запускать прямо в теле on\_ready. Для запуска воркеров используй `mod.add_task()`
:::

<!-- id:примеры -->

## Примеры

```python title="SomeModule" showLineNumbers {5}
from utils import *

async def main(app: Client, mod: Module):
    
    @mod.on_ready
    async def _onr(app: Client):
        mod.logger.info("RimTUB запустился!")

```

* * *
