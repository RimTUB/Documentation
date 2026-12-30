---
id: examples-photo-buttons
slug: /examples/photo-buttons
title: Photo with Buttons
description: Complete RimTUB 2.4 example of send_buttons with a photo.
---

# Photo with Buttons

1. Create `plugins/PhotoButtons/` with `__init__.py` and `manifest.yaml` below. No third-party package is needed.
2. Reply to a photo with `.photobutton`.
3. Press the button to check the callback. The downloaded temporary file is removed even if sending fails.

```python title="plugins/PhotoButtons/__init__.py" showLineNumbers {14,17-23,26-28}
from pathlib import Path
from utils import *


async def main(app: Client, mod: Module):
    group = mod.get_group()

    @mod.cmd("photobutton")
    async def photo_button(_, msg: M):
        reply = msg.reply_to_message
        if not reply or not reply.photo:
            await msg.edit("Reply to a photo")
            return
        file_path = await app.download_media(reply)
        try:
            buttons = Buttons([[Button("Hello", callback_data="photo_hello")]])
            with open(file_path, "rb") as photo_file:
                await mod.send_buttons(
                    msg.chat.id, "Photo", buttons,
                    photo=photo_file, caption="Photo with buttons",
                )
        finally:
            Path(file_path).unlink(missing_ok=True)
        await msg.delete()

    @mod.callback("photo_hello", group=group, is_private=False)
    async def answer(query: C):
        await query.answer("Hello!", True)
```

```yaml title="plugins/PhotoButtons/manifest.yaml" showLineNumbers
module_name: PhotoButtons
version: 1.0.0
native_RimTUB_version: 2.4
available_RimTUB_versions:
  - 2.4
online_check_RimTUB_versions: Off
description: Sends a photo with an inline button.
author: Your name
sections:
  _:
    commands:
      - names: [photobutton]
        description: Send a replied photo with a button.
```

Use a file object for a local photo: `send_buttons` treats a string `photo` as a Telegram `file_id`, not as a local path. For the other button parameters, see [Buttons](/docs/buttons).
