---
id: "utils"
slug: /utils
title: "utils"
description: "get_root"
---

# Utils - All Additional Functions of RimTUB

<!-- id:get_root -->

## `get_root`

Returns the path to the directory where RimTUB is located.

**Arguments**:

-   `as_path` (_bool_) = _False_ - If `True`, the result is returned as a `pathlib.Path`. If `False`, it is returned as a string.

**Returns**: _str|Path_ - the root path of RimTUB.

**Example**:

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

Extracts arguments from text.

**Arguments**:

-   `text` (_str_) - the source text containing arguments.
-   `default` (_Any_) = _''_ - default value if the argument is missing.

**Returns**: _str|Any_ - the argument string or the default value.

**Example**:

```python
# msg.text = '.command some text'
text = get_args(msg.text)
print(text) # some text
```

<!-- id:parse_args -->

## `parse_args`

Parses an argument string and separates it into positional arguments, flags, and key-value parameters.

:::warning
This function currently works incorrectly 👍
:::

**Arguments**:

-   `input_str` (_str_) - the string with arguments separated by spaces.

**Returns**: _Tuple\[List\[str\], List\[str\], Dict\[str, Any\]\]_ - list of positional arguments, list of flags, dictionary of parameters.

**Example**:

```python
# msg.text = '.command some text -photo -size X'
args, flags, kwargs = parse_args(get_args(msg.text))
print(args) # ['some', 'text']
print(flags) # ['-photo']
print(kwargs) # {'-size': 'X'}
```

<!-- id:pnum -->

## `pnum`

Converts a number to an integer if it is equivalent in value; otherwise, keeps it as a float.  
In simple terms, removes `.0`.

**Arguments**:

-   `num` (_int | float_) - the number to convert.

**Returns**: _int | float_ - the converted number.

**Example**:

```python
print(pnum(5.5)) # 5.5
print(pnum(9.0)) # 9
```

<!-- id:fnum -->

## `fnum`

Formats a number with thousand separators if it is greater than or equal to the specified threshold.  
Returns the number as a string without a comma if it is below the threshold.

**Arguments**:

-   `num` (_int_) - the number to format.
-   `threshold` (_int_) - the threshold value for thousand separators.

**Returns**: _str_ - the formatted number.

**Example**:

<!-- id:sec_to_str -->

## `sec_to_str`

Converts a number of seconds into a string representation in the format "d.h.m.s."

**Arguments**:

-   `seconds` (_int_) - the number of seconds to convert.
-   `round` (_bool_) = _True_ - whether to round the number of seconds to an integer (default is True).

**Returns**: _str_ - the string representing the time.

**Example**:

```python
print(sec_to_str(66666)) # 18h. 31m. 6s.
```

<!-- id:plural -->

## `plural`

Determines the correct form of a word based on the quantity.

**Arguments**:

-   `count` (_int_) - the number of objects.
-   `words` (_List\[str\]_) - list of word forms (singular, dual, plural).

**Returns**: _str_ - the correct word form.

**Example**:

```python
module = ['module', 'modules', 'modules']
plural(1,  module) # module
plural(3,  module) # modules
plural(15, module) # modules
```

<!-- id:restart -->

## `restart`

Restarts RimTUB.

:::warning
This is a system function. It is not recommended to modify it.
:::

**Arguments**:

-   `app_id` (_int_) - client ID.
-   `chat_id` (_int_) = _None_ - (optional) chat ID for modifying a message.
-   `msg_id` (_int_) = _None_ - (optional) message ID for modification.

**Returns**: _None_

<!-- id:async-check_ping -->

## async `check_ping`

Checks the ping by sending a message to itself and measuring the delay.

**Arguments**:

-   `app` (_Client_) - the application object used to send the message.

**Returns**: _float_ - the ping value in milliseconds.

**Example**:

```python
await check_ping(app) # 82.3
```

<!-- id:get_numbers_from_string -->

## `get_numbers_from_string`

Extracts all numbers from a string.

**Arguments**:

-   `string` (_str_) - the string to search for numbers.

**Returns**: _List\[float\]_ - list of numbers.

**Example**:

```python
text = "There were 15 apples weighing 123.4 g each, and 1 jar weighing 200 grams."
get_numbers_from_string(text) # [15.0, 123.4, 1.0, 200.0]
```

<!-- id:find_function_by_id -->

## `find_function_by_id`

Searches for a function by its identifier in memory.

**Arguments**:

-   `func_id` (_int_) - the function identifier.

**Returns**: _Callable | None_ - the function if found, or `None` if not.

<!-- id:tail -->

## `tail`

Gets the last n lines from a file.

**Arguments**:

-   `f` (_TextIO_) - the file object.
-   `lines` (_int_) = _1_ - the number of lines to extract.
-   `_buffer` (_int_) = _4098_ - the buffer size for reading.

**Returns**: _str_ - the extracted lines.

**Example**:

```text title="file.txt"
Some
text
with many
lines and
here are
the last
two lines
```

```python
with open('file.txt', 'r', encoding='utf-8') as f:
        print(tail(f, 2)) # last\ntwo lines
```

<!-- id:try_ -->

## `try_`

A universal function for exception handling, performing different actions depending on the result.

**Arguments**:

-   `func_to_try` (_Callable_) - the main function to execute.
-   `func_to_except` (_Callable_) = _None_ - the function executed on exception (default is None).
-   `func_to_else` (_Callable_) = _None_ - the function executed if no exception occurs (default is None).
-   `func_to_finally` (_Callable_) = _None_ - the function executed in any case after the main function (default is None).
-   `default` (_Any_) = _None_ - the default value returned on exception (default is None).

**Returns**: _Any_ - the result of the executed functions.

**Example**:

```python
try_(os.remove(path)) # Attempts to delete. If an error occurs (file not found), it doesn't matter.
```

<!-- id:get_tree -->

## `get_tree`

Recursively builds a tree of files and directories in the specified folder.  
Equivalent to the `TREE` command on **Windows**.

**Arguments**:

-   `directory` (_str_) - the path to the directory for which the tree is built.
-   `prefix` (_str_) = _""_ - the prefix string for displaying nesting levels (default is an empty string).
-   `html` (_bool_) = _False_ - whether to format the result as HTML (default is False).

**Returns**: _str_ - the string representation of the directory and file tree.

**Example**:

```python
print(get_tree(get_root() / 'plugins' / 'MineEvoMiner'))
```

```text title="Output"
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

Searches for the file with the most similar name in the specified directory and its subfolders.

**Arguments**:

-   `filename` (_str_) - the name of the file to find.
-   `search_path` (_str_) - the path to the directory where the search is performed.
-   `max_depth` (_int_) = _None_ - the maximum depth of recursive search (default is no limit).
-   `extensions` (_List\[str\]_) = _None_ - list of extensions for filtering (default is any files).
-   `case_sensitive` (_bool_) = _False_ - whether to consider case sensitivity in the file name (default is False).
-   `default` (_Any_) = _None_ - the default value returned if the file is not found.

**Returns**: _str | Any_ - the full path to the most similar file or the default value if not found.

**Example**:

```python title="UBLog/__init__.py, lines 27-28"
logfile = get_args(msg.text, 'general')
file = find_file(logfile, 'logs', 1, ['.log'])
```

<!-- id:find_directory -->

## `find_directory`

Searches for the directory with the most similar name in the specified directory and its subfolders.

**Arguments**:

-   `dirname` (_str_) - the name of the directory to find.
-   `search_path` (_str_) - the path to the directory where the search is performed.
-   `max_depth` (_int_) = _None_ - the maximum depth of recursive search (default is no limit).
-   `case_sensitive` (_bool_) = _False_ - whether to consider case sensitivity in the directory name (default is False).
-   `default` (_Any_) = _None_ - the default value returned if the directory is not found.

**Returns**: _str | Any_ - the full path to the most similar directory or the default value if not found.

**Example**:

```python title="ModuleHelper/__init__.py, line 316"
module_path = Path(find_directory(name, 'plugins', 1))
```

<!-- id:install_requirements -->

## `install_requirements`

Installs the required libraries.

**Arguments**:

-   `requirements` (_dict_) - A dictionary where keys are how to import the library, and values are how to install it via pip.

**Returns**: _None_

**Example**:

```python
requirements = {
        "telebot": "pyTelegramBotAPI==4.26.0"
}
install_requirements(requirements)
```

<!-- id:read_yaml -->

## `read_yaml`

Reads a YAML file.

**Arguments**:

-   `file_path` (_str_) - Path to the YAML file.

**Returns**: _dict_ - Data as a dictionary.

**Errors**:

-   `FileNotFoundError` - when the file is not found.
-   `yaml.scanner.ScannerError` - on parsing error.

**Example**:

```python title="/utils/modify_pyrogram_client.py, line 228, in load_module"
manifest = read_yaml(Path(get_root(), 'plugins', module_name, 'manifest.yaml')) or {}
```

<!-- id:singleton -->

## `singleton`

A decorator for implementing the Singleton pattern.

**Arguments**: None.

**Returns**: _type_ - A wrapper class to get a single instance of the class.

**Example**:

```python title="/utils/helplist.py, lines 220-221"
@singleton
class HelpList:
     ...
```

<!-- id:save_pickle -->

## `save_pickle`

Saves data to a pickle storage.

See [Data Storage > Pickle Storage](/docs/2.2.2-1/storages/pickle).

**Arguments**:

-   `path` (_pathlib.Path|str_) - the file path.
    
    :::tip
    It is recommended to save files either in the `/storage` folder or in the module folder.
    :::
    
-   `data` (_Any_) - Python object to save.
-   `ttl` (_int_) = _Config value (`DEFAULT_PICKLE_STORAGE_FILES_TTL`) (= 259200 = 3 days)_ - File lifetime in seconds. After this time, the file will be automatically deleted. It is recommended to set no more than 7 days (604800 seconds).

**Returns**: _pathlib.Path_ - the full file path.

**Example**:

```python title="SomeModule/__init__.py" showLineNumbers
data = mod # save the entire module object, why not ¯\_(ツ)_/¯

storage_folder = mod.path / 'storage'
storage_folder.mkdir(parents=True, exist_ok=True) # create the folder if it doesn't exist
path = storage_folder / "module_obj.pkl"

# Save data without specifying TTL,  
# so the default value is used  
# (the user can change it in the config)
path = save_pickle(path, data)

mod.logger.info(f"Saved module object to {path}")
```

<!-- id:load_pickle -->

## `load_pickle`

Loads data from a pickle storage.

See [Data Storage > Pickle Storage](/docs/2.2.2-1/storages/pickle).

**Arguments**:

-   `path` (_pathlib.Path|str_) - the file path.

**Returns**: _Any_ - the data.

**Example**:

```python title="SomeModule/__init__.py"
path = mod.path / 'storage' / 'module_obj.pkl'
loaded_mod = load_pickle(path)
```

<!-- id:cleanup_expired_storage_files -->

## `cleanup_expired_storage_files`

Deletes expired storage pickle files based on TTL.

:::warning
This is a system function. It is not recommended to modify it.
:::

**Arguments**: None.

**Returns**: _None_

<!-- id:generate_random_identifier -->

## `generate_random_identifier`

Generates a random combination of numbers of the specified length.

**Arguments**:

-   `length` (_int_) = _10_ - the length of the string.

**Returns**: _str_ - the generated combination.

**Example**:

```python
print(generate_random_identifier()) # GXNgL0VQYV
```
