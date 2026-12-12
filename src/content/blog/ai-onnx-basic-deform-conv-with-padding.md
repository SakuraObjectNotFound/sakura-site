---
title: "DeformConv in ONNX — basic deform conv with padding"
description: "Trace DeformConv on fixture test_basic_deform_conv_with_padding at opset 22. Change one element, hold the other feeds fixed and count the output values that move beyond tolerance."
pubDate: 2026-04-23
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["AI Engineering", "ONNX", "Model Testing"]
featured: false
draft: false
summaryZh: "在 ONNX 22 号算子集中观察可变形卷积。固定 test_basic_deform_conv_with_padding 的形状与其他输入，改动一个元素，并逐项统计输出差异。"
---

Learned offsets change where the kernel reads its input.

At flat index 4 in `X`, change `4` to `5`. 4 values change in `Y_with_padding`.

## Inputs and operator settings
| Input | Type | Shape | First values |
|---|---|---|---|
| `X` | `float32` | `[1, 1, 3, 3]` | `0, 1, 2, 3` |
| `W` | `float32` | `[1, 1, 2, 2]` | `1, 1, 1, 1` |
| `offset_with_padding` | `float32` | `[1, 8, 4, 4]` | `0.5, 0, 0, 0` |

Explicit node attributes are `{"kernel_shape": [2, 2], "pads": [1, 1, 1, 1]}`.

## Run the experiment
```shell
python -m pip install onnx==1.18.0 numpy==2.2.6 protobuf==5.29.5
```

```python
from onnx_lab import probe

probe("test_basic_deform_conv_with_padding", 4)
```

## What changed in the output

```text
X[flat 4]: 4 -> 5
Y_with_padding: [1, 1, 4, 4] -> [1, 1, 4, 4]
changed = 4
first [0, 0, 1, 1]: 8 -> 9
```

## Try a different input position

```python
probe("test_basic_deform_conv_with_padding", 0)
```

```text
X[flat 0]: 0 -> 1
Y_with_padding: [1, 1, 4, 4] -> [1, 1, 4, 4]
changed = 4
first [0, 0, 0, 0]: 0 -> 1
```

## Sources and further reading
- [2025-05-12 · ONNX 1.18.0 · test_basic_deform_conv_with_padding](https://github.com/onnx/onnx/tree/v1.18.0/onnx/backend/test/data/node/test_basic_deform_conv_with_padding)
- [2025-05-12 · ONNX 1.18.0](https://github.com/onnx/onnx/releases/tag/v1.18.0)
- [DeformConv in ONNX — basic deform conv unpadded input](/blog/ai-onnx-basic-deform-conv-without-padding/)
- [2026-04 tutorial archive](/blog/month/2026-04/)

## Reflections

I changed flat indices 4 and 0 of `X` in separate `DeformConv` runs. Each run changed 4 entries in `Y_with_padding`. The first reported coordinates were `[0, 0, 1, 1]` and `[0, 0, 0, 0]`. I would print both full `positions` arrays and intersect them to find outputs affected by both edits.

## A question to consider

In `test_basic_deform_conv_with_padding`, can `first` tell you how much the two sets of 4 positions overlap? Which indices would you retain?
