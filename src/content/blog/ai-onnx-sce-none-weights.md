---
title: "SoftmaxCrossEntropyLoss in ONNX — none weights"
description: "Just one footprint at the output clears the tolerance. Hold the other inputs fixed in test_sce_none_weights (opset 13) while flat index 7 of x goes from 0.891773 to 1.891773."
pubDate: 2026-07-07
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["AI Engineering", "ONNX", "Model Testing"]
featured: false
draft: false
summaryZh: "输出端只留下一枚超过容差的脚印。在 ONNX SoftmaxCrossEntropyLoss 的 test_sce_none_weights 样例里，x 展平后下标 7 处的值从 0.891773 改为 1.891773，其余输入不动。"
---

A changed class logit can affect the loss even when its class is not the target.

At flat index 7 in `x`, change `0.891773` to `1.891773`. One value changes in `z`.

## Inputs and operator settings
| Input | Type | Shape | First values |
|---|---|---|---|
| `x` | `float32` | `[3, 5]` | `0.5488135, 0.7151893, 0.6027634, 0.5448832` |
| `y` | `int64` | `[3]` | `1, 4, 3` |
| `w` | `float32` | `[5]` | `0.9, 0.7, 0.8, 0.9` |

Explicit node attributes are `{"reduction": "none"}`.

## Run the experiment
```shell
python -m pip install onnx==1.18.0 numpy==2.2.6 protobuf==5.29.5
```

```python
from onnx_lab import probe

probe("test_sce_none_weights", 7)
```

## What changed in the output

```text
x[flat 7]: 0.891773 -> 1.891773
z: [3] -> [3]
changed = 1
first [1]: 1.725852 -> 2.041322
```

## Try a different input position

```python
probe("test_sce_none_weights", 0)
```

```text
x[flat 0]: 0.5488135 -> 1.548814
z: [3] -> [3]
changed = 1
first [0]: 1.026045 -> 1.228788
```

## Sources and further reading
- [2025-05-12 · ONNX 1.18.0 · test_sce_none_weights](https://github.com/onnx/onnx/tree/v1.18.0/onnx/backend/test/data/node/test_sce_none_weights)
- [2025-05-12 · ONNX 1.18.0](https://github.com/onnx/onnx/releases/tag/v1.18.0)
- [SoftmaxCrossEntropyLoss in ONNX — sum](/blog/ai-onnx-sce-sum/)
- [2026-07 tutorial archive](/blog/month/2026-07/)

## Reflections

Both `SoftmaxCrossEntropyLoss` runs report one change. Editing flat index 7 moves the output at `[1]` from `1.725852` to `2.041322`. Editing 0 changes `[0]` from `1.026045` to `1.228788`. A count alone would miss a misplaced value.

## A question to consider

If the two results in `test_sce_none_weights` were swapped, what would a count-only test miss? How would you check both `[1]` and `[0]`?
