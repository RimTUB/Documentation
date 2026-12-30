---
id: examples-error-handling
slug: /examples/error-handling
title: Handling Input Errors
description: Check command arguments and report expected errors to the user.
---

# Handling Input Errors

Check command arguments and report expected errors to the user.

1. Create the two files below.
2. Run .divide 8 2, then try .divide 8 0 and .divide abc 2.
3. Catch only errors you expect; let unexpected failures reach the module log.

## File structure

```text
plugins/SafeDivide/
├── __init__.py
└── manifest.yaml
```

## Module code

```python title="plugins/SafeDivide/__init__.py" showLineNumbers {14}
from utils import *

async def main(app: Client, mod: Module):
    @mod.cmd("divide")
    async def divide(_, msg: M):
        parts = msg.text.split()
        if len(parts) != 3:
            await msg.edit("Usage: .divide 8 2")
            return
        try:
            numerator = float(parts[1])
            denominator = float(parts[2])
            result = numerator / denominator
        except ValueError:
            await msg.edit("Both arguments must be numbers")
            return
        except ZeroDivisionError:
            await msg.edit("The second number cannot be zero")
            return
        await msg.edit(f"Result: {result:g}")
```

## Manifest

```yaml title="plugins/SafeDivide/manifest.yaml" showLineNumbers
module_name: SafeDivide
version: 1.0.0

native_RimTUB_version: 2.4
available_RimTUB_versions:
  - 2.4
online_check_RimTUB_versions: Off

description: Check command arguments and report expected errors to the user.
author: Your name

sections:
  _:
    commands:
      - names: [divide]
        description: Divide two numbers.
```

Command handlers registered with mod.cmd log unexpected exceptions automatically. Show clear messages for bad input instead of hiding every error.

## How it works

- Check argument count before indexing parts.
- Catch ValueError when float cannot parse a number.
- Catch ZeroDivisionError separately so the user knows what to fix.

