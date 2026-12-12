---
title: "BatchNormalization in ONNX — epsilon training mode"
description: "Trace BatchNormalization on fixture test_batchnorm_epsilon_training_mode at opset 15. Change one element, hold the other feeds fixed and count the output values that move beyond tolerance."
pubDate: 2026-01-18
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["AI Engineering", "ONNX", "Model Testing"]
featured: false
draft: false
summaryZh: "在 ONNX 15 号算子集中观察按通道归一化。固定 test_batchnorm_epsilon_training_mode 的形状与其他输入，改动一个元素，并逐项统计输出差异。"
---

The channel statistics, scale and bias each affect the observed output.

At flat index 60 in `x`, change `-0.2961004` to `0.7038996`. 40 values change in `y`. One value changes in `output_mean`. One value changes in `output_var`.

## Inputs and operator settings
| Input | Type | Shape | First values |
|---|---|---|---|
| `x` | `float32` | `[2, 3, 4, 5]` | `0.4074618, 1.343954, -0.818221, 0.08270994` |
| `s` | `float32` | `[3]` | `0.7133896, -0.7280577, 0.8395165` |
| `bias` | `float32` | `[3]` | `1.239021, -1.784804, -0.7961859` |
| `mean` | `float32` | `[3]` | `-1.400541, -0.1843506, -1.391193` |
| `var` | `float32` | `[3]` | `0.0446123, 0.7997959, 0.07695644` |

Explicit node attributes are `{"epsilon": 0.009999999776482582, "training_mode": 1}`.

## Run the experiment
```shell
python -m pip install onnx==1.18.0 numpy==2.2.6 protobuf==5.29.5
```

```python
from onnx_lab import probe

probe("test_batchnorm_epsilon_training_mode", 60)
```

## What changed in the output

```text
x[flat 60]: -0.2961004 -> 0.7038996
y: [2, 3, 4, 5] -> [2, 3, 4, 5]
changed = 40
first [0, 0, 0, 0]: 1.578124 -> 1.557485
output_mean: [3] -> [3]
changed = 1
first [0]: -1.265391 -> -1.262891
output_var: [3] -> [3]
changed = 1
first [0]: 0.1313822 -> 0.1325844
```

## Try a different input position

```python
probe("test_batchnorm_epsilon_training_mode", 0)
```

```text
x[flat 0]: 0.4074618 -> 1.407462
y: [2, 3, 4, 5] -> [2, 3, 4, 5]
changed = 40
first [0, 0, 0, 0]: 1.578124 -> 2.276174
output_mean: [3] -> [3]
changed = 1
first [0]: -1.265391 -> -1.262891
output_var: [3] -> [3]
changed = 1
first [0]: 0.1313822 -> 0.1361022
```

## Sources and further reading
- [2025-05-12 · ONNX 1.18.0 · test_batchnorm_epsilon_training_mode](https://github.com/onnx/onnx/tree/v1.18.0/onnx/backend/test/data/node/test_batchnorm_epsilon_training_mode)
- [2025-05-12 · ONNX 1.18.0](https://github.com/onnx/onnx/releases/tag/v1.18.0)
- [2026-01 tutorial archive](/blog/month/2026-01/)

## Reflections

I changed flat indices 60 and 0 of `x` in separate `BatchNormalization` runs. Each run changed 40 entries in `y`. The first reported coordinates were `[0, 0, 0, 0]` and `[0, 0, 0, 0]`. I would print both full `positions` arrays and intersect them to find outputs affected by both edits.

Compare this run with [`test_batchnorm_example_training_mode`](/blog/ai-onnx-batchnorm-example-training-mode/). Start with `epsilon` (`0.009999999776482582` here, omitted there). Check shapes separately from values to see where the setting makes a difference.

## A question to consider

In `test_batchnorm_epsilon_training_mode`, can `first` tell you how much the two sets of 40 positions overlap? Which indices would you retain?
