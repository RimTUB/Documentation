---
id: examples-filtered-handler
slug: /examples/filtered-handler
title: Filtered Message Handler
description: Handle only text in Saved Messages.
---

# Filtered Message Handler

Handle only text in Saved Messages.

1. Create the two files below.
2. Send text to Saved Messages and watch the RimTUB log. Other chats are ignored.
3. Use a module handler group so RimTUB can remove the handler on reload.

## File structure

```text
plugins/SavedMessagesLog/
├── __init__.py
└── manifest.yaml
```

## Module code

```python title="plugins/SavedMessagesLog/__init__.py" showLineNumbers {7}
from pyrogram import filters
from utils import *

async def main(app: Client, mod: Module):
    # This is not a command, so use a filtered Kurigram handler.
    @app.on_message(
        filters.chat(app.me.id) & filters.text,
        group=mod.get_group(),
    )
    async def log_saved_message(_, msg: M):
        mod.logger.info("Saved Messages text: %s", msg.text)
```

## Manifest

```yaml title="plugins/SavedMessagesLog/manifest.yaml" showLineNumbers
module_name: SavedMessagesLog
version: 1.0.0

native_RimTUB_version: 2.4
available_RimTUB_versions:
  - 2.4
online_check_RimTUB_versions: Off

description: Handle only text in Saved Messages.
author: Your name

sections:
  _:
    features:
      - title: Saved Messages logging
        description: Log text from Saved Messages.
```

For a command, use mod.cmd instead. The filter keeps this listener out of other chats.

## How it works

- The filter limits messages by chat and type.
- mod.get_group assigns the handler to this module.
- The handler writes matching text to the log instead of replying.

