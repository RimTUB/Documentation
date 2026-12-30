---
id: "module"
slug: /module
title: "Module"
description: "Объект модуля передается в главную функцию модуля."
---

# Module

Объект модуля передается в главную функцию модуля.

```python title="Module/__init__.py" showLineNumbers {3}
from utils import *

async def main(app: Client, mod: Module):
    pass

```

Через данный объект осуществляется все основные действия с модулем: Регистрация команд, отправка кнопок, получения группы, и т.д.

* * *

<!-- id:параметры -->

## Параметры

-   `name` (_str_) - Название модуля
    
-   `path` (_pathlib.Path_) - путь к папке модуля, для работы с файлами
    
    <span id="db_path"></span>
    
-   `db_path` (_pathlib.Path_) - путь к SQL базе данных модуля. cм. [SQL DataBase (db)](/ru/docs/storages/db)
    
-   `db` (_ModuleDB_) - SQL База данных. см. [SQL DataBase (db)](/ru/docs/storages/db)
    
    <span id="st"></span>
    
-   `st` (_DictStorage_) - Временное хранилище на базе словаря. см. [Временное хранилище (st)](/ru/docs/storages/st)
    
    <span id="logger"></span>
    
-   `logger` (_logging.Logger_) - логгер модуля. Все логи следует выводить через него.
    
-   `manifest` (_dict_) - загруженные данные из manifest.yaml
    
-   `group` (_int_) - Основная группа модуля. Используется в обработчиках
    
    <span id="cmd"></span>
    
-   `cmd` (_NCmd_) - Объект для регистрирования обработчиков команд.
    
    см. [Обработчики команд](/ru/docs/commands_handlers)
    
    **Пример**
    
    ```python title="Module/__init__.py" showLineNumbers {5,7}
    from utils import *
    
    async def main(app: Client, mod: Module):
    
        cmd = mod.cmd
    
        @cmd(['cmd', 'my_command'])
        async def _cmd(_, msg: M):
            pass
    ```
    

* * *

<!-- id:методы -->

## Методы

-   <!-- id:get_group -->
    
    ### `get_group`
    
    Возвращает **новую** группу модуля для обработчиков
    
    **Аргументы**: нет
    
    **Возвращает**: _str_ - новая группа модуля
    
-   <!-- id:add_task -->
    
    ### `add_task`
    
    Добавляет задачу в очередь выполнения (ev.create\_task)
    
    **Пример**:
    
    ```python
    async def worker(arg):
        pass
    
    mod.add_task(worker(arg))
    ```
    
    **Аргументы**:
    
    -   `coro` (_Coroutine_) - Корутина, которую нужно выполнить.
    
    **Возвращает**: _asyncio.Task_ - объект задачи
    
-   <!-- id:async-prepare_buttons -->
    
    ### async `prepare_buttons`
    
    Подготавливает кнопки. Cм. [Кнопки](/ru/docs/buttons)
    
    **Аргументы**:
    
    -   `buttons` (_Buttons_) - кнопки которые нужно подготовить
    
    **Возвращает**: _Buttons_ - подготовленные кнопки
    
-   <!-- id:async-send_buttons -->
    
    ### async `send_buttons`
    
    Отправляет кнопки в определенный чат. Cм. [Кнопки](/ru/docs/buttons)
    
    **Аргументы**:
    
    -   `chat_id` (_str|int_) - чат ID или username чата куда отправить кнопки
    -   `text` (_str_) - текст сообщения
    -   `buttons` (_Buttons_) - кнопки
    -   `photo` (необязательно) - файловый объект (в том числе открытый локальный файл), `BytesIO` или Telegram `file_id`. Строка с путём будет воспринята как `file_id`, поэтому локальный файл сначала открой.
    -   `caption` (необязательно) - подпись к фотографии
    -   `**kwargs` - Параметры для передачи `Client.send_inline_bot_result`
    
    **Возвращает**: _Message_ - отправленное сообщение
    

* * *

<!-- id:декораторы -->

## Декораторы

-   <!-- id:on_ready -->
    
    ### `on_ready`
    
    Декоратор который вызывается когда юб запущен
    
    См. [@mod.on\_ready](/ru/docs/mod/on_ready)
    
    **Пример**:
    
    ```python title="Module/__init__.py" showLineNumbers {5}
    from utils import *
    
    async def main(app: Client, mod: Module):
        
        @mod.on_ready
        async def _onr(app: Client):
            mod.logger.info("RimTUB запустился!")
    ```
    
-   <!-- id:callback -->
    
    ### `callback`
    
    Обработчик колбеков. см. [Кнопки](/ru/docs/buttons)
    
    **Аргументы**:
    
    -   `callback_data` (_Optional_, _str_) - Точное совпадение колбек даты
    -   `startswith` (_Optional_, _str_) - начало колбек даты.
    -   `group` (_Optional_, _int_) - Группа обработчика
    -   `is_private` (_Optional_, _bool_) = _True_ - Приватная кнопка.
    -   `allowed_ids` (_Optional_, _List\[int\]_) - Если `is_private==True`: user\_ids тех, кто может нажимать на кнопку
    -   `message` (_Optional_, _str_) = _`'Это не твоя кнопка!'`_ - Если `is_private==True`: Сообщение, которое выведется если доступ к кнопке запрещен
    -   `show_alert` (_Optional_, _bool_) = _True_ - Если `is_private==True`: Выводить ли сообщение об ошибке в виде окна, или нет (параметр `show_alert` в `Client.answer_callback_query`)  
    
    :::info
    Если ни `callback_data` ни `startswith` не будут указаны - то будут приниматься все колбеки
    :::
