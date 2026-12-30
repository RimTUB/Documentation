---
id: "formatting"
slug: /formatting
title: "Formatting"
description: "RimTUB uses HTML markup for formatting messages."
---

# Formatting

RimTUB uses HTML markup for formatting messages.

:::warning
It is strongly recommended to use the formatting functions (described here) for text formatting.

<!-- id:why -->

#### Why?

-   **Security**: When using formatting functions, all input text is escaped, preventing formatting errors.
-   **Compatibility**: If formatting in Pyrogram is updated (e.g., tag or attribute names change), you won't need to rewrite all formatting.
:::

<!-- id:quick-summary-of-formatting-functions -->

### Quick Summary of Formatting Functions

| Function | Description | Example |
| --- | --- | --- |
| `escape("<text & <<>")` | Escapes text for substitution. Built into all formatting functions. | `&lt;text &amp; &lt;&lt;&gt;` |
| `code('text')` | Monospaced text. Can be copied with a click. | `text` |
| `pre('code', "py")` | Code block with syntax highlighting. | `code` |
| `emoji(5404799425245626483, "🌟")` | Premium emoji. The ID can be retrieved using the `.emjs` command. | ![🌟](/img/recovered/d8ab2e48155da4a6.png) |
| `bq("text", True)` | Blockquote. If the second argument is _True_, the quote can be collapsed/expanded. | 
> text

 |
| `blockquote("text", True)` | Same as `bq`. | 

> text

 |
| `b('text')` | Bold text. | **text** |
| `i('text')` | Italic text. | _text_ |
| `s('text')` | Strikethrough text. | ~text~ |
| `u('text')` | Underlined text. | text |
| `a('text', 'https://t.me/RimTUB')` | Hyperlink. | [text](https://t.me/RimTUB) |
| `spoiler('text')` | Spoiler. Text will only be revealed upon clicking. | _not displayable_ |

<!-- id:all-functions -->

## All Functions

<!-- id:escape -->

### `escape`

Escapes special HTML characters in a string.

**Arguments**:

-   `text` (_str_): Text to escape.

**Returns**: _str_ - Escaped text.

**Example**:

```python
escape("<notag>Test & Test</notag>")
```

* * *

<!-- id:format_tag -->

### `format_tag`

Generates an HTML tag.

**Arguments**:

-   `tag_name` (_str_): Tag name, e.g., "a" or "div".
-   `content` (_str_) = _""_: Tag content.
-   `escape_content` (_bool_) = _True_: Whether to escape the content.
-   `close_tag` (_bool_) = _True_: Whether a closing tag is needed.
-   `kwargs` (_dict_): Tag attributes.

**Returns**: _str_ - Generated HTML tag.

**Example**:

```python
format_tag('new_formatting_on_TG', 'test text', color="Red")
```

* * *

<!-- id:code -->

### `code`

Creates an HTML tag for code.

**Arguments**:

-   `text` (_str_): Code to place inside the tag.
-   `escape_html` (_bool_) = _True_: Whether to escape HTML in the code.

**Returns**: _str_ - Generated HTML tag for code.

**Example**:

```python
code('print("Hello World")')
```

* * *

<!-- id:pre -->

### `pre`

Generates an HTML tag for displaying a code block.

**Arguments**:

-   `text` (_str_): Code to display inside the tag.
-   `lang` (_str_) = _""_: Programming language.
-   `escape_html` (_bool_) = _True_: Whether to escape HTML.

**Returns**: _str_ - Generated HTML tag for displaying a code block.

**Example**:

```python
pre('print("Hello World")', lang="python")
```

* * *

<!-- id:blockquote -->

### `blockquote`

Creates an HTML tag for a blockquote.

**Arguments**:

-   `text` (_str_): Text to place inside the tag.
-   `expandable` (_bool_) = _False_: Whether the quote can be expanded.
-   `escape_html` (_bool_) = _True_: Whether to escape HTML.

**Returns**: _str_ - Generated HTML tag for a blockquote.

**Example**:

```python
blockquote('This is a quote.', expandable=True)
```

* * *

<!-- id:bq -->

### `bq`

Same as `blockquote`. Creates an HTML tag for a blockquote.

**Arguments**:

-   `text` (_str_): Text to place inside the tag.
-   `expandable` (_bool_) = _False_: Whether the quote can be expanded.
-   `escape_html` (_bool_) = _True_: Whether to escape HTML.

**Returns**: _str_ - Generated HTML tag for a blockquote.

**Example**:

```python
bq('This is a blockquote.', expandable=True)
```

* * *

<!-- id:b -->

### `b`

Creates an HTML tag for bold text.

**Arguments**:

-   `text` (_str_): Text to place inside the tag.
-   `escape_html` (_bool_) = _True_: Whether to escape HTML.

**Returns**: _str_ - Generated HTML tag for bold text.

**Example**:

```python
b('Bold text')
```

* * *

<!-- id:i -->

### `i`

Creates an HTML tag for italic text.

**Arguments**:

-   `text` (_str_): Text to place inside the tag.
-   `escape_html` (_bool_) = _True_: Whether to escape HTML.

**Returns**: _str_ - Generated HTML tag for italic text.

**Example**:

```python
i('Italic text')
```

* * *

<!-- id:a -->

### `a`

Creates an HTML tag for a hyperlink.

**Arguments**:

-   `text` (_str_): Link text.
-   `url` (_str_) = _""_: URL for the link.
-   `escape_html` (_bool_) = _True_: Whether to escape HTML.

**Returns**: _str_ - Generated HTML tag for a hyperlink.

**Example**:

```python
a('Click Here', 'https://example.com')
```

* * *

<!-- id:u -->

### `u`

Creates an HTML tag for underlined text.

**Arguments**:

-   `text` (_str_): Text to place inside the tag.
-   `escape_html` (_bool_) = _True_: Whether to escape HTML.

**Returns**: _str_ - Generated HTML tag for underlined text.

**Example**:

```python
u('Underlined text')
```

* * *

<!-- id:s -->

### `s`

Creates an HTML tag for strikethrough text.

**Arguments**:

-   `text` (_str_): Text to place inside the tag.
-   `escape_html` (_bool_) = _True_: Whether to escape HTML.

**Returns**: _str_ - Generated HTML tag for strikethrough text.

**Example**:

```python
s('Strikethrough text')
```

* * *

<!-- id:spoiler -->

### `spoiler`

Creates an HTML tag for a spoiler.

**Arguments**:

-   `text` (_str_): Text to place inside the tag.
-   `escape_html` (_bool_) = _True_: Whether to escape HTML.

**Returns**: _str_ - Generated HTML tag for a spoiler.

**Example**:

```python
spoiler('This is a spoiler')
```

* * *

<!-- id:emoji -->

### `emoji`

Creates an HTML tag for a premium emoji.

**Arguments**:

-   `id` (_int_): ID of the custom emoji.
-   `emoticon` (_str_): Standard emoji to display if the user doesn't have Telegram Premium.

**Returns**: _str_ - Generated HTML tag for the custom emoji.

**Example**:

```python
emoji(5404799425245626483, "🌟")
```

* * *

<!-- id:remove_emoji_tags -->

### `remove_emoji_tags`

Removes premium emojis from text.

**Arguments**:

-   `text` (_str_): Text containing emojis.

**Returns**: _str_ - Text without emojis.

**Example**:

```python
text_with_emojis = f"RimTUB {emoji(5404799425245626483, '🌟')}"
text = remove_emoji_tags(text_with_emojis)
# text = 'RimTUB 🌟'
```
