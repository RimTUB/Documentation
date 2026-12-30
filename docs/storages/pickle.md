---
id: "storages-pickle"
slug: /storages/pickle
title: "Pickle Storage"
description: "In addition to permanent and temporary storage, there is also short-term storage. Data can be stored here for 3-7 days. All data is stored in Pickle file format, meaning almost any Python object can be stored."
---

# Pickle Storage

In addition to permanent and temporary storage, there is also short-term storage. Data can be stored here for 3-7 days. All data is stored in Pickle file format, meaning almost any Python object can be stored.

This storage is primarily used by the system, but it can also be used in modules.

<!-- id:saving-data -->

## Saving Data

Data is saved using the `save_pickle` function:

**Arguments**:

-   `path` (_pathlib.Path|str_) - the file path.
    
    :::tip
    It is recommended to save files either in the `/storage` folder or in the module folder.
    :::
    
-   `data` (_Any_) - the Python object to save.
-   `ttl` (_int_) = _Default value from config (`DEFAULT_PICKLE_STORAGE_FILES_TTL`) (= 259200 = 3 days)_ - The file's time-to-live in seconds. After this time, the file will be automatically deleted. It is recommended to set this to no more than 7 days (604800 seconds).

**Returns**: _pathlib.Path_ - the full path to the file.

**Example**:

```python title="SomeModule/__init__.py" showLineNumbers
data = mod  # Save the entire module object, why not ¯\_(ツ)_/¯

storage_folder = mod.path / 'storage'
storage_folder.mkdir(parents=True, exist_ok=True)  # Create the folder if it doesn't exist
path = storage_folder / "module_obj.pkl"

# Save data without specifying TTL,  
# so the default value is used  
# (the user can change it in the config)
path = save_pickle(path, data)

mod.logger.info(f"Saved module object to {path}")
```

<!-- id:loading-data -->

## Loading Data

Data can be retrieved using `load_pickle`:

**Arguments**:

-   `path` (_pathlib.Path|str_) - the file path.

**Returns**: _Any_ - the data.

**Example**:

```python title="SomeModule/__init__.py"
path = mod.path / 'storage' / 'module_obj.pkl'
loaded_mod = load_pickle(path)
```

<!-- id:deleting-data -->

## Deleting Data

Simply delete the file, for example:

```python title="SomeModule/__init__.py" showLineNumbers
file_path = mod.path / 'storage' / 'module_obj.pkl'
if file_path.exists():
    file_path.unlink()
```

or:

```python title="SomeModule/__init__.py" showLineNumbers
import os

file_path = mod.path / 'storage' / 'module_obj.pkl'
if os.path.exists(file_path):
    os.remove(file_path)
```

Or just wait for the file to delete itself after the TTL expires 😁
