---
title: "Softmax in ONNX — axis 0"
description: "Trace Softmax on fixture test_softmax_axis_0 at opset 13. Change one element, hold the other feeds fixed and count the output values that move beyond tolerance."
pubDate: 2026-09-09
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["AI Engineering", "ONNX", "Model Testing"]
featured: false
draft: false
summaryZh: "在 ONNX 13 号算子集中观察归一化概率。固定 test_softmax_axis_0 的形状与其他输入，改动一个元素，并逐项统计输出差异。"
---

Changing one logit can move the probabilities of other classes in the same slice.

At flat index 30 in `x`, change `0.1549474` to `1.154947`. 3 values change in `y`.

## Inputs and operator settings
| Input | Type | Shape | First values |
|---|---|---|---|
| `x` | `float32` | `[3, 4, 5]` | `1.764052, 0.4001572, 0.978738, 2.240893` |

Explicit node attributes are `{"axis": 0}`.

## Run the experiment
```shell
python -m pip install onnx==1.18.0 numpy==2.2.6 protobuf==5.29.5
```

```python
from onnx_lab import probe

probe("test_softmax_axis_0", 30)
```

## What changed in the output

```text
x[flat 30]: 0.1549474 -> 1.154947
y: [3, 4, 5] -> [3, 4, 5]
changed = 3
first [0, 2, 0]: 0.2420734 -> 0.170413
```

## Try a different input position

```python
probe("test_softmax_axis_0", 0)
```

```text
x[flat 0]: 1.764052 -> 2.764052
y: [3, 4, 5] -> [3, 4, 5]
changed = 3
first [0, 0, 0]: 0.2710024 -> 0.5026143
```

## Sources and further reading
- [2025-05-12 · ONNX 1.18.0 · test_softmax_axis_0](https://github.com/onnx/onnx/tree/v1.18.0/onnx/backend/test/data/node/test_softmax_axis_0)
- [2025-05-12 · ONNX 1.18.0](https://github.com/onnx/onnx/releases/tag/v1.18.0)
- [Softmax in ONNX — axis 2](/blog/ai-onnx-softmax-axis-2/)
- [2026-09 tutorial archive](/blog/month/2026-09/)

## Reflections

I changed flat indices 30 and 0 of `x` in separate `Softmax` runs. Each run changed 3 entries in `y`. The first reported coordinates were `[0, 2, 0]` and `[0, 0, 0]`. I would print both full `positions` arrays and intersect them to find outputs affected by both edits.

## A question to consider

In `test_softmax_axis_0`, can `first` tell you how much the two sets of 3 positions overlap? Which indices would you retain?
