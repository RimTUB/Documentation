---
id: "utils"
slug: /utils
title: "utils"
description: "get_root"
---

# Utils - все дополнительные функции RimTUB

<!-- id:get_root -->

## `get_root`

Возвращает путь к директории, в которой находится RimTUB.

**Аргументы**:

-   `as_path` (_bool_) = _False_ - Если `True` то результат вернется в виде pathlib.Path. Если `False` - в виде строки

**Возвращает**: _str|Path_ - путь к корню RimTUB

**Пример**:

-   Windows
-   Linux
-   macOS

```python
print(get_root()) # D:\RimTUB
```

```python
print(get_root()) # /root/RimTUB
```

```python
print(get_root()) # /root/RimTUB
```

<!-- id:get_args -->

## `get_args`

Извлекает аргументы из текста.

**Аргументы**:

-   `text` (_str_) - исходный текст с аргументами.
-   `default` (_Any_) = _''_ значение по умолчанию, если аргумент отсутствует.

**Возвращает**: _str|Any_ - строка с аргументом или значение по умолчанию.

**Пример**:

```python
# msg.text = '.command some text'
text = get_args(msg.text)
print(text) # some text
```

<!-- id:parse_args -->

## `parse_args`

Парсит строку аргументов и разделяет на позиционные, флаги и параметры с ключами и значениями.

:::warning
на данный момент даная функция работает некорректно 👍
:::

**Аргументы**:

-   `input_str` (_str_) - строка с аргументами, разделёнными пробелами.

**Возвращает**: _Tuple\[List\[str\], List\[str\], Dict\[str, Any\]\]_ - список позиционных аргументов, список флагов, словарь параметров.

**Пример**:

```python
# msg.text = '.command some text -photo -size X'
args, flags, kwargs = parse_args(get_args(msg.text))
print(args) # ['some', 'text']
print(flags) # ['-photo']
print(kwargs) # {'-size': 'X'}
```

<!-- id:pnum -->

## `pnum`

Приводит число к целому, если оно эквивалентно по значению, иначе оставляет дробным.  
Если простыми словами, убирает `.0`

**Аргументы**:

-   `num` (_int | float_) - число для преобразования.

**Возвращает**: _int | float_ - преобразованное число.

**Пример**:

```python
print(pnum(5.5)) # 5.0
print(pnum(9.0)) # 9
```

<!-- id:fnum -->

## `fnum`

Форматирует число с разделением тысяч, если оно больше или равно указанному порогу. Возвращает число как строку без запятой, если оно меньше порога

**Аргументы**:

-   `num` (_int_) - число для преобразования.
-   `threshold` (_int_) - пороговое значение для разделения тысяч.

**Возвращает**: _int | float_ - отформатированное число в виде строки.

**Пример**:

<!-- id:sec_to_str -->

## `sec_to_str`

Преобразует количество секунд в строковое представление формата "д.ч.м.с."

**Аргументы**:

-   `seconds` (_int_) - количество секунд для преобразования.
-   `round` (_bool_) = _True_ - округлять ли число секунд до целого (по умолчанию True).

**Возвращает**: _str_ - строка, представляющая время.

**Пример**:

```python
print(sec_to_str(66666)) # 18ч. 31m. 6c.
```

<!-- id:plural -->

## `plural`

Определяет правильную форму слова в зависимости от количества.

**Аргументы**:

-   `count` (_int_) - количество объектов.
-   `words` (_List\[str\]_) - список форм слова (ед.ч., дв., мн.).

**Возвращает**: _str_ - правильная форма слова.

**Пример**:

```python
module = ['модуль', 'модуля', 'модулей']
plural(1,  module) # модуль
plural(3,  module) # модуля
plural(15, module) # модулей
```

<!-- id:restart -->

## `restart`

Перезапускает RimTUB

:::warning
Это системная функция. Трогать её не рекомендуется.
:::

**Аргументы**:

-   `app_id` (_int_) - ID клиента
-   `chat_id` (_int_) = _None_ - (опционально) идентификатор чата для изменения сообщения.
-   `msg_id` (_int_) = _None_ - (опционально) идентификатор сообщения для изменения.

**Возвращает**: _None_

<!-- id:async-check_ping -->

## async `check_ping`

Проверяет пинг, отправляя сообщение самому себе и измеряя задержку.

**Аргументы**:

-   `app` (_Client_) - объект приложения, через который выполняется отправка сообщения.

**Возвращает**: _float_ - значение пинга в миллисекундах.

**Пример**:

```python
await check_ping(app) # 82.3
```

<!-- id:get_numbers_from_string -->

## `get_numbers_from_string`

Извлекает все числа из строки.

**Аргументы**:

-   `string` (_str_) - строка для поиска чисел.

**Возвращает**: _List\[float\]_ - список чисел

**Пример**:

```python
text = "Было 15 яблок по 123.4 г каждое, и 1 бан весом 200 грамм"
get_numbers_from_string(text) # [15.0, 123.4, 1.0, 200.0]
```

<!-- id:find_function_by_id -->

## `find_function_by_id`

Ищет функцию по её идентификатору в памяти.

**Аргументы**:

-   `func_id` (_int_) - идентификатор функции.

**Возвращает**: _Callable | None_ - функция, если найдена. None если нет. \`

<!-- id:tail -->

## `tail`

Получает последние n строк из файла.

**Аргументы**:

-   `f` (_TextIO_) - объект файла.
-   `lines` (_int_) = _1_ - количество строк для извлечения.
-   `_buffer` (_int_) = _4098_ - размер буфера чтения.

**Возвращает**: \_\_ -

**Пример**:

```text title="file.txt"
Какой-то
текст
где много
срок и
вот тут
есть
последние
две строки
```

```python
with open('file.txt', 'r', encoding='utf-8') as f:
    print(tail(f, 2)) # последние\nдве строки
```

<!-- id:try_ -->

## `try_`

Универсальная функция для обработки исключений, выполняет разные действия в зависимости от результата.

**Аргументы**:

-   `func_to_try` (_Callable_) - основная функция, которую нужно выполнить.
-   `func_to_except` (_Callable_) = _None_ - функция, выполняемая при исключении (по умолчанию None).
-   `func_to_else` (_Callable_) = _None_ - функция, выполняемая, если исключение не возникло (по умолчанию None).
-   `func_to_finally` (_Callable_) = _None_ - функция, выполняемая в любом случае после завершения основной функции (по умолчанию None).
-   `default` (_Any_) = _None_ - значение по умолчанию, возвращаемое при исключении (по умолчанию None).

**Возвращает**: _Any_ - результат выполнения функций.

**Пример**:

```python
try_(os.remove(path)) # Пробуем удалить. Если будет ошибка (файл не найден) нам все равно.
```

<!-- id:get_tree -->

## `get_tree`

Рекурсивно строит дерево файлов и директорий в указанной папке.  
Аналог команды `TREE` на **Windows**

**Аргументы**:

-   `directory` (_str_) - путь к директории, для которой строится дерево.
-   `prefix` (_str_) = _""_ - строка префикса для отображения уровней вложенности (по умолчанию пустая строка).
-   `html` (_bool_) = _False_ - форматировать ли результат как HTML (по умолчанию False).

**Возвращает**: _str_ - строковое представление дерева директорий и файлов.

**Пример**:

```python
print(get_tree(get_root() / 'plugins' / 'MineEvoMiner'))
```

```text title="Вывод"
├── .rimtubignore
├── helplist.py
├── manifest.yaml
├── miner
│   ├── inline.py
│   ├── mine.py
│   ├── scripts.py
│   └──__init__.py
├── stats
│   └── stat.py
├── utils
│   ├── emj.py
│   ├── prettier.py
│   ├── scripts.py
│   ├── types.py
│   └── __init__.py
└── __init__.py
```

<!-- id:find_file -->

## `find_file`

Ищет файл с самым похожим именем в указанной директории и её подпапках.

**Аргументы**:

-   `filename` (_str_) - имя файла, который необходимо найти.
-   `search_path` (_str_) - путь к директории, в которой будет осуществляться поиск.
-   `max_depth` (_int_) = _None_ - максимальная глубина рекурсивного поиска (по умолчанию нет ограничения).
-   `extensions` (_List\[str\]_) = _None_ - список расширений для фильтрации (по умолчанию любые файлы).
-   `case_sensitive` (_bool_) = _False_ - учитывать ли регистр имени файла (по умолчанию False).
-   `default` (_Any_) = _None_ - значение по умолчанию, возвращаемое при отсутствии файла.

**Возвращает**: _str | Any_ - полный путь к самому похожему файлу или значение default, если файл не найден.

**Пример**:

```python title="UBLog/__init__.py, lines 27-28"
logfile = get_args(msg.text, 'general')
file = find_file(logfile, 'logs', 1, ['.log'])
```

<!-- id:find_directory -->

## `find_directory`

Ищет директорию с самым похожим именем в указанной директории и её подпапках.

**Аргументы**:

-   `dirname` (_str_) - имя директории, которую необходимо найти.
-   `search_path` (_str_) - путь к директории, в которой будет осуществляться поиск.
-   `max_depth` (_int_) = _None_ - максимальная глубина рекурсивного поиска (по умолчанию нет ограничения).
-   `case_sensitive` (_bool_) = _False_ - учитывать ли регистр имени директории (по умолчанию False).
-   `default` (_Any_) = _None_ - значение по умолчанию, возвращаемое при отсутствии директории.

**Возвращает**: _str | Any_ - полный путь к самой похожей директории или значение default, если директория не найдена.

**Пример**:

```python title="ModuleHelper/__init__.py, line 316"
module_path = Path(find_directory(name, 'plugins', 1))
```

<!-- id:install_requirements -->

## `install_requirements`

**Аргументы**:

-   `requirements` (_dict_) - Словарь, где ключи это то, как библиотеку импортировать, а значения - как скачивать через pip

**Возвращает**: _None_

**Пример**:

```python
requirements = {
    "telebot": "pyTelegramBotAPI==4.26.0"
}
install_requirements(requirements)
```

<!-- id:read_yaml -->

## `read_yaml`

Чтение YAML файла

**Аргументы**:

-   `file_path` (_str_) - Путь к YAML файлу

**Возвращает**: _dict_ - Данные в виде словаря

**Ошибки**:

-   `FileNotFoundError` - когда файл не найден
-   `yaml.scanner.ScannerError` - при ошибке парсинга

**Пример**:

```python title="/utils/modify_pyrogram_client.py, line 228, in load_module"
manifest = read_yaml(Path(get_root(), 'plugins', module_name, 'manifest.yaml')) or {}
```

<!-- id:singleton -->

## `singleton`

Декоратор для реализации паттерна Singleton.

**Аргументы**: нет

**Возвращает**: _type_ - Класс-обертка для получения единственного экземпляра класса.

**Пример**:

```python title="/utils/helplist.py, lines 220-221"
@singleton
class HelpList:
   ...
```

<!-- id:save_pickle -->

## `save_pickle`

Сохраняет данные в pickle storage

См. [Хранилища данных > Pickle хранилище (pickle storage)](/ru/docs/2.2.2-1/storages/pickle)

**Аргументы**:

-   `path` (_pathlib.Path|str_) - путь к файлу.
    
    :::tip
    Сохранять файлы желательно либо в папке `/storage`, либо в папке модуля.
    :::
    
-   `data` (_Any_) - Python объект который нужно сохранить
-   `ttl` (_int_) = _Значение в конфиге (`DEFAULT_PICKLE_STORAGE_FILES_TTL`) (= 259200 = 3 дня)_ - Время жизни файла в секундах. По прошествии этого времени файл будет автоматически удалён. Рекомендуется устанавливать не более 7 дней (604800 секунд)

**Возвращает**: _pathlib.Path_ - полный путь к файлу.

**Пример**:

```python title="SomeModule/__init__.py" showLineNumbers
data = mod # сохраним весь объект модуля, почему бы и нет ¯\_(ツ)_/¯

storage_folder = mod.path / 'storage'
storage_folder.mkdir(parents=True, exist_ok=True) # создаем папку если ее еще нет
path = storage_folder / "module_obj.pkl"

# Сохраняю данные без указания TTL,  
# чтобы использовалось значение по умолчанию  
# (пользователь может изменить его в конфиге)
path = save_pickle(path, data)

mod.logger.info(f"Сохранил объект модуля в {path}")
```

<!-- id:load_pickle -->

## `load_pickle`

Загружает данные из pickle storage

См. [Хранилища данных > Pickle хранилище (pickle storage)](/ru/docs/2.2.2-1/storages/pickle)

**Аргументы**:

-   `path` (_pathlib.Path|str_) - путь к файлу.

**Возвращает**: _Any_ - данные

**Пример**:

```python title="SomeModule/__init__.py"
path = mod.path / 'storage' / 'module_obj.pkl'
loaded_mod = load_pickle(path)
```

<!-- id:cleanup_expired_storage_files -->

## `cleanup_expired_storage_files`

Удаляет устаревшие storage pickle файлы по TTL

:::warning
Это системная функция. Трогать её не рекомендуется.
:::

**Аргументы**: нет

**Возвращает**: _None_

<!-- id:generate_random_identifier -->

## `generate_random_identifier`

Генерирует случайную комбинацию чисел указанной длинны

**Аргументы**:

-   `length` (_int_) = _10_ - длинна строки

**Возвращает**: _str_ - сгенерированная комбинация

**Пример**:

```python
print(generate_random_identifier()) # GXNgL0VQYV
```
