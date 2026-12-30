---
id: examples-answer
slug: /examples/answer
title: Getting a Reply
description: Send /start to BotFather and show its response.
---

# Getting a Reply

Send /start to BotFather and show its response.

1. Create the two files below.
2. Send .askbot and wait up to ten seconds.

## File structure

```text
plugins/AskBot/
├── __init__.py
└── manifest.yaml
```

## Module code

```python title="plugins/AskBot/__init__.py" showLineNumbers {9}
from utils import *
from pyromod.exceptions import ListenerTimeout

async def main(app: Client, mod: Module):
    @mod.cmd("askbot")
    async def ask_bot(_, msg: M):
        # ask sends a request and waits for a response in that chat.
        try:
            answer = await app.ask(chat_id="@BotFather", text="/start", timeout=10)
        except ListenerTimeout:
            await msg.edit("BotFather did not answer in time")
            return
        await msg.edit(answer.text or "BotFather sent a non-text response")
```

## Manifest

```yaml title="plugins/AskBot/manifest.yaml" showLineNumbers
module_name: AskBot
version: 1.0.0

native_RimTUB_version: 2.4
available_RimTUB_versions:
  - 2.4
online_check_RimTUB_versions: Off

description: Send /start to BotFather and show its response.
author: Your name

sections:
  _:
    commands:
      - names: [askbot]
        description: Ask BotFather.
```

Change the chat and request text to talk to another bot. Keep a timeout so the command cannot wait forever.

## How it works

- The decorator registers .askbot as a RimTUB command.
- app.ask sends /start and returns the next matching response.
- ListenerTimeout turns a missed reply into a clear message.

