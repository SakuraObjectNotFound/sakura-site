---
title: "Clip in ONNX — a one-element change"
description: "In test_clip (opset 13), flat index 30 of x goes from 0.1549474 to 1.154947. Guess how far the change travels. The output count stops at one."
pubDate: 2026-02-22
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["AI Engineering", "ONNX", "Model Testing"]
featured: false
draft: false
summaryZh: "ONNX Clip（opset 13，test_clip）中，x 展平后下标 30 处的值从 0.1549474 改为 1.154947。先猜变化会传多远。揭晓答案，输出只动了一处。"
---

Values beyond the same bound can map to an identical output.

At flat index 30 in `x`, change `0.1549474` to `1.154947`. One value changes in `y`.

## Inputs and operator settings
| Input | Type | Shape | First values |
|---|---|---|---|
| `x` | `float32` | `[3, 4, 5]` | `1.764052, 0.4001572, 0.978738, 2.240893` |
| `min` | `float32` | `[]` | `-1` |
| `max` | `float32` | `[]` | `1` |

This node uses default attributes.

## Run the experiment
```shell
python -m pip install onnx==1.18.0 numpy==2.2.6 protobuf==5.29.5
```

```python
from onnx_lab import probe

probe("test_clip", 30)
```

## What changed in the output

```text
x[flat 30]: 0.1549474 -> 1.154947
y: [3, 4, 5] -> [3, 4, 5]
changed = 1
first [1, 2, 0]: 0.1549474 -> 1
```

## Try a different input position

```python
probe("test_clip", 0)
```

```text
x[flat 0]: 1.764052 -> 2.764052
y: [3, 4, 5] -> [3, 4, 5]
changed = 0
```

## Sources and further reading
- [2025-05-12 · ONNX 1.18.0 · test_clip](https://github.com/onnx/onnx/tree/v1.18.0/onnx/backend/test/data/node/test_clip)
- [2025-05-12 · ONNX 1.18.0](https://github.com/onnx/onnx/releases/tag/v1.18.0)
- [2026-02 tutorial archive](/blog/month/2026-02/)

## Reflections

Each run starts from the original `Clip` fixture. Perturbing `x` at flat index 30 (`0.1549474` to `1.154947`) changes one entry in `y`, compared with 0 at index 0 (`1.764052` to `2.764052`). Both the location and the value at that location can matter. I would isolate them in a third run.

## A question to consider

In `test_clip`, use the same starting value at indices 30 and 0 and repeat both runs. Would the counts follow the values or the positions?
