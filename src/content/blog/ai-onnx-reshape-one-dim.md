---
title: "Reshape in ONNX — one dim"
description: "Trace Reshape on fixture test_reshape_one_dim at opset 23. Change one element, hold the other feeds fixed and count the output values that move beyond tolerance."
pubDate: 2026-01-11
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["AI Engineering", "ONNX", "Model Testing"]
featured: false
draft: false
summaryZh: "在 ONNX 23 号算子集中观察重排形状。固定 test_reshape_one_dim 的形状与其他输入，改动一个元素，并逐项统计输出差异。"
---

Values keep their flat order when a valid target shape is applied.

At flat index 12 in `data`, change `0.5680445` to `1.568045`. One value changes in `reshaped`.

## Inputs and operator settings
| Input | Type | Shape | First values |
|---|---|---|---|
| `data` | `float32` | `[2, 3, 4]` | `0.5488135, 0.7151893, 0.6027634, 0.5448832` |
| `shape` | `int64` | `[1]` | `24` |

This node uses default attributes.

## Run the experiment
```shell
python -m pip install onnx==1.18.0 numpy==2.2.6 protobuf==5.29.5
```

```python
from onnx_lab import probe

probe("test_reshape_one_dim", 12)
```

## What changed in the output

```text
data[flat 12]: 0.5680445 -> 1.568045
reshaped: [24] -> [24]
changed = 1
first [12]: 0.5680445 -> 1.568045
```

## Try a different input position

```python
probe("test_reshape_one_dim", 0)
```

```text
data[flat 0]: 0.5488135 -> 1.548814
reshaped: [24] -> [24]
changed = 1
first [0]: 0.5488135 -> 1.548814
```

## Sources and further reading
- [2025-05-12 · ONNX 1.18.0 · test_reshape_one_dim](https://github.com/onnx/onnx/tree/v1.18.0/onnx/backend/test/data/node/test_reshape_one_dim)
- [2025-05-12 · ONNX 1.18.0](https://github.com/onnx/onnx/releases/tag/v1.18.0)
- [2026-01 tutorial archive](/blog/month/2026-01/)

## Reflections

Both `Reshape` runs report one change. Editing flat index 12 moves the output at `[12]` from `0.5680445` to `1.568045`. Editing 0 changes `[0]` from `0.5488135` to `1.548814`. A count alone would miss a misplaced value.

## A question to consider

If the two results in `test_reshape_one_dim` were swapped, what would a count-only test miss? How would you check both `[12]` and `[0]`?
