---
id: module_structure
slug: /module_structure
title: Module Structure
description: A module in the project is a folder with Python files in the plugins directory.
---

# Module Structure

A module in the project is a folder with Python files in the `plugins` directory.  
The module folder is your small state. You can do whatever you want there, split your code into as many files as you need. Need additional files? Upload them! Need storage somewhere? Create your own storage! Just make sure to specify what should be passed and what should not in the [`.rimtubignore`](#rimtubignore).

:::info
- The folder should be named in **CamelCase**. For example, `ExampleModule`.
- The module name should reflect its functionality. For example, `PythonRunner`, `TimeTools`, `Terminal`.
- Funny-sounding names are welcome. For example, `Carbonara` (from Carbon).
:::

First create the folder. Then add `__init__.py` and `manifest.yaml`; these two files are required. Add `requirements.txt` only when your module needs a third-party package.

```text
plugins/
└── ExampleModule/
    ├── __init__.py       # required: module code
    ├── manifest.yaml     # required: module metadata
    ├── requirements.txt  # optional: third-party packages
    └── .rimtubignore     # optional: files excluded when sharing
```

This complete example converts a duration such as `2m` into seconds. It uses `pytimeparse2`, the same package used by RimTUB's built-in Calculator module.

<!-- id:__init__py -->

## `__init__.py`

The main file of the module. It must include the `main(app, mod)` function. Declare handlers inside that function. Import optional heavy packages inside the command that needs them.

```python title="plugins/ExampleModule/__init__.py" showLineNumbers
from utils import *


async def main(app: Client, mod: Module):
    @mod.cmd("seconds")
    async def seconds(_, msg: M):
        from pytimeparse2 import parse

        parts = msg.text.split(maxsplit=1)
        if len(parts) != 2:
            await msg.edit("Usage: .seconds 2m")
            return

        value = parse(parts[1])
        if value is None:
            await msg.edit("Invalid duration")
            return
        await msg.edit(f"{value} seconds")
```

<!-- id:manifestyaml -->

## `manifest.yaml`

All technical information about the module. This file contains all the details about the module: version, author, developer, dependencies, help list, etc.

1. Set `module_name` to the exact folder name and choose the module's own `version`.
2. Fill in `native_RimTUB_version`, `available_RimTUB_versions` and `online_check_RimTUB_versions` as shown below. These fields are reserved for future use and currently have little effect, but we recommend including them in the manifest.
3. Add `description`, `author` and `sections`. The `sections` field builds the module's Help List: add the commands and features users should see in `.help`. List the same command names in `sections` and `@mod.cmd`. See [HelpList](/docs/helplist#sections) for sections, arguments and features.
4. If you have third-party dependencies, add `check_requirements` as shown below.

```yaml title="plugins/ExampleModule/manifest.yaml" showLineNumbers
module_name: ExampleModule
version: 1.0.0

native_RimTUB_version: 2.4
available_RimTUB_versions:
  - 2.4
online_check_RimTUB_versions: Off

description: Converts a duration into seconds.
author: Your name

sections:
  _:
    commands:
      - names: [seconds]
        arguments:
          - {text: duration, req: Yes}
        description: Convert a duration such as 2m into seconds.

check_requirements: |
  import pytimeparse2
```

The three RimTUB-version fields above are not yet a reliable compatibility check. Do not treat their presence as proof that a module works on a given version; test the module yourself. The original manifest fields `description`, `author` and `sections` retain their meaning; `sections` registers Help List entries.

<span id="manifest-yaml--requirements"></span>

## `requirements.txt` and dependency checks

1. Create `requirements.txt` inside the module folder, not in RimTUB's root. List each third-party package on its own line. Prefer a compatible range unless an exact version is necessary:

```text title="plugins/ExampleModule/requirements.txt"
pytimeparse2>=1.7.1,<2
```

2. Add `check_requirements` to `manifest.yaml` if you want to skip installation when the package is already available. Write **Python code that can run on its own**: usually `import package` or an import plus a version check. Import the Python module name, which may differ from the name in `requirements.txt` (for example, `Pillow` installs as `PIL`). If you require a particular API or version, make the check fail when it is missing, for example with `assert`.
3. RimTUB runs this code in a separate process **when the module has a `requirements.txt` file**. Exit code 0 means the requirements are ready and installation is skipped. An import error, failed assertion or other nonzero exit code causes RimTUB to install the packages from that file. Without `check_requirements`, the file is installed when the module loads. The check itself does not install anything and should not perform network requests or other side effects.
4. Do not add the old `requirements:` mapping to new manifests. It still works when no requirements file exists, but is deprecated and logs a warning.

If the file lists several packages, import **each** one in `check_requirements`. A failed check installs the entire `requirements.txt`, not just the missing package. Write package specifications such as `Pillow>=13,<14` in the text file; write Python statements such as `from PIL import Image` in the manifest. Do **not** put `pip install` commands inside the check.

If your module only uses RimTUB and the Python standard library, omit both `requirements.txt` and `check_requirements`.

<!-- id:rimtubignore -->

## `.rimtubignore`

The `.rimtubignore` file is used in the module to specify which files and directories should be ignored when sending the module (for example, with the `.sm` command). This is similar to the `.gitignore` file in Git, which excludes certain files or folders from version control.

You can learn more about such files [here](https://git-scm.com/docs/gitignore). Create the file if you need it, then list paths to exclude:

```gitignore title="plugins/ExampleModule/.rimtubignore"
*.log
tmp/
config/secrets.json
```

For lazy imports and file-processing patterns, see [Optimizing Modules](/docs/optimization).
