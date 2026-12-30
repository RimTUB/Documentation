---
id: "buttons"
slug: /buttons
title: "Buttons"
description: "Tools for sending and handling inline buttons in RimTUB."
---

# Buttons

In RimTUB 2.4, `mod.send_buttons` can also send a photo with inline buttons. Pass the image as `photo` and its text as `caption`:

```python
await mod.send_buttons(
    msg.chat.id,
    "Photo message",
    buttons,
    photo=photo,
    caption="Photo caption",
)
```

`photo` accepts a file object, `BytesIO`, or Telegram `file_id`. Open a local file in binary mode and pass the file object: a path string is treated as a `file_id`. Additional sending options can be passed as keyword arguments. See the complete [Photo with Buttons](/docs/examples/photo-buttons) example.

RimTUB provides tools for working with inline buttons.

Telegram personal accounts cannot create buttons, so a linked bot and inline mode are used for their creation.

* * *

<!-- id:data-types -->

## Data Types

<!-- id:class-buttons -->

### class `Buttons`

Creates a set of inline buttons.

**Arguments**:

-   `inline_keyboard` (_list\[Button\]_) - A list of button rows, where each row is a list of `Button` objects.
-   `general_extra_data` (_dict_, optional) = _None_ - Additional data applied to all buttons.

**Example**:

```python
buttons = Buttons([
    [ # first row of buttons
        Button('Hello', callback_data='hello'), # first button in the row
        Button('Copy', copy_text='copied!') # second button in the row
    ],
    [ # second row of buttons
        Button('Link', url='https://example.com') # first button in the row
    ]
])
```

![How buttons look in TG](https://i.imgur.com/2UJUnUo.png)

<!-- id:class-button -->

### class `Button`

Creates an individual inline button with various parameters.

**Arguments**:

-   `text` (_str_) - The button text.
-   `callback_data` (_str_, optional) - Callback identifier for handling clicks.
-   `url` (_str_, optional) - A URL opened when the button is clicked.
-   `copy_text` (_str_, optional) - Text copied when the button is clicked.
-   `extra_data` (_dict_, optional) - Additional data passed to the `@mod.callback` handler.

**Example**:

```python
button = Button('Click me', callback_data='click')
```

* * *

<!-- id:sending-buttons -->

## Sending Buttons

Buttons should be sent using the `send_buttons` method. Read more [here](/docs/module#async-send_buttons).

**Example**:

```python
await mod.send_buttons(
    msg.chat.id,
    "Here are your buttons!",
    buttons,
    message_thread_id=msg.message_thread_id
)
```

* * *

<!-- id:handling-button-clicks -->

## Handling Button Clicks

To handle button clicks, specify `callback_data` in the button. This callback can be tracked using the `@mod.callback` decorator.

```python
@mod.callback('hello')
async def _hello(c: C):
    await c.answer("Hello!", True)
```

Read more about this decorator [here](/docs/module#callback).

* * *

<!-- id:passing-data -->

## Passing Data

Often, you need to pass some data through buttons. There are two ways to do this, each with its pros and cons.

<!-- id:extra-data -->

### Extra Data

Buttons with `callback_data` support an additional `extra_data` field, where arbitrary data in `dict` format can be passed. This data is available **only** to the handler and is not displayed in `callback_data`. It is serialized using `pickle` and stored for 3 days, after which it is automatically deleted. The lifetime can be changed in the configuration via the `DEFAULT_STORAGE_FILES_TTL` parameter.

**Pros**:

-   Can store any Python objects.
-   No size limitations.
-   Data is not visible in `callback_data`.
-   Easily accessible in the handler.

**Cons**:

-   Takes up disk space.
-   Harder to debug.
-   Data is stored for a limited time.

**Example**:

```python showLineNumbers {6}
buttons = Buttons([
    [
        Button(
            'Private button with a secret',
            callback_data='private',
            extra_data={'secret': 8}
        )
    ]
])
```

```python showLineNumbers {5}
@mod.callback('private')
async def _private(c: C):
    if c.from_user.id != app.me.id: # make the button private, only for yourself
        return await c.answer("This is not your button!", True)
    secret = c.extra_data.get('secret')
    await c.answer(f"Your secret: {secret}")
```

<!-- id:using-callback_data -->

### Using `callback_data`

You can also pass data through `callback_data`. Simply embed it directly into the callback text, separating it with a colon (`:`), for example.

**Pros**:

-   Data is stored indefinitely.
-   Easy to debug.
-   Convenient for passing small data, such as IDs.
-   Does not clutter memory.

**Cons**:

-   Only strings can be passed.
-   Strong length limitation. (The maximum length of the entire callback data is calculated using the formula `64-(module name length)-12` characters).
-   Data is visible to others.
-   You will need to extract this data yourself.

**Example**:

```python showLineNumbers {1,6}
my_id = 1234567890
buttons = Buttons([
    [
        Button(
            'Pass ID in callback data',
            callback_data=f'id:{my_id}',
        )
    ]
])
```

```python showLineNumbers {4}
# Check the start of the callback data
@mod.callback(startswith='id') 
async def _id(c: C):
    my_id = int(c.data.split(':')[-1])

    await c.answer(f"Your ID: {my_id}")
```

* * *

<!-- id:modifying-messages-and-buttons -->

## Modifying Messages and Buttons

<!-- id:modifying-message-text -->

### Modifying Message Text

A message can be modified without sending a new one by replacing its content and buttons.

:::warning
Telegram quirk: When modifying text, you must resend the buttons, or they will disappear.
:::

Text modification is done using standard Kurigram methods, but you need to prepare the buttons first using the `prepare_buttons` method. Read more about the method [here](/docs/module#async-prepare_buttons).

```python
buttons = await mod.prepare_buttons(buttons)
await c.edit_message_text(new_text, reply_markup=buttons)
```

<!-- id:modifying-buttons -->

### Modifying Buttons

You can modify not only the message text but also the buttons themselves.

Button modification is done using standard Kurigram methods, but you need to prepare the buttons first using the `prepare_buttons` method. Read more about the method [here](/docs/module#async-prepare_buttons).

```python
new_buttons = await mod.prepare_buttons(new_buttons)
await c.edit_message_reply_markup(new_buttons)
```

* * *

<!-- id:private-buttons -->

## Private Buttons

Sometimes you need to make a button private so that no one else can press it.

This is implemented with a simple ID check.

```python showLineNumbers {3}
@mod.callback('private')
async def _private(c: C):
    if c.from_user.id != app.me.id: # check if the client's ID matches the ID of the person pressing the button
        return await c.answer("This is not your button!", True)
```

* * *

<!-- id:examples -->

## Examples

See [Examples > Buttons](/docs/examples/buttons)
