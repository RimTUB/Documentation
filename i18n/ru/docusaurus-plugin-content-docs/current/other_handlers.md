---
id: "other_handlers"
slug: /other_handlers
title: "Прочие обработчики"
description: "Помимо обработчиков команд еще нужно уметь создавать свои обработчики."
---

# Прочие обработчики

Помимо обработчиков команд еще нужно уметь создавать свои обработчики.

Создавать обработчики можно по обычному, главное указывать `group` на **группу модуля**

[Документация по обработчикам в Pyrogram](https://docs.kurigram.dev/api/decorators/)

<!-- id:где-взять-группу-модуля -->

### Где взять группу модуля?

Либо `mod.group` (группа по умолчанию) либо можно создать новую: `mod.get_group()`

* * *

<!-- id:примеры -->

## Примеры

```python title="AdRimTUB/__init__.py" showLineNumbers {21}
from utils import *
from pyrogram import filters

ad_text = f"""
{b('🚀 RimTUB — продвинутый юзербот для Telegram!')}

🔹 Гибкая система модулей: легко добавляй и настраивай новые функции.  
🔹 Открытый исходный код: безопасность и возможность кастомизации.  
🔹 Простая установка: запусти за пару минут и используй!  

Присоединяйся к сообществу и открой новые возможности Telegram!  

🔗 {b('GitHub')} {a('github.com/RimTUB/RimTUB', 'https://github.com/RimTUB/RimTUB')}  
📢 {b('Канал')} @RimTUB
"""

async def main(app: Client, mod: Module):

    @app.on_message(
        filters.text & ~filters.me & text_filter("#RimTUB"),
        group=mod.get_group()
    )
    async def _RimTUB(_, msg):
        await msg.reply(ad_text, quote=True)
```

* * *
