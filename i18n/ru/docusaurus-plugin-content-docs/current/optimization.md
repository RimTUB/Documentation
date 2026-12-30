---
id: optimization
slug: /optimization
title: Оптимизация модулей
description: Управление памятью и ресурсами в модулях RimTUB.
---

# Оптимизация модулей

Если модуль долго загружается или расходует много памяти, последовательно проверь его импорты, загрузки и фоновые задачи. Полная структура и зависимости описаны на странице [Структура модуля](/ru/docs/module_structure).

## Ленивые импорты

1. Найди библиотеки, которые нужны только одной команде. Импорт на верхнем уровне выполняется при загрузке модуля.
2. Перенеси необязательный тяжёлый импорт внутрь этой команды. В примере Pillow загружается только при вызове `.imageinfo`, а скачанный файл закрывается и удаляется:

```python title="Ленивый импорт и очистка изображения" showLineNumbers {6,13-17}
from utils import *

async def main(app: Client, mod: Module):
    @mod.cmd("imageinfo")
    async def image_info(_, msg: M):
        from PIL import Image

        if not msg.reply_to_message or not msg.reply_to_message.photo:
            await msg.edit("Ответьте на фотографию")
            return
        file_path = await app.download_media(msg.reply_to_message)
        try:
            with Image.open(file_path) as image:
                await msg.edit(f"{image.width} × {image.height}")
        finally:
            from pathlib import Path
            Path(file_path).unlink(missing_ok=True)
```

3. Проверь другие тяжёлые пакеты: Pillow, NumPy, imageio, lxml, BeautifulSoup и psutil. Сторонние пакеты указывай в `requirements.txt` модуля.

Для этого примера добавь `Pillow>=13,<14` в `plugins/<ИмяМодуля>/requirements.txt`, как во встроенном модуле QrTools.

## Обработка больших файлов потоком

1. Для большого файла Telegram не используй `download_media(..., in_memory=True)`. Скачай его по пути:

```python title="Загрузка файла Telegram на диск" showLineNumbers {4}
from utils import Client, M

async def download_telegram_file(app: Client, message: M, path: str):
    return await app.download_media(message, file_name=path)
```

2. При загрузке HTTP-файла через aiohttp записывай части ответа вместо `await response.read()`:

```python title="Потоковая загрузка HTTP" showLineNumbers {2,4-6}
async def download_http_file(session, url: str, path: str):
    async with session.get(url) as response:
        response.raise_for_status()
        with open(path, "wb") as output:
            async for chunk in response.content.iter_chunked(64 * 1024):
                output.write(chunk)
```

## Освобождение ресурсов и задач

1. Закрой изображения, writer-объекты и сессии после использования.
2. Удали временные файлы даже при ошибке. Помести очистку в `finally`:

```python title="Очистка при ошибке" showLineNumbers {5,8-9}
from pathlib import Path
from utils import Client, M

async def process_download(app: Client, message: M, temp_path: str):
    try:
        await app.download_media(message, file_name=temp_path)
        return Path(temp_path).stat().st_size
    finally:
        Path(temp_path).unlink(missing_ok=True)
```

3. Обрабатывай кадры по одному, а не храни их все в списке.
4. Останови фоновую задачу, прежде чем запускать её снова при перезагрузке модуля; см. [on_ready](/ru/docs/mod/on_ready). Не храни ссылки на завершённые `asyncio.Task` бесконечно.
