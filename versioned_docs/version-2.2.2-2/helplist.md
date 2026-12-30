---
id: "helplist"
slug: /helplist
title: "HelpList"
description: "HelpList is a structure containing information about commands, features, and other details about a module. It includes descriptions of each module, feature, or command, their arguments, usage examples, and explanations. This tool helps users navigate the commands and features of a module and use its functionality correctly."
---

# HelpList

> HelpList is a structure containing information about commands, features, and other details about a module. It includes descriptions of each module, feature, or command, their arguments, usage examples, and explanations. This tool helps users navigate the commands and features of a module and use its functionality correctly.

Starting from version 2.2, the HelpList is defined in the [manifest.yaml](/docs/module_structure#manifestyaml) file.

<!-- id:sections -->

## `sections`

The module's HelpList. Contains descriptions of all commands and features, divided into sections. This is a required field.

**Format**:

```yaml title="manifest.yaml" showLineNumbers
sections:
  <section_1>:
    description: <section description> # optional
    commands:                          # list of commands (optional if only features are present)
      - names: [<alias_1>, <alias_2>]  # command aliases. What you need to type for the command to work. Specified without a prefix
        description: <command description>
        arguments:
          - {text: <argument description>, req: Yes|No} # list of arguments, if any
    features:                          # list of features (optional)
      - title: <title>
        description: <description>
```

* * *

<!-- id:section-_ -->

### Section `_`

If the module contains only one section, it is specified under `_`. This is the main section and is always displayed first.

* * *

<!-- id:commands -->

### `commands`

A list of all available commands in the section.

**Command format**:

-   `names` — list of command aliases
-   `description` — brief description
-   `arguments` (optional) — list of arguments

**Arguments**:

-   `text` — description of the argument (how it appears in usage)
-   `req` — `Yes` if the argument is required, `No` if not

Example:

```yaml
commands:
  - names: [mdelay, md]
    arguments:
      - {text: delay, req: No}
    description: Set/view delay
```

* * *

<!-- id:features -->

### `features`

An optional list of module features. Displayed after commands.

**Format**:

```yaml
features:
  - title: Title
    description: Description
```

* * *

<!-- id:multiple-sections -->

### Multiple sections

You can add additional sections with descriptions and their own commands. For example:

```yaml
sections:
  _: # main
    commands: [...]
  logging: # additional
    description: Commands for logging
    commands: [...]
```
