---
id: examples-answer
slug: /examples/answer
title: Получение ответа
description: Отправь /start боту BotFather и покажи его ответ.
---

# Получение ответа

Отправь /start боту BotFather и покажи его ответ.

1. Создай два файла ниже.
2. Отправь .askbot и подожди не больше десяти секунд.

## Структура файлов

```text
plugins/AskBot/
├── __init__.py
└── manifest.yaml
```

## Код модуля

```python title="plugins/AskBot/__init__.py" showLineNumbers {9}
from utils import *
from pyromod.exceptions import ListenerTimeout

async def main(app: Client, mod: Module):
    @mod.cmd("askbot")
    async def ask_bot(_, msg: M):
        # ask отправляет запрос и ждёт ответ в этом чате.
        try:
            answer = await app.ask(chat_id="@BotFather", text="/start", timeout=10)
        except ListenerTimeout:
            await msg.edit("BotFather не ответил вовремя")
            return
        await msg.edit(answer.text or "BotFather прислал ответ без текста")
```

## Манифест

```yaml title="plugins/AskBot/manifest.yaml" showLineNumbers
module_name: AskBot
version: 1.0.0

native_RimTUB_version: 2.4
available_RimTUB_versions:
  - 2.4
online_check_RimTUB_versions: Off

description: Отправь /start боту BotFather и покажи его ответ.
author: Ваше имя

sections:
  _:
    commands:
      - names: [askbot]
        description: Запросить ответ BotFather.
```

Замени чат и текст запроса, чтобы обратиться к другому боту. Оставь таймаут, чтобы команда не ждала бесконечно.

## Как это работает

- Декоратор регистрирует .askbot как команду RimTUB.
- app.ask отправляет /start и возвращает ответ.
- ListenerTimeout превращает отсутствие ответа в понятное сообщение.

