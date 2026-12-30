---
id: "mod-on_ready"
slug: /mod/on_ready
title: "@mod.on_ready"
description: "@mod.on_ready - This is a decorator that triggers when the bot starts. You can use it, for example, to launch workers."
---

# @mod.on\_ready

`@mod.on_ready` - This is a decorator that triggers when the bot starts. You can use it, for example, to launch [workers](/docs/glossary#worker).

:::danger
Workers or any other long-running processes **must not** be launched directly in the `on_ready` body. Use `mod.add_task()` to start workers.
:::

<!-- id:examples -->

## Examples

```python title="SomeModule" showLineNumbers {5}
from utils import *

async def main(app: Client, mod: Module):
    
    @mod.on_ready
    async def _onr(app: Client):
        mod.logger.info("RimTUB has started!")

```

* * *
