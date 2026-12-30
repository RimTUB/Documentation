---
id: examples-worker
slug: /examples/worker
title: Background Worker
description: Start a periodic task safely with on_ready and add_task.
---

# Background Worker

Start a periodic task safely with on_ready and add_task.

1. Create the two files below and start RimTUB.
2. Check the log for a heartbeat every minute.
3. Do not await an endless worker inside on_ready; register it with mod.add_task.

## File structure

```text
plugins/Heartbeat/
├── __init__.py
└── manifest.yaml
```

## Module code

```python title="plugins/Heartbeat/__init__.py" showLineNumbers {14}
import asyncio
from utils import *

async def main(app: Client, mod: Module):
    async def heartbeat():
        while True:
            mod.logger.info("Heartbeat worker is running")
            # sleep yields control and allows cancellation.
            await asyncio.sleep(60)

    @mod.on_ready
    async def start_worker(_):
        # RimTUB tracks the task for module cleanup.
        mod.add_task(heartbeat())
```

## Manifest

```yaml title="plugins/Heartbeat/manifest.yaml" showLineNumbers
module_name: Heartbeat
version: 1.0.0

native_RimTUB_version: 2.4
available_RimTUB_versions:
  - 2.4
online_check_RimTUB_versions: Off

description: Start a periodic task safely with on_ready and add_task.
author: Your name

sections:
  _:
    features:
      - title: Periodic heartbeat
        description: Write a heartbeat to the log.
```

Do not create a second unmanaged loop on every reload. Tasks started through mod.add_task are tracked by RimTUB.

## How it works

- on_ready runs when the client is ready, not at import time.
- add_task starts the coroutine without blocking startup.
- asyncio.sleep yields control and lets RimTUB cancel the task.

