---
id: "client"
slug: /client
title: "Client"
description: "Кастомный клиент Kurigram. Этот объект передаётся в главную функцию модуля"
---

# Client

Кастомный клиент Kurigram. Этот объект передаётся в главную функцию модуля

```python title="Module/__init__.py" showLineNumbers {3}
from utils import *

async def main(app: Client, mod: Module):
    pass

```

В нем есть несколько полезных параметров

* * *

<!-- id:параметры -->

## Параметры

-   `num` (_int_) - номер клиента. Его можно увидеть в логах
-   `logger` (_logging.Logger_) - Логгер клиента.
    
    :::warning
    Не используйте этот логгер для логгирования в модуле! Вместо этого воспользуйтесь [mod.logger](/ru/docs/module#параметры)
    :::
    
-   `bot` (_pyrogram.Client_) - привязанный Бот.
-   `bot_username` (_str_) - Юзейрнем привязанного бота
