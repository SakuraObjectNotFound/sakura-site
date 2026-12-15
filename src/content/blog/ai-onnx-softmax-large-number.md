---
title: "Softmax in ONNX — large number"
description: "Hold the other inputs fixed in test_softmax_large_number (opset 13) while flat index 4 of x goes from 10000 to 10001. A ripple reaches 4 output positions beyond tolerance."
pubDate: 2026-07-20
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["AI Engineering", "ONNX", "Model Testing"]
featured: false
draft: false
summaryZh: "在 ONNX Softmax 的 test_softmax_large_number 样例里，x 展平后下标 4 处的值从 10000 改为 10001，其余输入不动。这次有连锁反应，4 个输出位置的差异越过了容差。"
---

Changing one logit can move the probabilities of other classes in the same slice.

At flat index 4 in `x`, change `10000` to `10001`. 4 values change in `y`.

## Inputs and operator settings
| Input | Type | Shape | First values |
|---|---|---|---|
| `x` | `float32` | `[2, 4]` | `0, 1, 2, 3` |

This node uses default attributes.

## Run the experiment
```shell
python -m pip install onnx==1.18.0 numpy==2.2.6 protobuf==5.29.5
```

```python
from onnx_lab import probe

probe("test_softmax_large_number", 4)
```

## What changed in the output

```text
x[flat 4]: 10000 -> 10001
y: [2, 4] -> [2, 4]
changed = 4
first [1, 0]: 0.0320586 -> 0.08259454
```

## Try a different input position

```python
probe("test_softmax_large_number", 0)
```

```text
x[flat 0]: 0 -> 1
y: [2, 4] -> [2, 4]
changed = 4
first [0, 0]: 0.0320586 -> 0.08259454
```

## Sources and further reading
- [2025-05-12 · ONNX 1.18.0 · test_softmax_large_number](https://github.com/onnx/onnx/tree/v1.18.0/onnx/backend/test/data/node/test_softmax_large_number)
- [2025-05-12 · ONNX 1.18.0](https://github.com/onnx/onnx/releases/tag/v1.18.0)
- [Softmax in ONNX — default axis](/blog/ai-onnx-softmax-default-axis/)
- [2026-07 tutorial archive](/blog/month/2026-07/)

## Reflections

I changed flat indices 4 and 0 of `x` in separate `Softmax` runs. Each run changed 4 entries in `y`. The first reported coordinates were `[1, 0]` and `[0, 0]`. I would print both full `positions` arrays and intersect them to find outputs affected by both edits.

## A question to consider

In `test_softmax_large_number`, can `first` tell you how much the two sets of 4 positions overlap? Which indices would you retain?
