---
title: "Hardmax in ONNX — default axis"
description: "Trace Hardmax on fixture test_hardmax_default_axis at opset 13. Change one element, hold the other feeds fixed and count the output values that move beyond tolerance."
pubDate: 2026-06-16
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["AI Engineering", "ONNX", "Model Testing"]
featured: false
draft: false
summaryZh: "在 ONNX 13 号算子集中观察最大项独热掩码。固定 test_hardmax_default_axis 的形状与其他输入，改动一个元素，并逐项统计输出差异。"
---

A score can move while the winning position keeps the same one-hot mask.

At flat index 30 in `x`, change `0.1549474` to `1.154947`. 2 values change in `y`.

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

probe("test_hardmax_default_axis", 30)
```

## What changed in the output

```text
x[flat 30]: 0.1549474 -> 1.154947
y: [3, 4, 5] -> [3, 4, 5]
changed = 2
first [1, 2, 0]: 0 -> 1
```

## Try a different input position

```python
probe("test_hardmax_default_axis", 0)
```

```text
x[flat 0]: 1.764052 -> 2.764052
y: [3, 4, 5] -> [3, 4, 5]
changed = 2
first [0, 0, 0]: 0 -> 1
```

## Sources and further reading
- [2025-05-12 · ONNX 1.18.0 · test_hardmax_default_axis](https://github.com/onnx/onnx/tree/v1.18.0/onnx/backend/test/data/node/test_hardmax_default_axis)
- [2025-05-12 · ONNX 1.18.0](https://github.com/onnx/onnx/releases/tag/v1.18.0)
- [Hardmax in ONNX — axis 1](/blog/ai-onnx-hardmax-axis-1/)
- [2026-06 tutorial archive](/blog/month/2026-06/)

## Reflections

I changed flat indices 30 and 0 of `x` in separate `Hardmax` runs. Each run changed 2 entries in `y`. The first reported coordinates were `[1, 2, 0]` and `[0, 0, 0]`. I would print both full `positions` arrays and intersect them to find outputs affected by both edits.

Compare this run with [`test_hardmax_negative_axis`](/blog/ai-onnx-hardmax-negative-axis/). Start with `axis` (omitted here, `-1` there). Check shapes separately from values to see where the setting makes a difference.

## A question to consider

In `test_hardmax_default_axis`, can `first` tell you how much the two sets of 2 positions overlap? Which indices would you retain?
