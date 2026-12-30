---
id: examples-worker
slug: /examples/worker
title: Фоновый воркер
description: Безопасно запусти периодическую задачу через on_ready и add_task.
---

# Фоновый воркер

Безопасно запусти периодическую задачу через on_ready и add_task.

1. Создай два файла ниже и запусти RimTUB.
2. Проверь лог: раз в минуту появляется heartbeat.
3. Не жди бесконечный воркер в on_ready; зарегистрируй его через mod.add_task.

## Структура файлов

```text
plugins/Heartbeat/
├── __init__.py
└── manifest.yaml
```

## Код модуля

```python title="plugins/Heartbeat/__init__.py" showLineNumbers {14}
import asyncio
from utils import *

async def main(app: Client, mod: Module):
    async def heartbeat():
        while True:
            mod.logger.info("Heartbeat: воркер работает")
            # sleep отдаёт управление и позволяет отменить задачу.
            await asyncio.sleep(60)

    @mod.on_ready
    async def start_worker(_):
        # RimTUB отслеживает задачу для очистки модуля.
        mod.add_task(heartbeat())
```

## Манифест

```yaml title="plugins/Heartbeat/manifest.yaml" showLineNumbers
module_name: Heartbeat
version: 1.0.0

native_RimTUB_version: 2.4
available_RimTUB_versions:
  - 2.4
online_check_RimTUB_versions: Off

description: Безопасно запусти периодическую задачу через on_ready и add_task.
author: Ваше имя

sections:
  _:
    features:
      - title: Периодический heartbeat
        description: Пишет heartbeat в лог.
```

Не создавай второй неуправляемый цикл при каждой перезагрузке. RimTUB отслеживает задачи, запущенные через mod.add_task.

## Как это работает

- on_ready вызывается после готовности клиента, а не при импорте.
- add_task запускает корутину, не блокируя старт.
- asyncio.sleep отдаёт управление и позволяет RimTUB отменить задачу.

