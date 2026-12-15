---
title: "Reshape in ONNX — negative dim"
description: "In test_reshape_negative_dim (opset 23), flat index 12 of data goes from 0.5680445 to 1.568045. We marked the input. No trace exceeds tolerance at the output."
pubDate: 2026-02-25
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["AI Engineering", "ONNX", "Model Testing"]
featured: false
draft: false
summaryZh: "ONNX Reshape（opset 23，test_reshape_negative_dim）中，data 展平后下标 12 处的值从 0.5680445 改为 1.568045。给输入留个记号，输出端却找不到超出容差的痕迹。"
---

Values keep their flat order when a valid target shape is applied.

At flat index 12 in `data`, change `0.5680445` to `1.568045`. One value changes in `reshaped`.

## Inputs and operator settings
| Input | Type | Shape | First values |
|---|---|---|---|
| `data` | `float32` | `[2, 3, 4]` | `0.5488135, 0.7151893, 0.6027634, 0.5448832` |
| `shape` | `int64` | `[3]` | `2, -1, 2` |

This node uses default attributes.

## Run the experiment
```shell
python -m pip install onnx==1.18.0 numpy==2.2.6 protobuf==5.29.5
```

```python
from onnx_lab import probe

probe("test_reshape_negative_dim", 12)
```

## What changed in the output

```text
data[flat 12]: 0.5680445 -> 1.568045
reshaped: [2, 6, 2] -> [2, 6, 2]
changed = 1
first [1, 0, 0]: 0.5680445 -> 1.568045
```

## Try a different input position

```python
probe("test_reshape_negative_dim", 0)
```

```text
data[flat 0]: 0.5488135 -> 1.548814
reshaped: [2, 6, 2] -> [2, 6, 2]
changed = 1
first [0, 0, 0]: 0.5488135 -> 1.548814
```

## Sources and further reading
- [2025-05-12 · ONNX 1.18.0 · test_reshape_negative_dim](https://github.com/onnx/onnx/tree/v1.18.0/onnx/backend/test/data/node/test_reshape_negative_dim)
- [2025-05-12 · ONNX 1.18.0](https://github.com/onnx/onnx/releases/tag/v1.18.0)
- [Reshape in ONNX — reordered all dims](/blog/ai-onnx-reshape-reordered-all-dims/)
- [2026-02 tutorial archive](/blog/month/2026-02/)

## Reflections

Both `Reshape` runs report one change. Editing flat index 12 moves the output at `[1, 0, 0]` from `0.5680445` to `1.568045`. Editing 0 changes `[0, 0, 0]` from `0.5488135` to `1.548814`. A count alone would miss a misplaced value.

## A question to consider

If the two results in `test_reshape_negative_dim` were swapped, what would a count-only test miss? How would you check both `[1, 0, 0]` and `[0, 0, 0]`?
