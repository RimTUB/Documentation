---
id: examples-database-counter
slug: /examples/database-counter
title: Persistent Counter
description: Save a count in the module database across restarts.
---

# Persistent Counter

Save a count in the module database across restarts.

1. Create the two files below.
2. Run .count twice, restart RimTUB and run it again. The count continues.
3. Run .resetcount to remove the saved value.

## File structure

```text
plugins/PersistentCounter/
├── __init__.py
└── manifest.yaml
```

## Module code

```python title="plugins/PersistentCounter/__init__.py" showLineNumbers {8}
from utils import *

async def main(app: Client, mod: Module):
    @mod.cmd("count")
    async def count(_, msg: M):
        # db persists for this module and account.
        value = await mod.db.get("count", 0) + 1
        await mod.db.set("count", value)
        await msg.edit(f"Count: {value}")

    @mod.cmd("resetcount")
    async def reset_count(_, msg: M):
        await mod.db.remove("count")
        await msg.edit("Count reset")
```

## Manifest

```yaml title="plugins/PersistentCounter/manifest.yaml" showLineNumbers
module_name: PersistentCounter
version: 1.0.0

native_RimTUB_version: 2.4
available_RimTUB_versions:
  - 2.4
online_check_RimTUB_versions: Off

description: Save a count in the module database across restarts.
author: Your name

sections:
  _:
    commands:
      - names: [count]
        description: Increase and show the count.
      - names: [resetcount]
        description: Reset the count.
```

Use db for values that must survive a restart. The temporary-storage example shows the opposite behavior.

## How it works

- get reads the saved value or 0 on the first run.
- set writes the incremented value to persistent storage.
- remove deletes the key so the next count starts again.

