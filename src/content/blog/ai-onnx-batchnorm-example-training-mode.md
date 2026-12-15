---
title: "BatchNormalization in ONNX — training mode"
description: "In test_batchnorm_example_training_mode (opset 15), flat index 60 of x goes from -0.6724604 to 0.3275396. Spot the difference gets busy with 42 changed output values."
pubDate: 2026-11-28
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["AI Engineering", "ONNX", "Model Testing"]
featured: false
draft: false
summaryZh: "ONNX BatchNormalization（opset 15，test_batchnorm_example_training_mode）中，x 展平后下标 60 处的值从 -0.6724604 改为 0.3275396。找不同有点费眼睛，这一轮输出共变了 42 处。"
---

The channel statistics, scale and bias each affect the observed output.

At flat index 60 in `x`, change `-0.6724604` to `0.3275396`. 40 values change in `y`. One value changes in `output_mean`. One value changes in `output_var`.

## Inputs and operator settings
| Input | Type | Shape | First values |
|---|---|---|---|
| `x` | `float32` | `[2, 3, 4, 5]` | `1.764052, 0.4001572, 0.978738, 2.240893` |
| `s` | `float32` | `[3]` | `0.3764255, -1.099401, 0.2982382` |
| `bias` | `float32` | `[3]` | `1.326386, -0.6945679, -0.1496345` |
| `mean` | `float32` | `[3]` | `-0.4351535, 1.849264, 0.6722947` |
| `var` | `float32` | `[3]` | `0.9755215, 0.8558034, 0.01171408` |

Explicit node attributes are `{"training_mode": 1}`.

## Run the experiment
```shell
python -m pip install onnx==1.18.0 numpy==2.2.6 protobuf==5.29.5
```

```python
from onnx_lab import probe

probe("test_batchnorm_example_training_mode", 60)
```

## What changed in the output

```text
x[flat 60]: -0.6724604 -> 0.3275396
y: [2, 3, 4, 5] -> [2, 3, 4, 5]
changed = 40
first [0, 0, 0, 0]: 2.004529 -> 2.00017
output_mean: [3] -> [3]
changed = 1
first [0]: -0.38078 -> -0.37828
output_var: [3] -> [3]
changed = 1
first [0]: 0.9624102 -> 0.9609425
```

## Try a different input position

```python
probe("test_batchnorm_example_training_mode", 0)
```

```text
x[flat 0]: 1.764052 -> 2.764052
y: [2, 3, 4, 5] -> [2, 3, 4, 5]
changed = 40
first [0, 0, 0, 0]: 2.004529 -> 2.341448
output_mean: [3] -> [3]
changed = 1
first [0]: -0.38078 -> -0.37828
output_var: [3] -> [3]
changed = 1
first [0]: 0.9624102 -> 0.9731251
```

## Sources and further reading
- [2025-05-12 · ONNX 1.18.0 · test_batchnorm_example_training_mode](https://github.com/onnx/onnx/tree/v1.18.0/onnx/backend/test/data/node/test_batchnorm_example_training_mode)
- [2025-05-12 · ONNX 1.18.0](https://github.com/onnx/onnx/releases/tag/v1.18.0)
- [BatchNormalization in ONNX — epsilon](/blog/ai-onnx-batchnorm-epsilon/)
- [2026-11 tutorial archive](/blog/month/2026-11/)

## Reflections

I changed flat indices 60 and 0 of `x` in separate `BatchNormalization` runs. Each run changed 40 entries in `y`. The first reported coordinates were `[0, 0, 0, 0]` and `[0, 0, 0, 0]`. I would print both full `positions` arrays and intersect them to find outputs affected by both edits.

Compare this run with [`test_batchnorm_epsilon_training_mode`](/blog/ai-onnx-batchnorm-epsilon-training-mode/). Start with `epsilon` (omitted here, `0.009999999776482582` there). Check shapes separately from values to see where the setting makes a difference.

## A question to consider

In `test_batchnorm_example_training_mode`, can `first` tell you how much the two sets of 40 positions overlap? Which indices would you retain?
