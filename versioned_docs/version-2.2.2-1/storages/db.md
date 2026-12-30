---
id: "storages-db"
slug: /storages/db
title: "SQL Database (db)"
description: "The primary, persistent storage. SQLite database is used."
---

# SQL Database (db)

The primary, persistent storage. SQLite database is used.

Each module has its own database (and each account has its own). These databases are located at `/databases/<ModuleName>/database_<user_id>.db`. This path can be obtained using [`mod.db_path`](/docs/2.2.2-1/module#parameters).

<!-- id:methods -->

## Methods

<!-- id:set-get-system -->

## **Set-Get** System

Data is stored in a key-value format. Only simple data types and structures can be stored: `str`, `int`, `float`, `bool`, `None`, `list`, `dict`.

:::info
Below, the term _Any_ refers to the aforementioned simple data types and structures.
:::

-   <!-- id:async-set -->
    
    ### async `set`
    
    Sets a value.
    
    **Arguments**:
    
    -   `variable` (_str_) - Name of the variable (key).
    -   `value` (_Any_) - Value.
    
    **Returns**: _None_
    
    **Example**:
    
    ```python
    await mod.db.set('count', 10)
    ```
    
-   <!-- id:async-get -->
    
    ### async `get`
    
    Retrieves a value. If no record with the specified key exists, `default` is returned.
    
    **Arguments**:
    
    -   `variable` (_str_) - Name of the variable (key).
    -   `default` (_optional_) = _None_ - Default value to return if `variable` is not found.
    
    **Returns**: _Any_ - The value of the variable.
    
    **Example**:
    
    ```python
    count = await mod.db.get('count', 0)
    ```
    
-   <!-- id:async-getall -->
    
    ### async `getall`
    
    Retrieves all values.
    
    **Arguments**:
    
    -   `default` (_optional_) = _None_ - Default value to return if no variables exist in the database.
    
    **Returns**: _List\[str, Any\]_ - A dictionary of values where keys are variable names.
    
    **Example**:
    
    ```python
    all_values = await mod.db.getall()
    ```
    
-   <!-- id:async-remove--delete -->
    
    ### async `remove` / `delete`
    
    Deletes a variable from the database.
    
    **Arguments**:
    
    -   `variable` (_str_) - Name of the variable to delete.
    
    **Returns**: _None_
    
    **Example**:
    
    ```python
    await mod.db.remove('count')
    ```
    

<!-- id:sql -->

## SQL

In addition to set-get, you can use the SQL database directly via SQL queries!

-   <!-- id:async-sql -->
    
    ### async `sql`
    
    Executes an SQL query.
    
    **Arguments**:
    
    -   `sql` (_str_) - SQL query.
    -   `asdict` (_optional_, _bool_) = _False_ - Return results as a dictionary (column: value).
    -   `**params` - Values to pass into the SQL query.
    
    :::danger
    Always use query parameters (`**params`) for value substitution!
    
    **Do not insert data directly using f-strings or `+`, as this opens vulnerabilities for SQL injection.**
    
    ✅ **Correct:**
    
    ```python
    await mod.db.sql("SELECT * FROM users WHERE age > :age", age=18)
    ```
    
    ❌ **Incorrect:**
    
    ```python
    await mod.db.sql(f"SELECT * FROM users WHERE age > {age}")  # Vulnerable!!!!
    ```
    
    Passing parameters via `**params` automatically protects against attacks and ensures code safety.
    :::
    
    **Returns**: _None_ | _Tuple\[Tuple\[Any\]\]_ | _Dict\[str, Any\]_ - The result of the SQL query.
    
    :::info
    If the query returns data, the output will be as follows:
    
    -   With `asdict=True`: `[\{column: value, ...\}, ...]`
    -   With `asdict=False`: `[(value1, value2, ...), ...]`
    :::
    
    **Example**:
    
    ```python
    result = await mod.db.sql("SELECT id, name FROM users WHERE age > :age", asdict=True, age=18)
    # Example result: [{"id": 1, "name": "Alice"}, {"id": 2, "name": "Bob"}]
    ```
    

<!-- id:examples -->

## Examples:

:::info
The following examples are taken from the **MineEvoMiner** module (version 2.5) by third-party developer [@Kotcananacom](https://t.me/Kotcananacom).
:::

```python title="MineEvoMiner/miner/mine.py, lines 25-42" showLineNumbers {5,6,7,13,14}
# When the client is running
async def stats_ready(app: Client, mod: Module):
    AutoStopTimer(app, mod)
    mod.add_task(miner(app, mod))
    if await mod.db.get('mine', False):
        await mod.db.set('start_mine', time.time())
    await mod.db.sql("CREATE TABLE IF NOT EXISTS mineevo_stats (type_case TEXT, type_bust TEXT, count INTEGER, timee TEXT)")
    await initialization_found(app, mod)

    
# Enable/disable beautiful formatting for found cases
async def beautiful_case_found(app: Client, msg: Message, mod: Module):
    beautiful = await mod.db.get('beautiful_found', False)
    await mod.db.set('beautiful_found', not beautiful)
    if beautiful:
        await msg.edit(f"{Emojis.YES_2} {b('Beautiful formatting for found cases disabled')}")
    else:
        await msg.edit(f"{Emojis.YES} {b('Beautiful formatting for found cases enabled')}")
```

```python title="MineEvoMiner/miner/mine.py, lines 161-177" showLineNumbers {3,4,6,8,9,10,13,15,16,17}
# Enable/disable mining
async def mine_cmd(app: Client, msg: Message, mod: Module):
    mine = await mod.db.get('mine', False)
    clicks = await mod.db.get('clicks', 0)
    get_mine_bot_value = await get_mine_bot(mod)
    await mod.db.set('mine', not mine)
    if mine:
        await mod.db.set('end_mine', time.time())
        start = await mod.db.get('start_mine', 0)
        end = await mod.db.get('end_mine', 0)
        if end > start:
            session_time = end - start
            total_time = await mod.db.get('mine_total_time', 0)
            total_time += session_time
            await mod.db.set('mine_total_time', total_time)
        cases = await mod.db.sql("SELECT type_case, SUM(count) FROM mineevo_stats WHERE timee BETWEEN :start_time AND :end_time GROUP BY type_case", start_time=start, end_time=end)
        busts = await mod.db.sql("SELECT type_bust, SUM(count) FROM mineevo_stats WHERE timee BETWEEN :start_time AND :end_time GROUP BY type_bust", start_time=start, end_time=end)

```
