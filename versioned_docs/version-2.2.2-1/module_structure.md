---
id: "module_structure"
slug: /module_structure
title: "Module Structure"
description: "A module in the project is a folder with Python files in the plugins directory."
---

# Module Structure

A module in the project is a folder with Python files in the `plugins` directory.  
The module folder is your small state. You can do whatever you want there, split your code into as many files as you need. Need additional files? Upload them! Need storage somewhere? Create your own storage! Just make sure to specify what should be passed and what should not in the [`.rimtubignore`](#rimtubignore).

:::info
-   The folder should be named in **CamelCase**. For example, `ExampleModule`.
-   The module name should reflect its functionality. For example, `PythonRunner`, `TimeTools`, `Terminal`.
-   Funny-sounding names are welcome. For example, `Carbonara` (from Carbon).
:::

```python title="/RimTUB/"
.
└───plugins
    ├───Calculator
    │       __init__.py
    │       manifest.yaml
    │
    ├───Fishh
    │       __init__.py
    │       manifest.yaml
    │       worker.py
    │
    └───ExampleModule
        │   __init__.py
        │   manifest.yaml
        │   utils.py
        │   file.txt
        │   .rimtubignore
        │
        └───dir
            | ...
        

```

In the module folder, **you must** have the `__init__.py` and `manifest.yaml` files.

<!-- id:__init__py -->

## `__init__.py`

The main file of the module. It must include the following function:

```python
async def main(app: Client, mod: Module):
```

In this function, handlers are declared.

Example `__init__.py`

```python title="Hello/__init__.py" showLineNumbers
from utils import *

async def main(app: Client, mod: Module):

    cmd = mod.cmd
    
    @cmd('hello')
    async def _hello(_, msg: M):
        await msg.edit("HELLO!!!")

```

* * *

<!-- id:manifestyaml -->

## `manifest.yaml`

All technical information about the module. This file contains all the details about the module: version, author, developer, dependencies, help list, etc.

-   `module_name` (_str_) - The module's name. It should match the folder name.
-   `version` (_str_) - The module's version.
-   `native_RimTUB_version` (_str_) - The original version of RimTUB for which the module was written.
-   `available_RimTUB_versions` (_list of str_) - List of RimTUB versions on which the module works.
-   `online_check_RimTUB_versions` (_boolean_) - Whether to check for online available versions of RimTUB that the module works on.
-   `description` (_str_) - A description of the module.
-   `author` (_str_) - The module's author.
-   `sections` (_dict_) - Help list registration (see Help List).
-   <span id="manifest-yaml--requirements"></span>
    
    `requirements` (_dict\[str: str\]_) - Dependencies (see Dependencies).

Example `manifest.yaml`

```yaml title="TestM/manifest.yaml" showLineNumbers
module_name: TestM

version: 2.2-1.0.0
native_RimTUB_version: 2.2
available_RimTUB_versions:
    - 2.2
    - dev-2.2
online_check_RimTUB_versions: Off

description: |
    Test module for module developers.

author: built-in (@RimMirK)

sections:
    _:
        commands:
            - names: [test, t]
              arguments:
                  - {text: required argument,   req: Yes}
                  - {text: Optional argument, req: No }
              description: Test
            - {
                names: [ulala, ula],
                arguments: ~,
                description: Ulala
            }
        features:
            - title: Title
              description: Description
    testing:
        description: Test part

requirements:
    telebot:
        check: import telebot; telebot.__version__ == '4.26.0'
        install: pyTelegramBotAPI==4.26.0
```

* * *

<!-- id:rimtubignore -->

## `.rimtubignore`

The `.rimtubignore` file is used in the module to specify which files and directories should be ignored when sending the module (for example, with the `.sm` command). This is similar to the `.gitignore` file in Git, which excludes certain files or folders from version control.

You can learn more about such files [here](https://git-scm.com/docs/gitignore).

Example `.rimtubignore`

```gitignore title="TestM/.rimtubignore" showLineNumbers
# Ignore all .log files
*.log

# Ignore the folder with temporary files
tmp/

# Ignore the confidential configuration file
config/secrets.json
```
