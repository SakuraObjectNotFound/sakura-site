---
title: "DeformConv in ONNX — with multiple offset groups"
description: "Hold the other inputs fixed in test_deform_conv_with_multiple_offset_groups (opset 22) while flat index 9 of X goes from 8 to 9. Just one output value breaks ranks beyond tolerance. Guess where."
pubDate: 2026-09-15
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["AI Engineering", "ONNX", "Model Testing"]
featured: false
draft: false
summaryZh: "在 ONNX DeformConv 的 test_deform_conv_with_multiple_offset_groups 样例里，X 展平后下标 9 处的值从 8 改为 9，其余输入不动。只有一个位置的变化超过了容差。猜猜在哪儿？"
---

Learned offsets change where the kernel reads its input.

At flat index 9 in `X`, change `8` to `9`. One value changes in `Y`.

## Inputs and operator settings
| Input | Type | Shape | First values |
|---|---|---|---|
| `X` | `float32` | `[1, 2, 3, 3]` | `0, 1, 2, 3` |
| `W` | `float32` | `[1, 2, 2, 2]` | `1, 1, 1, 1` |
| `offset` | `float32` | `[1, 16, 2, 2]` | `0.5, 0, 0, 0` |

Explicit node attributes are `{"kernel_shape": [2, 2], "offset_group": 2, "pads": [0, 0, 0, 0]}`.

## Run the experiment
```shell
python -m pip install onnx==1.18.0 numpy==2.2.6 protobuf==5.29.5
```

```python
from onnx_lab import probe

probe("test_deform_conv_with_multiple_offset_groups", 9)
```

## What changed in the output

```text
X[flat 9]: 8 -> 9
Y: [1, 1, 2, 2] -> [1, 1, 2, 2]
changed = 1
first [0, 0, 0, 0]: 33.5 -> 34.5
```

## Try a different input position

```python
probe("test_deform_conv_with_multiple_offset_groups", 0)
```

```text
X[flat 0]: 0 -> 1
Y: [1, 1, 2, 2] -> [1, 1, 2, 2]
changed = 1
first [0, 0, 0, 0]: 33.5 -> 34
```

## Sources and further reading
- [2025-05-12 · ONNX 1.18.0 · test_deform_conv_with_multiple_offset_groups](https://github.com/onnx/onnx/tree/v1.18.0/onnx/backend/test/data/node/test_deform_conv_with_multiple_offset_groups)
- [2025-05-12 · ONNX 1.18.0](https://github.com/onnx/onnx/releases/tag/v1.18.0)
- [DeformConv in ONNX — with mask bias](/blog/ai-onnx-deform-conv-with-mask-bias/)
- [2026-09 tutorial archive](/blog/month/2026-09/)

## Reflections

Edits at flat indices 9 and 0 both reach `[0, 0, 0, 0]` in `Y`. Its original value of `33.5` becomes `34.5` and `34` in the separate runs. One output position can respond to more than one input.

## A question to consider

In `test_deform_conv_with_multiple_offset_groups`, change both inputs together. Could you predict the change at `[0, 0, 0, 0]` by adding the two separate effects?
