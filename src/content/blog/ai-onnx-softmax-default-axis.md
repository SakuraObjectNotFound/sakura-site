---
title: "Softmax in ONNX — default axis"
description: "So much for bringing just one friend. The edit changes 5 output values. Hold the other inputs fixed in test_softmax_default_axis (opset 13) while flat index 30 of x goes from 0.1549474 to 1.154947."
pubDate: 2026-06-26
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["AI Engineering", "ONNX", "Model Testing"]
featured: false
draft: false
summaryZh: "谁说一人只能带一位朋友？输出端有 5 处变化。在 ONNX Softmax 的 test_softmax_default_axis 样例里，x 展平后下标 30 处的值从 0.1549474 改为 1.154947，其余输入不动。"
---

Changing one logit can move the probabilities of other classes in the same slice.

At flat index 30 in `x`, change `0.1549474` to `1.154947`. 5 values change in `y`.

## Inputs and operator settings
| Input | Type | Shape | First values |
|---|---|---|---|
| `x` | `float32` | `[3, 4, 5]` | `1.764052, 0.4001572, 0.978738, 2.240893` |

This node uses default attributes.

## Run the experiment
```shell
python -m pip install onnx==1.18.0 numpy==2.2.6 protobuf==5.29.5
```

```python
from onnx_lab import probe

probe("test_softmax_default_axis", 30)
```

## What changed in the output

```text
x[flat 30]: 0.1549474 -> 1.154947
y: [3, 4, 5] -> [3, 4, 5]
changed = 5
first [1, 2, 0]: 0.0850921 -> 0.2017989
```

## Try a different input position

```python
probe("test_softmax_default_axis", 0)
```

```text
x[flat 0]: 1.764052 -> 2.764052
y: [3, 4, 5] -> [3, 4, 5]
changed = 5
first [0, 0, 0]: 0.2256487 -> 0.4420007
```

## Sources and further reading
- [2025-05-12 · ONNX 1.18.0 · test_softmax_default_axis](https://github.com/onnx/onnx/tree/v1.18.0/onnx/backend/test/data/node/test_softmax_default_axis)
- [2025-05-12 · ONNX 1.18.0](https://github.com/onnx/onnx/releases/tag/v1.18.0)
- [Softmax in ONNX — a one-element change](/blog/ai-onnx-softmax-example/)
- [2026-06 tutorial archive](/blog/month/2026-06/)

## Reflections

I changed flat indices 30 and 0 of `x` in separate `Softmax` runs. Each run changed 5 entries in `y`. The first reported coordinates were `[1, 2, 0]` and `[0, 0, 0]`. I would print both full `positions` arrays and intersect them to find outputs affected by both edits.

Compare this run with [`test_softmax_axis_2`](/blog/ai-onnx-softmax-axis-2/). Start with `axis` (omitted here, `2` there). Check shapes separately from values to see where the setting makes a difference.

## A question to consider

In `test_softmax_default_axis`, can `first` tell you how much the two sets of 5 positions overlap? Which indices would you retain?
