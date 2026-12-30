---
id: examples-multiple-files
slug: /examples/multiple-files
title: Module with Multiple Files
description: Move reusable text processing into a second Python file.
---

# Module with Multiple Files

Move reusable text processing into a second Python file.

1. Create all three files in plugins/TextTools.
2. Send .clean Hello    world to collapse repeated spaces.

## File structure

```text
plugins/TextTools/
├── __init__.py
├── text_tools.py
└── manifest.yaml
```

## Module code

```python title="plugins/TextTools/__init__.py" showLineNumbers {2}
from utils import *
from .text_tools import normalize_spaces

async def main(app: Client, mod: Module):
    @mod.cmd("clean")
    async def clean(_, msg: M):
        # The helper lives in this module's second file.
        parts = msg.text.split(maxsplit=1)
        if len(parts) != 2:
            await msg.edit("Usage: .clean some text")
            return
        await msg.edit(normalize_spaces(parts[1]))
```

```python title="plugins/TextTools/text_tools.py" showLineNumbers
def normalize_spaces(text: str) -> str:
    # split removes extra whitespace; join inserts one space.
    return " ".join(text.split())
```

## Manifest

```yaml title="plugins/TextTools/manifest.yaml" showLineNumbers
module_name: TextTools
version: 1.0.0

native_RimTUB_version: 2.4
available_RimTUB_versions:
  - 2.4
online_check_RimTUB_versions: Off

description: Move reusable text processing into a second Python file.
author: Your name

sections:
  _:
    commands:
      - names: [clean]
        description: Normalize spaces in text.
```

The leading dot in from .text_tools imports from the same module folder. Put reusable functions there and keep handlers in main.

## How it works

- The relative import loads text_tools.py from the module folder.
- The command checks that text was supplied before calling the helper.
- The helper splits on whitespace and joins words with one space.

