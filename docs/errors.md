---
id: "errors"
slug: /errors
title: "Common Errors"
description: "General"
---

# Common Errors

<!-- id:general -->

## General

-   <!-- id:importerror-cannot-import-name-self-from-typing -->
    
    ### ImportError: cannot import name 'Self' from 'typing'
    
    You have an outdated version of Python. RimTUB 2.4 requires **Python 3.14**.
    
-   <!-- id:sqlite3operationalerror-unable-to-open-database-file -->
    
    ### sqlite3.OperationalError: unable to open database file
    
    Create a `sessions` folder in the UB folder.
    
-   <!-- id:attributeerror-config-object-has-no-attribute-bot_token -->
    
    ### AttributeError: 'Config' object has no attribute 'BOT\_TOKEN'
    
    You didn't specify the bot token in `config.yaml`.
    
-   <!-- id:attributeerror-config-object-has-no-attribute-phones -->
    
    ### AttributeError: 'Config' object has no attribute 'PHONES'
    
    You didn't specify phone numbers in `config.yaml`.
    
-   <!-- id:filenotfounderror-errno-2-no-such-file-or-directory-storagenyli2wkf6gpkl -->
    
    ### FileNotFoundError: \[Errno 2\] No such file or directory: '...\\storage\\nYlI2wkF6G.pkl'
    
    Create a `storage` folder in the UB folder.
    
-   <!-- id:pyrogramerrorsexceptionsbad_request_400botinlinedisabled-telegram-says-400-bot_inline_disabled---the-inline-feature-of-the-bot-is-disabled-caused-by-messagesgetinlinebotresults -->
    
    ### pyrogram.errors.exceptions.bad\_request\_400.BotInlineDisabled: Telegram says: \[400 BOT\_INLINE\_DISABLED\] - The inline feature of the bot is disabled (caused by "messages.GetInlineBotResults")
    
    You didn't enable Inline mode for the bot in [@BotFather](https://t.me/BotFather).
    
-   <!-- id:error-subprocess-exited-with-error -->
    
    ### error: subprocess-exited-with-error
    
    There are several possibilities:
    
    -   If you're using Termux, update it, as it's likely an older version.
    -   If you're on your PC/Laptop, you probably have the wrong Python version. Install **3.14**.
-   <!-- id:sqlite3operationalerror-database-is-locked -->
    
    ### sqlite3.OperationalError: database is locked
    
    Ensure that UB is not running elsewhere. If this doesn't help, try the following:
    
    -   Windows
    -   Linux
    
    1.  Download and install `handle`:
        1.  Download [Handle.zip](https://download.sysinternals.com/files/Handle.zip).
        2.  Extract all files to `C:\Windows\System32`.
    2.  `cd sessions`
    3.  `handle RimTUB.session` ![](https://i.imgur.com/DlpCMgJ.png)
    4.  `taskkill /f /pid 8388`, where 8388 is the PID found above.
    
    1.  `cd sessions`
    2.  `sudo apt install lsof -y`
    3.  `lsof RimTUB.session`  
        ![](https://i.imgur.com/Tr0UMt5.png)
    4.  `kill -9 2276290`, where 2276290 is the PID found above.
    

<!-- id:mavishost -->

## MavisHost

-   <!-- id:usrlocalbinpython-cant-open-file-homecontainermainpy--errno-2-no-such-file-or-directory -->
    
    ### /usr/local/bin/python: can't open file '/home/container/main.py' : \[Errno 2\] No such file or directory
    
    You didn't move the UB files to the root. Go to the RimTUB folder, select all files, click the `Move` button, and move them to the path `..` (two dots).
    
-   <!-- id:usrlocalbinpython-cant-open-file-homecontainerapppy--errno-2-no-such-file-or-directory -->
    
    ### /usr/local/bin/python: can't open file '/home/container/App.py' : \[Errno 2\] No such file or directory
    
    You didn't set `PY APP FILE` in the `Startup` tab. Set it to `main.py`.
