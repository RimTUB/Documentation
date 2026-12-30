---
id: examples-temporary-storage
slug: /examples/temporary-storage
title: Temporary Storage
description: Keep a count in RAM that resets on restart.
---

# Temporary Storage

Keep a count in RAM that resets on restart.

1. Create the two files below.
2. Run .sessioncount twice. The second call shows 2.
3. Restart RimTUB and call it again; the count starts at 1.

## File structure

```text
plugins/SessionCounter/
├── __init__.py
└── manifest.yaml
```

## Module code

```python title="plugins/SessionCounter/__init__.py" showLineNumbers {8}
from utils import *

async def main(app: Client, mod: Module):
    @mod.cmd("sessioncount")
    async def session_count(_, msg: M):
        # st lives in RAM and does not survive restart.
        value = mod.st.get("count", 0) + 1
        mod.st.set("count", value)
        await msg.edit(f"This session: {value}")
```

## Manifest

```yaml title="plugins/SessionCounter/manifest.yaml" showLineNumbers
module_name: SessionCounter
version: 1.0.0

native_RimTUB_version: 2.4
available_RimTUB_versions:
  - 2.4
online_check_RimTUB_versions: Off

description: Keep a count in RAM that resets on restart.
author: Your name

sections:
  _:
    commands:
      - names: [sessioncount]
        description: Show a temporary counter.
```

Choose st for temporary objects and db for persistent settings or counters.

## How it works

- get returns 0 when the key is absent.
- set updates the value in memory.
- Restarting RimTUB clears st, unlike the database.

