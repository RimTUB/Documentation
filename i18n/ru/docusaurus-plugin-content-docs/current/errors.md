---
id: "errors"
slug: /errors
title: "Частые ошибки"
description: "Общее"
---

# Частые ошибки

<!-- id:общее -->

## Общее

-   <!-- id:importerror-cannot-import-name-self-from-typing -->
    
    ### ImportError: cannot import name 'Self' from 'typing'
    
    У тебя установлена старая версия Python. Для RimTUB 2.4 требуется **Python 3.14**.
    
-   <!-- id:sqlite3operationalerror-unable-to-open-database-file -->
    
    ### sqlite3.OperationalError: unable to open database file
    
    Создай папку `sessions` в папке ЮБ
    
-   <!-- id:attributeerror-config-object-has-no-attribute-bot_token -->
    
    ### AttributeError: 'Config' object has no attribute 'BOT\_TOKEN'
    
    Ты не указал(а) в `config.yaml` токен бота.
    
-   <!-- id:attributeerror-config-object-has-no-attribute-phones -->
    
    ### AttributeError: 'Config' object has no attribute 'PHONES'
    
    Ты не указал(а) номера телефонов в `config.yaml`
    
-   <!-- id:filenotfounderror-errno-2-no-such-file-or-directory-storagenyli2wkf6gpkl -->
    
    ### FileNotFoundError: \[Errno 2\] No such file or directory: '...\\storage\\nYlI2wkF6G.pkl'
    
    Создай папку `storage` в папке ЮБ
    
-   <!-- id:pyrogramerrorsexceptionsbad_request_400botinlinedisabled-telegram-says-400-bot_inline_disabled---the-inline-feature-of-the-bot-is-disabled-caused-by-messagesgetinlinebotresults -->
    
    ### pyrogram.errors.exceptions.bad\_request\_400.BotInlineDisabled: Telegram says: \[400 BOT\_INLINE\_DISABLED\] - The inline feature of the bot is disabled (caused by "messages.GetInlineBotResults")
    
    Ты не включил(а) Inline mode у бота в [@BotFather](https://t.me/BotFather)
    
-   <!-- id:error-subprocess-exited-with-error -->
    
    ### error: subprocess-exited-with-error
    
    Вариантов несколько
    
    -   Если у тебя Termux, то обнови его, скорее всего он старой версии.
    -   Если ты на своем ПК/Ноуте, то скорее всего у тебя не та версия Python. Установи **3.14**.
-   <!-- id:sqlite3operationalerror-database-is-locked -->
    
    ### sqlite3.OperationalError: database is locked
    
    Убедись что юб больше нигде не запущен. Если не помогло, попробуй это:
    
    -   Windows
    -   Linux
    
    1.  Скачай и установи `handle`:
        1.  Скачай [Handle.zip](https://download.sysinternals.com/files/Handle.zip)
        2.  Распакуй все файлы в `C:\Windows\System32`
    2.  `cd sessions`
    3.  `handle RimTUB.session` ![](https://i.imgur.com/DlpCMgJ.png)
    4.  `taskkill /f /pid 8388`, где 8388 это pid которые нашлись выше
    
    1.  `cd sessions`
    2.  `sudo apt install lsof -y`
    3.  `lsof RimTUB.session`  
        ![](https://i.imgur.com/Tr0UMt5.png)
    4.  `kill -9 2276290`, где 2276290 это pid что нашлись выше
    

<!-- id:mavishost -->

## MavisHost

-   <!-- id:usrlocalbinpython-cant-open-file-homecontainermainpy--errno-2-no-such-file-or-directory -->
    
    ### /usr/local/bin/python: can't open file '/home/container/main.py' : \[Errno 2\] No such file or directory
    
    Ты не переместил(а) файлы ЮБ в корень. Перейди в папку RimTUB, выбери все файлы, нажми кнопку `Move` и перемести по пути `..` (две точки)
    
-   <!-- id:usrlocalbinpython-cant-open-file-homecontainerapppy--errno-2-no-such-file-or-directory -->
    
    ### /usr/local/bin/python: can't open file '/home/container/App.py' : \[Errno 2\] No such file or directory
    
    Ты не установил(а) `PY APP FILE` во вкладке `Startup`. Установи его на `main.py`
