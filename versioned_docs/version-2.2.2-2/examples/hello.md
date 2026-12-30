---
id: "examples-hello"
slug: /examples/hello
title: "Hello"
description: "Модуль который будет реагировать на команду .hello и изменять сообщение на \"ПРИВЕЕЕТ!!!\""
---

# Hello

Модуль который будет реагировать на команду `.hello` и изменять сообщение на _"ПРИВЕЕЕТ!!!"_

```python title="Hello/__init__.py" showLineNumbers
from utils import *

async def main(app: Client, mod: Module):

    cmd = mod.cmd
    
    @cmd('hello')
    async def _hello(_, msg: M):
        await msg.edit("ПРИВЕЕЕТ!!!")

```

```yaml title="Hello/manifest.yaml" showLineNumbers
module_name: Hello

version: 1.0.0
native_RimTUB_version: 2.2
available_RimTUB_versions:
    - 2.2

description: |
    Модуль для говорения "ПРИВЕЕЕТ!!!"

author: RimTUB_Docs example (@RimMirK)


sections:
    _:
        commands:
            - names: [hello]
              description: Сказать "ПРИВЕЕЕТ!!!"


```
