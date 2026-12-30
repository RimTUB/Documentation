---
id: "config"
slug: /config
title: "config.yaml"
description: "🛠 How to Use Parameters"
---

# config.yaml

`config.yaml` is a **flat YAML mapping**: put every setting at the top level, without nesting it under the headings on this page. RimTUB loads this file from its root directory. `PHONES` and `BOT_TOKEN` are required; all other keys are optional and use defaults from `DefaultConfig` when omitted.

Start with this minimal structure, replacing the example values with your own:

```yaml title="config.yaml" showLineNumbers {1,4}
PHONES:
  - "+1234567890"

BOT_TOKEN: "123456:replace-with-your-token"
```

Add only the settings you want to change, for example `PREFIX: "!"` on a new top-level line. The headings below group settings **for reading**, not for nesting in YAML. Do not copy the repository's sample phone number or bot token unchanged.

The repository's example `config.yaml` sets `PLAY_SOUND: Yes` and `SHOW_NOTIFICATION: No`. Those are **example overrides**, not the defaults listed below; a value present in your file takes precedence over `DefaultConfig`.


<!-- id:-how-to-use-parameters -->

## 🛠 How to Use Parameters

To change RimTUB's behavior, simply add the desired parameter to the `config.yaml` file and specify its value using a colon.

For example, to disable sound:

```yaml
PLAY_SOUND: No
```

Values can be of different types:

-   **string** — plain text. Can be written with or without quotes if it contains only letters and numbers.  
    Example:
    
    ```yaml
    BOT_TOKEN: "123456:ABC-DEF"
    ```
    
-   **number** — integer or floating-point. Written without quotes.  
    Example:
    
    ```yaml
    API_ID: 22983860
    DMF_TIMEOUT: 2.5
    ```
    
-   **Yes / No** — enable or disable a setting.  
    Example:
    
    ```yaml
    SHOW_NOTIFICATION: Yes
    DISABLE_STARTUP_MESSAGE: No
    ```
    
-   **list** — multiple values. Written with indents and dashes.  
    Example:
    
    ```yaml
    PHONES:
      - "+380501234567"
      - "+79001234567"
    ```
    

If a parameter is not specified, the default value is used.  
Want to change something? Just add the necessary line and specify your value.

* * *

<!-- id:main-settings -->

## Main Settings

-   `PHONES` (list of strings): List of phone numbers from which RimTUB will be launched.
    
-   `BOT_TOKEN` (string): Telegram bot token from [BotFather](https://t.me/BotFather).
    
-   `PREFIX` (string): Prefix before commands.  
    **Default:** `"."`
    
-   `PLAY_SOUND` (Yes/No): Whether to play a sound when starting UB.  
    **Default:** `No`
    
-   `SHOW_NOTIFICATION` (Yes/No): Whether to show a notification when starting UB.  
    **Default:** `Yes`
    
-   `SHOW_HEADER_IN_HELP` (Yes/No): Whether to show the header in `.help`.  
    **Default:** `Yes`
    
-   `SHOW_MODULES_WITH_COMMAND_IN_HELP` (Yes/No): Whether to show the `.h` command before module names in `.help`.  
    **Default:** `Yes`

-   `DISABLE_DEFAULT_LINK_PREVIEW` (Yes/No): Disable link previews by default for the connected bot.  
    **Default:** `No`
    

* * *

<!-- id:telegram-api -->

## Telegram API

-   `API_ID` (number): Telegram API ID.  
    **Default:** `22983860`
    
-   `API_HASH` (string): Telegram API Hash.  
    **Default:** `"37c11863c1bf2330c0cc64d1755f9e60"`
    

* * *

<!-- id:logging -->

## Logging

-   `LOGGING_LEVEL` (logging level name): System logging level.  
    **Default:** `DEBUG`
    
-   `BOT_LOGGING_LEVEL` (logging level name): Bot logging level.  
    **Default:** `ERROR`
    
-   `DEFAULT_MODULE_LOGGING_LEVEL` (logging level name): Module logging level.  
    **Default:** `DEBUG`

When overriding these values in `config.yaml`, use names such as `LOGGING_LEVEL: INFO`, not numeric values. The loader resolves names through Python's `logging` module.
    

* * *

<!-- id:startup-behavior -->

## Startup Behavior

-   `DISABLE_STARTUP_MESSAGE` (Yes/No): Disable the welcome message at startup.  
    **Default:** `No`

<!-- id:resource-limits -->

## Startup and Inline Resource Limits

-   `DIALOGS_LIMIT` (integer): Number of dialogs preloaded when an account starts. This limits preload work; it does not disable dialog loading.  
    **Default:** `128`

-   `CLIENT_WORKERS` (integer): Number of client worker threads. A smaller value may reduce memory use but also throughput.  
    **Default:** `8`

-   `INLINE_OBJECT_TTL` (integer, seconds): Lifetime of temporary data used by inline buttons.  
    **Default:** `300`

* * *

<!-- id:time-delays -->

## Time Delays

-   `DMF_TIMEOUT` (number): Timeout intended for the `.dmf` hash-check request in seconds. The hash check is currently disabled, so this setting has no practical effect until that check is enabled.  
    **Default:** `5`
    
-   `DML_TIMEOUT` (number): Timeout for the `.dml` module download request in seconds.  
    **Default:** `5`

-   `NETWORK_RETRY_ATTEMPTS` (integer): Maximum attempts for retryable network requests.  
    **Default:** `3`

-   `NETWORK_RETRY_BACKOFF` (number, seconds): Initial delay before a retry; later delays grow exponentially.  
    **Default:** `0.5`

-   `MIN_INSTALL_FREE_BYTES` (integer, bytes): Minimum free space required before installing dependencies.  
    **Default:** `104857600` (100 MiB)
    

* * *

<!-- id:checks-and-whitelist -->

## Checks and Whitelist

:::warning
The hash-based authenticity check for `.dmf` is currently disabled in RimTUB's code. This does **not** make every setting in this section ineffective: `DISABLE_MODULE_CHECKING` changes whether the warning/confirmation is shown, and `DML_WHITELIST` affects warnings for download domains. Do not treat either option as proof that a module is safe.
:::

-   `CHECK_HASH_URL` (string): URL for hash verification.  
    **Default:** `"https://rimtub.pp.ua/api/checkHash/\{hash\}"`
    
-   `DML_WHITELIST` (list of strings): Domains that do not trigger the untrusted-source confirmation for `.dml`; other domains are not automatically blocked.  
    **Default:** `["rimtub.pp.ua"]`
    
-   `CHECK_VERSIONS_URL` (string): URL for retrieving available module versions.  
    **Default:** `"https://rimtub.pp.ua/api/getAvaiableRimTUBModuleVersions/\{module_name\}/\{module_version\}"`
    
-   `DISABLE_MODULE_VERSION_CHECKING` (Yes/No): Disable module version compatibility checks.  
    **Default:** `No`
    
-   `DISABLE_MODULE_CHECKING` (Yes/No): Disable module authenticity checks.  
    **Default:** `No`
    

* * *

<!-- id:proxy-support -->

## Proxy Support

-   `PROXY` (dictionary or null): Proxy server or `null` if not used.  
    **Default:** `null`

`PROXY` is an exception to the flat-value pattern: its **value** is a mapping. For a SOCKS5 proxy, add this top-level key and replace the example address and port:

```yaml title="config.yaml" showLineNumbers {1-4}
PROXY:
  scheme: socks5
  hostname: 127.0.0.1
  port: 1080
```

Add `username` and `password` under `PROXY` only if your proxy requires them. See [Kurigram's proxy formats](https://docs.kurigram.dev/topics/proxy/) for other schemes.

* * *

<!-- id:device-info-for-client -->

## Device Info (for client)

-   `CL_DEVICE_MODEL` (string): Device model.  
    **Default:** `'M2102J20SG'`
    
-   `CL_SYSTEM_VERSION` (string): System version.  
    **Default:** `'SDK 30'`
    
-   `CL_LANG_PACK` (string): Language pack name.  
    **Default:** `'android'`
    
-   `CL_LANG_CODE` (string): Language.  
    **Default:** `'ru'`
    
-   `CL_SYSTEM_LANG_CODE` (string): Full system language code.  
    **Default:** `'ru_RU'`
    
-   `CL_CLIENT_PLATFORM` (ClientPlatform): Client platform.  
    **Default:** `ClientPlatform.OTHER`

If you override `CL_CLIENT_PLATFORM` in YAML, write the enum member name such as `CL_CLIENT_PLATFORM: OTHER`, not Python code such as `ClientPlatform.OTHER`.
    

* * *

<!-- id:pickle-storage -->

## Pickle Storage

-   `PICKLE_STORAGE_META_FILE` (string): Metadata file.  
    **Default:** `'pickle_meta.json'`
    
-   `CLEANUP_EXPIRED_PICKLE_STORAGE_FILES_INTERVAL` (number): Cleanup interval in seconds.  
    **Default:** `3600`
    
-   `DEFAULT_PICKLE_STORAGE_FILES_TTL` (number): TTL for pickle files in seconds.  
    **Default:** `259200` (3 days)
    

* * *

<!-- id:logs -->

## Logs

-   `COMPRESS_OLD_LOGFILES` (Yes/No): Compress old log files.  
    **Default:** `Yes`
    
-   `AUTO_DELETE_OLD_LOGFILES` (Yes/No): Automatically delete old log files.  
    **Default:** `Yes`
    
-   `DELETE_LOGFILES_OLDER_THAN_DAYS` (number): Delete log files older than N days.  
    **Default:** `7`
