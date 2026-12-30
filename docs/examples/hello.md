---
id: examples-hello
slug: /examples/hello
title: Hello
description: Minimal complete RimTUB 2.4 module.
---

# Hello

1. Create `plugins/Hello/` with the two files below. The module has no external dependencies.
2. Send `.hello`. The command edits your message to `Hello!`.

```text
plugins/Hello/
├── __init__.py
└── manifest.yaml
```

```python title="plugins/Hello/__init__.py" showLineNumbers {5-7}
from utils import *


async def main(app: Client, mod: Module):
    @mod.cmd("hello")
    async def hello(_, msg: M):
        await msg.edit("Hello!")
```

```yaml title="plugins/Hello/manifest.yaml" showLineNumbers
module_name: Hello
version: 1.0.0
native_RimTUB_version: 2.4
available_RimTUB_versions:
  - 2.4
online_check_RimTUB_versions: Off
description: A minimal hello command.
author: Your name
sections:
  _:
    commands:
      - names: [hello]
        description: Say hello.
```

For every manifest field, optional files and dependency installation, see [Module Structure](/docs/module_structure).
