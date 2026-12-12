---
title: "DeformConv in ONNX — with mask bias"
description: "Trace DeformConv on fixture test_deform_conv_with_mask_bias at opset 22. Change one element, hold the other feeds fixed and count the output values that move beyond tolerance."
pubDate: 2026-08-25
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["AI Engineering", "ONNX", "Model Testing"]
featured: false
draft: false
summaryZh: "在 ONNX 22 号算子集中观察可变形卷积。固定 test_deform_conv_with_mask_bias 的形状与其他输入，改动一个元素，并逐项统计输出差异。"
---

Learned offsets change where the kernel reads its input.

At flat index 4 in `X`, change `4` to `5`. 4 values change in `Y`.

## Inputs and operator settings
| Input | Type | Shape | First values |
|---|---|---|---|
| `X` | `float32` | `[1, 1, 3, 3]` | `0, 1, 2, 3` |
| `W` | `float32` | `[1, 1, 2, 2]` | `1, 1, 1, 1` |
| `offset` | `float32` | `[1, 8, 2, 2]` | `0.5, 0, 0, 0` |
| `B` | `float32` | `[1]` | `1` |
| `mask` | `float32` | `[1, 4, 2, 2]` | `1, 1, 1, 1` |

Explicit node attributes are `{"kernel_shape": [2, 2], "pads": [0, 0, 0, 0]}`.

## Run the experiment
```shell
python -m pip install onnx==1.18.0 numpy==2.2.6 protobuf==5.29.5
```

```python
from onnx_lab import probe

probe("test_deform_conv_with_mask_bias", 4)
```

## What changed in the output

```text
X[flat 4]: 4 -> 5
Y: [1, 1, 2, 2] -> [1, 1, 2, 2]
changed = 4
first [0, 0, 0, 0]: 10.5 -> 11.5
```

## Try a different input position

```python
probe("test_deform_conv_with_mask_bias", 0)
```

```text
X[flat 0]: 0 -> 1
Y: [1, 1, 2, 2] -> [1, 1, 2, 2]
changed = 1
first [0, 0, 0, 0]: 10.5 -> 11
```

## Sources and further reading
- [2025-05-12 · ONNX 1.18.0 · test_deform_conv_with_mask_bias](https://github.com/onnx/onnx/tree/v1.18.0/onnx/backend/test/data/node/test_deform_conv_with_mask_bias)
- [2025-05-12 · ONNX 1.18.0](https://github.com/onnx/onnx/releases/tag/v1.18.0)
- [DeformConv in ONNX — basic deform conv with padding](/blog/ai-onnx-basic-deform-conv-with-padding/)
- [2026-08 tutorial archive](/blog/month/2026-08/)

## Reflections

Each run starts from the original `DeformConv` fixture. Perturbing `X` at flat index 4 (`4` to `5`) changes 4 entries in `Y`, compared with 1 at index 0 (`0` to `1`). Both the location and the value at that location can matter. I would isolate them in a third run.

## A question to consider

In `test_deform_conv_with_mask_bias`, use the same starting value at indices 4 and 0 and repeat both runs. Would the counts follow the values or the positions?
