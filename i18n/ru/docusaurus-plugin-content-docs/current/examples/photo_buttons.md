---
id: examples-photo-buttons
slug: /examples/photo-buttons
title: Фото с кнопками
description: Полный пример send_buttons с фотографией для RimTUB 2.4.
---

# Фото с кнопками

1. Создай `plugins/PhotoButtons/` с файлами `__init__.py` и `manifest.yaml` ниже. Сторонние пакеты не нужны.
2. Ответь на фотографию командой `.photobutton`.
3. Нажми кнопку, чтобы проверить обработчик. Временный скачанный файл удаляется даже при ошибке отправки.

```python title="plugins/PhotoButtons/__init__.py" showLineNumbers {14,17-23,26-28}
from pathlib import Path
from utils import *


async def main(app: Client, mod: Module):
    group = mod.get_group()

    @mod.cmd("photobutton")
    async def photo_button(_, msg: M):
        reply = msg.reply_to_message
        if not reply or not reply.photo:
            await msg.edit("Ответь на фотографию")
            return
        file_path = await app.download_media(reply)
        try:
            buttons = Buttons([[Button("Привет", callback_data="photo_hello")]])
            with open(file_path, "rb") as photo_file:
                await mod.send_buttons(
                    msg.chat.id, "Фото", buttons,
                    photo=photo_file, caption="Фото с кнопками",
                )
        finally:
            Path(file_path).unlink(missing_ok=True)
        await msg.delete()

    @mod.callback("photo_hello", group=group, is_private=False)
    async def answer(query: C):
        await query.answer("Привет!", True)
```

```yaml title="plugins/PhotoButtons/manifest.yaml" showLineNumbers
module_name: PhotoButtons
version: 1.0.0
native_RimTUB_version: 2.4
available_RimTUB_versions:
  - 2.4
online_check_RimTUB_versions: Off
description: Отправляет фото с inline-кнопкой.
author: Ваше имя
sections:
  _:
    commands:
      - names: [photobutton]
        description: Отправить фото из ответа с кнопкой.
```

Для локальной фотографии используй файловый объект: строку в `photo` метод `send_buttons` считает Telegram `file_id`, а не локальным путём. Остальные параметры описаны на странице [Кнопки](/ru/docs/buttons).
