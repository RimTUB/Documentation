---
id: examples-rich-help
slug: /examples/rich-help
title: Подробный Хелплист
description: Покажи алиасы, аргументы, несколько секций и возможность в Хелплисте.
---

# Подробный Хелплист

Покажи алиасы, аргументы, несколько секций и возможность в Хелплисте.

1. Создай файлы ниже и запусти RimTUB.
2. Попробуй .greet, .hi, .aboutme и .repeat привет. Затем открой .help, выбери RichHelp и посмотри обе секции.

## Структура файлов

```text
plugins/RichHelp/
├── __init__.py
└── manifest.yaml
```

## Код модуля

```python title="plugins/RichHelp/__init__.py" showLineNumbers {4}
from utils import *

async def main(app: Client, mod: Module):
    @mod.cmd(["greet", "hi"])
    async def greet(_, msg: M):
        # Сохраняй это имя таким же, как в манифесте.
        await msg.edit("Привет!")

    @mod.cmd("aboutme")
    async def about_me(_, msg: M):
        await msg.edit("Этот модуль показывает разделы Хелплиста.")

    @mod.cmd("repeat")
    async def repeat(_, msg: M):
        # Проверь обязательный аргумент, описанный в манифесте.
        parts = msg.text.split(maxsplit=1)
        if len(parts) != 2:
            await msg.edit("Использование: .repeat текст")
            return
        await msg.edit(parts[1])
```

## Манифест

```yaml title="plugins/RichHelp/manifest.yaml" showLineNumbers
module_name: RichHelp
version: 1.0.0

native_RimTUB_version: 2.4
available_RimTUB_versions:
  - 2.4
online_check_RimTUB_versions: Off

description: Команды, алиасы, аргументы и возможности в Хелплисте.
author: Ваше имя

sections:
  _:
    description: Основные команды.
    commands:
      - names: [greet, hi]
        description: Поздороваться.
      - names: [aboutme]
        description: Описать модуль.
  extras:
    description: Дополнительные возможности.
    commands:
      - names: [repeat]
        arguments:
          - {text: текст, req: Yes}
        description: Повторить указанный текст.
    features:
      - title: Пример Хелплиста
        description: Для возможности отдельная команда не нужна.
```

Секция _ показывается первой. Секция extras группирует дополнительные сведения. Названия команд в манифесте и декораторах должны совпадать.

## Как это работает

- Код регистрирует три команды, а манифест описывает их имена, алиасы и аргументы для .help.
- Секция _ показывается первой.
- features описывает поведение без отдельной команды.

