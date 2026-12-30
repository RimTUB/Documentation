---
id: examples-error-handling
slug: /examples/error-handling
title: Обработка ошибок ввода
description: Проверь аргументы команды и сообщи пользователю об ожидаемых ошибках.
---

# Обработка ошибок ввода

Проверь аргументы команды и сообщи пользователю об ожидаемых ошибках.

1. Создай два файла ниже.
2. Вызови .divide 8 2, затем попробуй .divide 8 0 и .divide abc 2.
3. Лови только ожидаемые ошибки; неожиданные сбои оставь в логе модуля.

## Структура файлов

```text
plugins/SafeDivide/
├── __init__.py
└── manifest.yaml
```

## Код модуля

```python title="plugins/SafeDivide/__init__.py" showLineNumbers {14}
from utils import *

async def main(app: Client, mod: Module):
    @mod.cmd("divide")
    async def divide(_, msg: M):
        parts = msg.text.split()
        if len(parts) != 3:
            await msg.edit("Использование: .divide 8 2")
            return
        try:
            numerator = float(parts[1])
            denominator = float(parts[2])
            result = numerator / denominator
        except ValueError:
            await msg.edit("Оба аргумента должны быть числами")
            return
        except ZeroDivisionError:
            await msg.edit("Второе число не может быть нулём")
            return
        await msg.edit(f"Результат: {result:g}")
```

## Манифест

```yaml title="plugins/SafeDivide/manifest.yaml" showLineNumbers
module_name: SafeDivide
version: 1.0.0

native_RimTUB_version: 2.4
available_RimTUB_versions:
  - 2.4
online_check_RimTUB_versions: Off

description: Проверь аргументы команды и сообщи пользователю об ожидаемых ошибках.
author: Ваше имя

sections:
  _:
    commands:
      - names: [divide]
        description: Разделить два числа.
```

Обработчики mod.cmd автоматически пишут неожиданные исключения в лог. Показывай понятные сообщения при неверном вводе, а не скрывай все ошибки.

## Как это работает

- Проверь число аргументов до обращения к элементам parts.
- Поймай ValueError, если float не смог прочитать число.
- Поймай ZeroDivisionError отдельно, чтобы пользователь понял причину.

