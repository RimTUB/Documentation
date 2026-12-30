---
id: examples-duration
slug: /examples/duration
title: Module with a Dependency
description: Complete RimTUB 2.4 example with requirements.txt and check_requirements.
---

# Module with a Dependency

1. Create `plugins/Duration/` with the three files below.
2. Send `.duration 2m` to convert a duration into seconds.
3. If you change the package, update both `requirements.txt` and `check_requirements`.

```python title="plugins/Duration/__init__.py" showLineNumbers {7,13}
from utils import *


async def main(app: Client, mod: Module):
    @mod.cmd("duration")
    async def duration(_, msg: M):
        from pytimeparse2 import parse

        parts = msg.text.split(maxsplit=1)
        if len(parts) != 2:
            await msg.edit("Usage: .duration 2m")
            return
        seconds = parse(parts[1])
        if seconds is None:
            await msg.edit("Invalid duration")
            return
        await msg.edit(f"{seconds} seconds")
```

```yaml title="plugins/Duration/manifest.yaml" showLineNumbers {16-17}
module_name: Duration
version: 1.0.0
native_RimTUB_version: 2.4
available_RimTUB_versions:
  - 2.4
online_check_RimTUB_versions: Off
description: Converts durations to seconds.
author: Your name
sections:
  _:
    commands:
      - names: [duration]
        arguments:
          - {text: duration, req: Yes}
        description: Convert a duration to seconds.
check_requirements: |
  import pytimeparse2
```

```text title="plugins/Duration/requirements.txt"
pytimeparse2>=1.7.1,<2
```

RimTUB checks the import before installing the package. Put all module-specific packages in this file, not in RimTUB's root `requirements.txt`. See [Module Structure](/docs/module_structure) for every file and field.
