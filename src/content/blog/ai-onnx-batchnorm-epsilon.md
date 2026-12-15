---
title: "BatchNormalization in ONNX — epsilon"
description: "Who moved? Take attendance and just one output position answers. In test_batchnorm_epsilon (opset 15), flat index 60 of x goes from -0.2961004 to 0.7038996."
pubDate: 2026-06-22
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["AI Engineering", "ONNX", "Model Testing"]
featured: false
draft: false
summaryZh: "谁跟着变了？逐项点名，输出里只有一个位置应声。ONNX BatchNormalization（opset 15，test_batchnorm_epsilon）中，x 展平后下标 60 处的值从 -0.2961004 改为 0.7038996。"
---

The channel statistics, scale and bias each affect the observed output.

At flat index 60 in `x`, change `-0.2961004` to `0.7038996`. One value changes in `y`.

## Inputs and operator settings
| Input | Type | Shape | First values |
|---|---|---|---|
| `x` | `float32` | `[2, 3, 4, 5]` | `0.4074618, 1.343954, -0.818221, 0.08270994` |
| `s` | `float32` | `[3]` | `0.7133896, -0.7280577, 0.8395165` |
| `bias` | `float32` | `[3]` | `1.239021, -1.784804, -0.7961859` |
| `mean` | `float32` | `[3]` | `-1.400541, -0.1843506, -1.391193` |
| `var` | `float32` | `[3]` | `0.0446123, 0.7997959, 0.07695644` |

Explicit node attributes are `{"epsilon": 0.009999999776482582}`.

## Run the experiment
```shell
python -m pip install onnx==1.18.0 numpy==2.2.6 protobuf==5.29.5
```

```python
from onnx_lab import probe

probe("test_batchnorm_epsilon", 60)
```

## What changed in the output

```text
x[flat 60]: -0.2961004 -> 0.7038996
y: [2, 3, 4, 5] -> [2, 3, 4, 5]
changed = 1
first [1, 0, 0, 0]: 4.610528 -> 7.663209
```

## Try a different input position

```python
probe("test_batchnorm_epsilon", 0)
```

```text
x[flat 0]: 0.4074618 -> 1.407462
y: [2, 3, 4, 5] -> [2, 3, 4, 5]
changed = 1
first [0, 0, 0, 0]: 6.758279 -> 9.810962
```

## Sources and further reading
- [2025-05-12 · ONNX 1.18.0 · test_batchnorm_epsilon](https://github.com/onnx/onnx/tree/v1.18.0/onnx/backend/test/data/node/test_batchnorm_epsilon)
- [2025-05-12 · ONNX 1.18.0](https://github.com/onnx/onnx/releases/tag/v1.18.0)
- [BatchNormalization in ONNX — a one-element change](/blog/ai-onnx-batchnorm-example/)
- [2026-06 tutorial archive](/blog/month/2026-06/)

## Reflections

Both `BatchNormalization` runs report one change. Editing flat index 60 moves the output at `[1, 0, 0, 0]` from `4.610528` to `7.663209`. Editing 0 changes `[0, 0, 0, 0]` from `6.758279` to `9.810962`. A count alone would miss a misplaced value.

## A question to consider

If the two results in `test_batchnorm_epsilon` were swapped, what would a count-only test miss? How would you check both `[1, 0, 0, 0]` and `[0, 0, 0, 0]`?
