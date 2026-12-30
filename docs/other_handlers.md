---
id: "other_handlers"
slug: /other_handlers
title: "Other Handlers"
description: "In addition to command handlers, you also need to know how to create your own handlers."
---

# Other Handlers

In addition to command handlers, you also need to know how to create your own handlers.

Handlers can be created in the usual way, just make sure to specify the `group` for the **module group**.

[Documentation on handlers in Pyrogram](https://docs.kurigram.dev/api/decorators/)

<!-- id:where-to-get-the-module-group -->

### Where to get the module group?

Either use `mod.group` (default group) or create a new one: `mod.get_group()`

* * *

<!-- id:examples -->

## Examples

```python title="AdRimTUB/__init__.py" showLineNumbers {21}
from utils import *
from pyrogram import filters

ad_text = f"""
{b('🚀 RimTUB — an advanced userbot for Telegram!')}

🔹 Flexible module system: easily add and configure new features.  
🔹 Open source: security and customization options.  
🔹 Simple installation: set up in minutes and start using!  

Join the community and unlock new possibilities in Telegram!  

🔗 {b('GitHub')} {a('github.com/RimTUB/RimTUB', 'https://github.com/RimTUB/RimTUB')}  
📢 {b('Channel')} @RimTUB
"""

async def main(app: Client, mod: Module):

    @app.on_message(
        filters.text & ~filters.me & text_filter("#RimTUB"),
        group=mod.get_group()
    )
    async def _RimTUB(_, msg):
        await msg.reply(ad_text, quote=True)
```

* * *
