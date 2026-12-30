---
id: optimization
slug: /optimization
title: Optimizing Modules
description: Memory and resource-management patterns for RimTUB modules.
---

# Optimizing Modules

If your module loads slowly or uses too much memory, check its imports, downloads and background tasks in this order. The module layout and dependencies are explained in full on [Module Structure](/docs/module_structure).

## Lazy imports

1. Find libraries that are needed by only one command. Top-level imports run when a module loads.
2. Move each optional heavy import into the command that actually needs it. In this example, Pillow is imported only when `.imageinfo` runs; the downloaded image is closed and removed afterward:

```python title="Lazy import and image cleanup" showLineNumbers {6,13-17}
from utils import *

async def main(app: Client, mod: Module):
    @mod.cmd("imageinfo")
    async def image_info(_, msg: M):
        from PIL import Image

        if not msg.reply_to_message or not msg.reply_to_message.photo:
            await msg.edit("Reply to a photo")
            return
        file_path = await app.download_media(msg.reply_to_message)
        try:
            with Image.open(file_path) as image:
                await msg.edit(f"{image.width} × {image.height}")
        finally:
            from pathlib import Path
            Path(file_path).unlink(missing_ok=True)
```

3. Check other heavy packages such as Pillow, NumPy, imageio, lxml, BeautifulSoup and psutil. Declare third-party packages in the module's `requirements.txt`.

For this example, add `Pillow>=13,<14` to `plugins/<ModuleName>/requirements.txt`, as in RimTUB's built-in QrTools module.

## Stream large files

1. For a large Telegram file, avoid `download_media(..., in_memory=True)`. Download to a path instead:

```python title="Telegram download to disk" showLineNumbers {4}
from utils import Client, M

async def download_telegram_file(app: Client, message: M, path: str):
    return await app.download_media(message, file_name=path)
```

2. For an HTTP response with aiohttp, write chunks instead of calling `await response.read()`:

```python title="Streaming HTTP download" showLineNumbers {2,4-6}
async def download_http_file(session, url: str, path: str):
    async with session.get(url) as response:
        response.raise_for_status()
        with open(path, "wb") as output:
            async for chunk in response.content.iter_chunked(64 * 1024):
                output.write(chunk)
```

## Release resources and tasks

1. Close images, writers and sessions after use.
2. Remove temporary files even if processing fails. Put cleanup in `finally`:

```python title="Cleanup on error" showLineNumbers {5,8-9}
from pathlib import Path
from utils import Client, M

async def process_download(app: Client, message: M, temp_path: str):
    try:
        await app.download_media(message, file_name=temp_path)
        return Path(temp_path).stat().st_size
    finally:
        Path(temp_path).unlink(missing_ok=True)
```

3. Process frames one at a time instead of retaining all frames in a list.
4. Stop a background loop before starting it again on module reload; see [on_ready](/docs/mod/on_ready). Do not keep references to completed `asyncio.Task` objects indefinitely.
