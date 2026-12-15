---
title: "Reshape in ONNX — extended dims"
description: "A little commotion at the input. Every output difference stays within tolerance. Hold the other inputs fixed in test_reshape_extended_dims (opset 23) while flat index 12 of data goes from 0.5680445 to 1.568045."
pubDate: 2026-07-27
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["AI Engineering", "ONNX", "Model Testing"]
featured: false
draft: false
summaryZh: "输入这边忙着改数，输出那边全在容差里喝茶。在 ONNX Reshape 的 test_reshape_extended_dims 样例里，data 展平后下标 12 处的值从 0.5680445 改为 1.568045，其余输入不动。"
---

Values keep their flat order when a valid target shape is applied.

At flat index 12 in `data`, change `0.5680445` to `1.568045`. One value changes in `reshaped`.

## Inputs and operator settings
| Input | Type | Shape | First values |
|---|---|---|---|
| `data` | `float32` | `[2, 3, 4]` | `0.5488135, 0.7151893, 0.6027634, 0.5448832` |
| `shape` | `int64` | `[4]` | `2, 3, 2, 2` |

This node uses default attributes.

## Run the experiment
```shell
python -m pip install onnx==1.18.0 numpy==2.2.6 protobuf==5.29.5
```

```python
from onnx_lab import probe

probe("test_reshape_extended_dims", 12)
```

## What changed in the output

```text
data[flat 12]: 0.5680445 -> 1.568045
reshaped: [2, 3, 2, 2] -> [2, 3, 2, 2]
changed = 1
first [1, 0, 0, 0]: 0.5680445 -> 1.568045
```

## Try a different input position

```python
probe("test_reshape_extended_dims", 0)
```

```text
data[flat 0]: 0.5488135 -> 1.548814
reshaped: [2, 3, 2, 2] -> [2, 3, 2, 2]
changed = 1
first [0, 0, 0, 0]: 0.5488135 -> 1.548814
```

## Sources and further reading
- [2025-05-12 · ONNX 1.18.0 · test_reshape_extended_dims](https://github.com/onnx/onnx/tree/v1.18.0/onnx/backend/test/data/node/test_reshape_extended_dims)
- [2025-05-12 · ONNX 1.18.0](https://github.com/onnx/onnx/releases/tag/v1.18.0)
- [Reshape in ONNX — reduced dims](/blog/ai-onnx-reshape-reduced-dims/)
- [2026-07 tutorial archive](/blog/month/2026-07/)

## Reflections

Both `Reshape` runs report one change. Editing flat index 12 moves the output at `[1, 0, 0, 0]` from `0.5680445` to `1.568045`. Editing 0 changes `[0, 0, 0, 0]` from `0.5488135` to `1.548814`. A count alone would miss a misplaced value.

I would compare the first runs of `test_reshape_extended_dims` and [`test_reshape_zero_dim`](/blog/ai-onnx-reshape-zero-dim/). If you kept just the output shape and the change count, could you identify which fixture you ran?

## A question to consider

If the two results in `test_reshape_extended_dims` were swapped, what would a count-only test miss? How would you check both `[1, 0, 0, 0]` and `[0, 0, 0, 0]`?
