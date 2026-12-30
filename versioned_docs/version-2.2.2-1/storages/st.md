---
id: "storages-st"
slug: /storages/st
title: "Temporary Storage (st)"
description: "Temporary storage is used for temporarily storing data. All data is stored in RAM and is not preserved after restarting the system."
---

# Temporary Storage (st)

Temporary storage is used for temporarily storing data. All data is stored in RAM and is not preserved after restarting the system.

You can store absolutely anything, as this storage is based on a dictionary.

Access to local storage is available via [`mod.st`](/docs/2.2.2-1/module#parameters).

<!-- id:setting-values -->

## Setting Values

You can set a value either using the `set` method:

> **Arguments**:
> 
> -   `__key` (_str_) - key
> -   `__value` (_Any_) - value
> 
> **Returns**: _None_
> 
> **Example**:
> 
> ```python
> mod.st.set('count', 20)
> ```

Or directly, like a regular dictionary:

> **Example**:
> 
> ```python
> mod.st['count'] = 20
> ```

<!-- id:retrieving-values -->

## Retrieving Values

Retrieve values just like from a dictionary. Either using `get`:

> **Arguments**:
> 
> -   `key` (_Any_) - key
> -   `default` (_Any_) = _None_ - Returned if the key is not found
> 
> **Returns**: _Any_ - Value of the key
> 
> **Example**:
> 
> ```python
> mod.st.get('count', 0)
> ```

Or like this:

> **Example**:
> 
> ```python
> mod.st['count']
> ```

<!-- id:deleting-values -->

## Deleting Values

Delete values using `del`:

> **Example**:
> 
> ```python
> del mod.st['count']
> ```
