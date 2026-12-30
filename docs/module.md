---
id: "module"
slug: /module
title: "Module"
description: "The module object is passed to the main function of the module."
---

# Module

The module object is passed to the main function of the module.

```python title="Module/__init__.py" showLineNumbers {3}
from utils import *

async def main(app: Client, mod: Module):
    pass

```

This object is used for all main actions with the module: registering commands, sending buttons, obtaining groups, etc.

* * *

<!-- id:parameters -->

## Parameters

-   `name` (_str_) - The name of the module
    
-   `path` (_pathlib.Path_) - Path to the module folder for working with files
    
    <span id="db_path"></span>
    
-   `db_path` (_pathlib.Path_) - Path to the module's SQL database. See [SQL DataBase (db)](/docs/storages/db)
    
-   `db` (_ModuleDB_) - SQL Database. See [SQL DataBase (db)](/docs/storages/db)
    
    <span id="st"></span>
    
-   `st` (_DictStorage_) - Temporary storage based on a dictionary. See [Temporary Storage (st)](/docs/storages/st)
    
    <span id="logger"></span>
    
-   `logger` (_logging.Logger_) - Module logger. All logs should be output through it.
    
-   `manifest` (_dict_) - Loaded data from manifest.yaml
    
-   `group` (_int_) - The main group of the module. Used in handlers
    
    <span id="cmd"></span>
    
-   `cmd` (_NCmd_) - Object for registering command handlers.
    
    See [Command Handlers](/docs/commands_handlers)
    
    **Example**
    
    ```python title="Module/__init__.py" showLineNumbers {5,7}
    from utils import *
    
    async def main(app: Client, mod: Module):
    
        cmd = mod.cmd
    
        @cmd(['cmd', 'my_command'])
        async def _cmd(_, msg: M):
            pass
    ```
    

* * *

<!-- id:methods -->

## Methods

-   <!-- id:get_group -->
    
    ### `get_group`
    
    Returns a **new** group of the module for handlers
    
    **Arguments**: None
    
    **Returns**: _str_ - A new group of the module
    
-   <!-- id:add_task -->
    
    ### `add_task`
    
    Adds a task to the execution queue (ev.create\_task)
    
    **Example**:
    
    ```python
    async def worker(arg):
        pass
    
    mod.add_task(worker(arg))
    ```
    
    **Arguments**:
    
    -   `coro` (_Coroutine_) - Coroutine to be executed.
    
    **Returns**: _asyncio.Task_ - Task object
    
-   <!-- id:async-prepare_buttons -->
    
    ### async `prepare_buttons`
    
    Prepares buttons. See [Buttons](/docs/buttons)
    
    **Arguments**:
    
    -   `buttons` (_Buttons_) - Buttons to be prepared
    
    **Returns**: _Buttons_ - Prepared buttons
    
-   <!-- id:async-send_buttons -->
    
    ### async `send_buttons`
    
    Sends buttons to a specific chat. See [Buttons](/docs/buttons)
    
    **Arguments**:
    
    -   `chat_id` (_str|int_) - Chat ID or username of the chat to send buttons to
    -   `text` (_str_) - Message text
    -   `buttons` (_Buttons_) - Buttons
    -   `photo` (optional) - File object (including an opened local file), `BytesIO`, or Telegram `file_id`. A path string is treated as a `file_id`, so open local files first.
    -   `caption` (optional) - Caption for the photo
    -   `**kwargs` - Parameters for `Client.send_inline_bot_result`
    
    **Returns**: _Message_ - Sent message
    

* * *

<!-- id:decorators -->

## Decorators

-   <!-- id:on_ready -->
    
    ### `on_ready`
    
    A decorator that is called when the bot is launched
    
    See [@mod.on\_ready](/docs/mod/on_ready)
    
    **Example**:
    
    ```python title="Module/__init__.py" showLineNumbers {5}
    from utils import *
    
    async def main(app: Client, mod: Module):
        
        @mod.on_ready
        async def _onr(app: Client):
            mod.logger.info("RimTUB has started!")
    ```
    
-   <!-- id:callback -->
    
    ### `callback`
    
    Callback handler. See [Buttons](/docs/buttons)
    
    **Arguments**:
    
    -   `callback_data` (_Optional_, _str_) - Exact match of callback data
    -   `startswith` (_Optional_, _str_) - Beginning of callback data.
    -   `group` (_Optional_, _int_) - Handler group
    -   `is_private` (_Optional_, _bool_) = _True_ - Private button.
    -   `allowed_ids` (_Optional_, _List\[int\]_) - If `is_private==True`: user\_ids of those who can press the button
    -   `message` (_Optional_, _str_) = _`'This is not your button!'`_ - If `is_private==True`: Message displayed if access to the button is denied
    -   `show_alert` (_Optional_, _bool_) = _True_ - If `is_private==True`: Whether to display the error message as a popup or not (parameter `show_alert` in `Client.answer_callback_query`)  
    
    :::info
    If neither `callback_data` nor `startswith` are specified, all callbacks will be accepted.
    :::
