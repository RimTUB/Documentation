---
id: examples-rich-help
slug: /examples/rich-help
title: Detailed Help List
description: Show aliases, arguments, multiple sections and a feature in the Help List.
---

# Detailed Help List

Show aliases, arguments, multiple sections and a feature in the Help List.

1. Create the files below and start RimTUB.
2. Try .greet, .hi, .aboutme and .repeat hello. Then open .help and select RichHelp to see both sections.

## File structure

```text
plugins/RichHelp/
├── __init__.py
└── manifest.yaml
```

## Module code

```python title="plugins/RichHelp/__init__.py" showLineNumbers {4}
from utils import *

async def main(app: Client, mod: Module):
    @mod.cmd(["greet", "hi"])
    async def greet(_, msg: M):
        # Keep this name in sync with the manifest.
        await msg.edit("Hello!")

    @mod.cmd("aboutme")
    async def about_me(_, msg: M):
        await msg.edit("This module demonstrates Help List sections.")

    @mod.cmd("repeat")
    async def repeat(_, msg: M):
        # Match the required argument documented in the manifest.
        parts = msg.text.split(maxsplit=1)
        if len(parts) != 2:
            await msg.edit("Usage: .repeat text")
            return
        await msg.edit(parts[1])
```

## Manifest

```yaml title="plugins/RichHelp/manifest.yaml" showLineNumbers
module_name: RichHelp
version: 1.0.0

native_RimTUB_version: 2.4
available_RimTUB_versions:
  - 2.4
online_check_RimTUB_versions: Off

description: Commands, aliases, arguments and features in Help List.
author: Your name

sections:
  _:
    description: Main commands.
    commands:
      - names: [greet, hi]
        description: Say hello.
      - names: [aboutme]
        description: Describe the module.
  extras:
    description: Additional features.
    commands:
      - names: [repeat]
        arguments:
          - {text: text, req: Yes}
        description: Repeat the supplied text.
    features:
      - title: Help example
        description: A feature does not need its own command.
```

The underscore section is displayed first. The extras section groups additional information. Keep command names in the manifest and decorators identical.

## How it works

- The code registers three commands; the manifest describes their names, aliases and arguments for .help.
- The underscore section is shown first.
- features documents behavior that has no separate command.

