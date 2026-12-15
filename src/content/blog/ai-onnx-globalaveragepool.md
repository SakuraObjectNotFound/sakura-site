---
title: "GlobalAveragePool in ONNX — a one-element change"
description: "Who moved? Take attendance and just one output position answers. In test_globalaveragepool (opset 22), flat index 37 of x goes from 1.20238 to 2.20238."
pubDate: 2026-03-11
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["AI Engineering", "ONNX", "Model Testing"]
featured: false
draft: false
summaryZh: "谁跟着变了？逐项点名，输出里只有一个位置应声。ONNX GlobalAveragePool（opset 22，test_globalaveragepool）中，x 展平后下标 37 处的值从 1.20238 改为 2.20238。"
---

A small input change can be diluted across the spatial extent of one channel.

At flat index 37 in `x`, change `1.20238` to `2.20238`. One value changes in `y`.

## Inputs and operator settings
| Input | Type | Shape | First values |
|---|---|---|---|
| `x` | `float32` | `[1, 3, 5, 5]` | `1.764052, 0.4001572, 0.978738, 2.240893` |

This node uses default attributes.

## Run the experiment
```shell
python -m pip install onnx==1.18.0 numpy==2.2.6 protobuf==5.29.5
```

```python
from onnx_lab import probe

probe("test_globalaveragepool", 37)
```

## What changed in the output

```text
x[flat 37]: 1.20238 -> 2.20238
y: [1, 3, 1, 1] -> [1, 3, 1, 1]
changed = 1
first [0, 1, 0, 0]: -0.1940553 -> -0.1540553
```

## Try a different input position

```python
probe("test_globalaveragepool", 0)
```

```text
x[flat 0]: 1.764052 -> 2.764052
y: [1, 3, 1, 1] -> [1, 3, 1, 1]
changed = 1
first [0, 0, 0, 0]: 0.4751739 -> 0.5151739
```

## Sources and further reading
- [2025-05-12 · ONNX 1.18.0 · test_globalaveragepool](https://github.com/onnx/onnx/tree/v1.18.0/onnx/backend/test/data/node/test_globalaveragepool)
- [2025-05-12 · ONNX 1.18.0](https://github.com/onnx/onnx/releases/tag/v1.18.0)
- [2026-03 tutorial archive](/blog/month/2026-03/)

## Reflections

Both `GlobalAveragePool` runs report one change. Editing flat index 37 moves the output at `[0, 1, 0, 0]` from `-0.1940553` to `-0.1540553`. Editing 0 changes `[0, 0, 0, 0]` from `0.4751739` to `0.5151739`. A count alone would miss a misplaced value.

## A question to consider

If the two results in `test_globalaveragepool` were swapped, what would a count-only test miss? How would you check both `[0, 1, 0, 0]` and `[0, 0, 0, 0]`?
