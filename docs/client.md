---
id: "client"
slug: /client
title: "Client"
description: "Custom Kurigram client. This object is passed to the main function of the module."
---

# Client

Custom Kurigram client. This object is passed to the main function of the module.

```python title="Module/__init__.py" showLineNumbers {3}
from utils import *

async def main(app: Client, mod: Module):
  pass

```

It contains several useful parameters.

* * *

<!-- id:parameters -->

## Parameters

-   `num` (_int_) - The client number. It can be seen in the logs.
-   `logger` (_logging.Logger_) - The client's logger.
    
    :::warning
    Do not use this logger for logging in the module! Instead, use [mod.logger](/docs/module#parameters).
    :::
    
-   `bot` (_pyrogram.Client_) - The associated bot.
-   `bot_username` (_str_) - The username of the associated bot.
