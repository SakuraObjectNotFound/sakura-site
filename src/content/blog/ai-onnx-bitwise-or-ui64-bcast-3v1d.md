---
title: "BitwiseOr in ONNX — ui64 bcast 3v1d"
description: "The outputs keep the secret. No clue lies outside tolerance. In test_bitwise_or_ui64_bcast_3v1d (opset 18), flat index 30 of x goes from 732152370 to 732152371."
pubDate: 2026-01-06
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["AI Engineering", "ONNX", "Model Testing"]
featured: false
draft: false
summaryZh: "输出集体保密，容差之外找不到一条线索。ONNX BitwiseOr（opset 18，test_bitwise_or_ui64_bcast_3v1d）中，x 展平后下标 30 处的值从 732152370 改为 732152371。"
---

Bits already set by the other operand remain set.

At flat index 30 in `x`, change `732152370` to `732152371`. All values in `bitwiseor` stay within tolerance.

## Inputs and operator settings
| Input | Type | Shape | First values |
|---|---|---|---|
| `x` | `uint64` | `[3, 4, 5]` | `1791095845, 2135392491, 946286476, 1857819720` |
| `y` | `uint64` | `[5]` | `1791095845, 2135392491, 946286476, 1857819720` |

This node uses default attributes.

## Run the experiment
```shell
python -m pip install onnx==1.18.0 numpy==2.2.6 protobuf==5.29.5
```

```python
from onnx_lab import probe

probe("test_bitwise_or_ui64_bcast_3v1d", 30)
```

## What changed in the output

```text
x[flat 30]: 732152370 -> 732152371
bitwiseor: [3, 4, 5] -> [3, 4, 5]
changed = 0
```

## Try a different input position

```python
probe("test_bitwise_or_ui64_bcast_3v1d", 0)
```

```text
x[flat 0]: 1791095845 -> 1791095846
bitwiseor: [3, 4, 5] -> [3, 4, 5]
changed = 1
first [0, 0, 0]: 1791095845 -> 1791095847
```

## Sources and further reading
- [2025-05-12 · ONNX 1.18.0 · test_bitwise_or_ui64_bcast_3v1d](https://github.com/onnx/onnx/tree/v1.18.0/onnx/backend/test/data/node/test_bitwise_or_ui64_bcast_3v1d)
- [2025-05-12 · ONNX 1.18.0](https://github.com/onnx/onnx/releases/tag/v1.18.0)
- [2026-01 tutorial archive](/blog/month/2026-01/)

## Reflections

Each run starts from the original `BitwiseOr` fixture. Perturbing `x` at flat index 30 (`732152370` to `732152371`) changes 0 entries in `bitwiseor`, compared with 1 at index 0 (`1791095845` to `1791095846`). Both the location and the value at that location can matter. I would isolate them in a third run.

## A question to consider

In `test_bitwise_or_ui64_bcast_3v1d`, use the same starting value at indices 30 and 0 and repeat both runs. Would the counts follow the values or the positions?
