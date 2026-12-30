---
id: examples-multiple-files
slug: /examples/multiple-files
title: Модуль из нескольких файлов
description: Вынеси обработку текста во второй Python-файл.
---

# Модуль из нескольких файлов

Вынеси обработку текста во второй Python-файл.

1. Создай все три файла в plugins/TextTools.
2. Отправь .clean Hello    world, чтобы убрать повторяющиеся пробелы.

## Структура файлов

```text
plugins/TextTools/
├── __init__.py
├── text_tools.py
└── manifest.yaml
```

## Код модуля

```python title="plugins/TextTools/__init__.py" showLineNumbers {2}
from utils import *
from .text_tools import normalize_spaces

async def main(app: Client, mod: Module):
    @mod.cmd("clean")
    async def clean(_, msg: M):
        # Вспомогательная функция находится во втором файле модуля.
        parts = msg.text.split(maxsplit=1)
        if len(parts) != 2:
            await msg.edit("Использование: .clean текст")
            return
        await msg.edit(normalize_spaces(parts[1]))
```

```python title="plugins/TextTools/text_tools.py" showLineNumbers
def normalize_spaces(text: str) -> str:
    # split убирает лишние пробелы, join вставляет один.
    return " ".join(text.split())
```

## Манифест

```yaml title="plugins/TextTools/manifest.yaml" showLineNumbers
module_name: TextTools
version: 1.0.0

native_RimTUB_version: 2.4
available_RimTUB_versions:
  - 2.4
online_check_RimTUB_versions: Off

description: Вынеси обработку текста во второй Python-файл.
author: Ваше имя

sections:
  _:
    commands:
      - names: [clean]
        description: Убрать лишние пробелы в тексте.
```

Точка в from .text_tools означает импорт из той же папки. Повторно используемые функции оставляй там, а обработчики — в main.

## Как это работает

- Относительный импорт загружает text_tools.py из папки модуля.
- Команда проверяет наличие текста до вызова помощника.
- Помощник разбивает текст по пробелам и соединяет слова одним пробелом.

