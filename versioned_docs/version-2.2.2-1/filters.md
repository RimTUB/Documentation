---
id: "filters"
slug: /filters
title: "Filters"
description: "Filters in RimTUB work exactly the same as in the original Kurigram. Kurigram documentation is available here."
---

# Filters

Filters in RimTUB work exactly the same as in the original Kurigram. Kurigram documentation is available [here](https://docs.kurigram.live/topics/use-filters/). No additional actions are required, unlike custom handlers.

<!-- id:additional-filters -->

## Additional Filters

* * *

<!-- id:account_filter -->

### `account_filter`

Filters messages by the current client's ID.

**Arguments**:

-   `id` (_int_) — Client ID (e.g., `client.me.id`).

**Returns**: _Filter_ — A filter that allows only messages from the specified client.

* * *

<!-- id:text_filter -->

### `text_filter`

Filters by **exact** text match of the message.

**Arguments**:

-   `text` (_str | List\[str\]_) — Expected text or a list of texts.

**Returns**: _Filter_ — A filter that checks if the message text matches the specified text.

* * *

<!-- id:thread_filter -->

### `thread_filter`

Filters messages by thread ID (message thread ID).

**Arguments**:

-   `message_thread_id` (_int_) — Thread ID (`Message.message_thread_id`).

**Returns**: _Filter_ — A filter that allows only messages from the specified thread.
