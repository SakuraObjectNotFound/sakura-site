---
title: "Softmax in ONNX — axis 1"
description: "Hold the other inputs fixed in test_softmax_axis_1 (opset 13) while flat index 30 of x goes from 0.1549474 to 1.154947. One number edited, 4 output differences to circle."
pubDate: 2026-12-10
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["AI Engineering", "ONNX", "Model Testing"]
featured: false
draft: false
summaryZh: "在 ONNX Softmax 的 test_softmax_axis_1 样例里，x 展平后下标 30 处的值从 0.1549474 改为 1.154947，其余输入不动。只动了一个数，输出却要画 4 个圈才能标完。"
---

Changing one logit can move the probabilities of other classes in the same slice.

At flat index 30 in `x`, change `0.1549474` to `1.154947`. 4 values change in `y`.

## Inputs and operator settings
| Input | Type | Shape | First values |
|---|---|---|---|
| `x` | `float32` | `[3, 4, 5]` | `1.764052, 0.4001572, 0.978738, 2.240893` |

Explicit node attributes are `{"axis": 1}`.

## Run the experiment
```shell
python -m pip install onnx==1.18.0 numpy==2.2.6 protobuf==5.29.5
```

```python
from onnx_lab import probe

probe("test_softmax_axis_1", 30)
```

## What changed in the output

```text
x[flat 30]: 0.1549474 -> 1.154947
y: [3, 4, 5] -> [3, 4, 5]
changed = 4
first [1, 0, 0]: 0.6599578 -> 0.5982891
```

## Try a different input position

```python
probe("test_softmax_axis_1", 0)
```

```text
x[flat 0]: 1.764052 -> 2.764052
y: [3, 4, 5] -> [3, 4, 5]
changed = 4
first [0, 0, 0]: 0.5284221 -> 0.752839
```

## Sources and further reading
- [2025-05-12 · ONNX 1.18.0 · test_softmax_axis_1](https://github.com/onnx/onnx/tree/v1.18.0/onnx/backend/test/data/node/test_softmax_axis_1)
- [2025-05-12 · ONNX 1.18.0](https://github.com/onnx/onnx/releases/tag/v1.18.0)
- [Softmax in ONNX — axis 0](/blog/ai-onnx-softmax-axis-0/)
- [2026-12 tutorial archive](/blog/month/2026-12/)

## Reflections

I changed flat indices 30 and 0 of `x` in separate `Softmax` runs. Each run changed 4 entries in `y`. The first reported coordinates were `[1, 0, 0]` and `[0, 0, 0]`. I would print both full `positions` arrays and intersect them to find outputs affected by both edits.

## A question to consider

In `test_softmax_axis_1`, can `first` tell you how much the two sets of 4 positions overlap? Which indices would you retain?
