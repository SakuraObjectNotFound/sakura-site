---
title: "InstanceNormalization in ONNX — epsilon"
description: "Trace InstanceNormalization on fixture test_instancenorm_epsilon at opset 22. Change one element, hold the other feeds fixed and count the output values that move beyond tolerance."
pubDate: 2026-11-16
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["AI Engineering", "ONNX", "Model Testing"]
featured: false
draft: false
summaryZh: "在 ONNX 22 号算子集中观察实例归一化。固定 test_instancenorm_epsilon 的形状与其他输入，改动一个元素，并逐项统计输出差异。"
---

A changed value contributes to the statistics used for other values in its instance and channel.

At flat index 60 in `x`, change `-0.6724604` to `0.3275396`. 20 values change in `y`.

## Inputs and operator settings
| Input | Type | Shape | First values |
|---|---|---|---|
| `x` | `float32` | `[2, 3, 4, 5]` | `1.764052, 0.4001572, 0.978738, 2.240893` |
| `s` | `float32` | `[3]` | `0.3764255, -1.099401, 0.2982382` |
| `bias` | `float32` | `[3]` | `1.326386, -0.6945679, -0.1496345` |

Explicit node attributes are `{"epsilon": 0.009999999776482582}`.

## Run the experiment
```shell
python -m pip install onnx==1.18.0 numpy==2.2.6 protobuf==5.29.5
```

```python
from onnx_lab import probe

probe("test_instancenorm_epsilon", 60)
```

## What changed in the output

```text
x[flat 60]: -0.6724604 -> 0.3275396
y: [2, 3, 4, 5] -> [2, 3, 4, 5]
changed = 20
first [1, 0, 0, 0]: 1.164026 -> 1.641211
```

## Try a different input position

```python
probe("test_instancenorm_epsilon", 0)
```

```text
x[flat 0]: 1.764052 -> 2.764052
y: [2, 3, 4, 5] -> [2, 3, 4, 5]
changed = 20
first [0, 0, 0, 0]: 1.851736 -> 2.177485
```

## Sources and further reading
- [2025-05-12 · ONNX 1.18.0 · test_instancenorm_epsilon](https://github.com/onnx/onnx/tree/v1.18.0/onnx/backend/test/data/node/test_instancenorm_epsilon)
- [2025-05-12 · ONNX 1.18.0](https://github.com/onnx/onnx/releases/tag/v1.18.0)
- [2026-11 tutorial archive](/blog/month/2026-11/)

## Reflections

I changed flat indices 60 and 0 of `x` in separate `InstanceNormalization` runs. Each run changed 20 entries in `y`. The first reported coordinates were `[1, 0, 0, 0]` and `[0, 0, 0, 0]`. I would print both full `positions` arrays and intersect them to find outputs affected by both edits.

## A question to consider

In `test_instancenorm_epsilon`, can `first` tell you how much the two sets of 20 positions overlap? Which indices would you retain?
