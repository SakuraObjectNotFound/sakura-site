---
title: "GroupNormalization in ONNX — epsilon"
description: "One input stands up. 8 output positions follow. Hold the other inputs fixed in test_group_normalization_epsilon (opset 21) while flat index 24 of x goes from 2.269755 to 3.269755."
pubDate: 2026-09-10
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["AI Engineering", "ONNX", "Model Testing"]
featured: false
draft: false
summaryZh: "输入只动一格，输出却有 8 处跟着起身。在 ONNX GroupNormalization 的 test_group_normalization_epsilon 样例里，x 展平后下标 24 处的值从 2.269755 改为 3.269755，其余输入不动。"
---

Elements in the same normalization group share statistics.

At flat index 24 in `x`, change `2.269755` to `3.269755`. 8 values change in `y`.

## Inputs and operator settings
| Input | Type | Shape | First values |
|---|---|---|---|
| `x` | `float32` | `[3, 4, 2, 2]` | `1.764052, 0.4001572, 0.978738, 2.240893` |
| `scale` | `float32` | `[4]` | `-1.613898, -0.2127403, -0.8954666, 0.3869025` |
| `bias` | `float32` | `[4]` | `-0.5108051, -1.180632, -0.02818223, 0.4283319` |

Explicit node attributes are `{"epsilon": 0.009999999776482582, "num_groups": 2}`.

## Run the experiment
```shell
python -m pip install onnx==1.18.0 numpy==2.2.6 protobuf==5.29.5
```

```python
from onnx_lab import probe

probe("test_group_normalization_epsilon", 24)
```

## What changed in the output

```text
x[flat 24]: 2.269755 -> 3.269755
y: [3, 4, 2, 2] -> [3, 4, 2, 2]
changed = 8
first [1, 2, 0, 0]: -1.435646 -> -1.787774
```

## Try a different input position

```python
probe("test_group_normalization_epsilon", 0)
```

```text
x[flat 0]: 1.764052 -> 2.764052
y: [3, 4, 2, 2] -> [3, 4, 2, 2]
changed = 8
first [0, 0, 0, 0]: -1.892878 -> -2.917282
```

## Sources and further reading
- [2025-05-12 · ONNX 1.18.0 · test_group_normalization_epsilon](https://github.com/onnx/onnx/tree/v1.18.0/onnx/backend/test/data/node/test_group_normalization_epsilon)
- [2025-05-12 · ONNX 1.18.0](https://github.com/onnx/onnx/releases/tag/v1.18.0)
- [GroupNormalization in ONNX — a one-element change](/blog/ai-onnx-group-normalization-example/)
- [2026-09 tutorial archive](/blog/month/2026-09/)

## Reflections

I changed flat indices 24 and 0 of `x` in separate `GroupNormalization` runs. Each run changed 8 entries in `y`. The first reported coordinates were `[1, 2, 0, 0]` and `[0, 0, 0, 0]`. I would print both full `positions` arrays and intersect them to find outputs affected by both edits.

Compare this run with [`test_group_normalization_example`](/blog/ai-onnx-group-normalization-example/). Start with `epsilon` (`0.009999999776482582` here, omitted there). Check shapes separately from values to see where the setting makes a difference.

## A question to consider

In `test_group_normalization_epsilon`, can `first` tell you how much the two sets of 8 positions overlap? Which indices would you retain?
