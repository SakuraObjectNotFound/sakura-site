---
title: "DeformConv in ONNX — basic deform conv unpadded input"
description: "A ripple reaches 4 output positions beyond tolerance. Hold the other inputs fixed in test_basic_deform_conv_without_padding (opset 22) while flat index 4 of X goes from 4 to 5."
pubDate: 2026-04-08
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["AI Engineering", "ONNX", "Model Testing"]
featured: false
draft: false
summaryZh: "这次有连锁反应，4 个输出位置的差异越过了容差。在 ONNX DeformConv 的 test_basic_deform_conv_without_padding 样例里，X 展平后下标 4 处的值从 4 改为 5，其余输入不动。"
---

Learned offsets change where the kernel reads its input.

At flat index 4 in `X`, change `4` to `5`. 4 values change in `Y_without_padding`.

## Inputs and operator settings
| Input | Type | Shape | First values |
|---|---|---|---|
| `X` | `float32` | `[1, 1, 3, 3]` | `0, 1, 2, 3` |
| `W` | `float32` | `[1, 1, 2, 2]` | `1, 1, 1, 1` |
| `offset_without_padding` | `float32` | `[1, 8, 2, 2]` | `0.5, 0, 0, 0` |

Explicit node attributes are `{"kernel_shape": [2, 2], "pads": [0, 0, 0, 0]}`.

## Run the experiment
```shell
python -m pip install onnx==1.18.0 numpy==2.2.6 protobuf==5.29.5
```

```python
from onnx_lab import probe

probe("test_basic_deform_conv_without_padding", 4)
```

## What changed in the output

```text
X[flat 4]: 4 -> 5
Y_without_padding: [1, 1, 2, 2] -> [1, 1, 2, 2]
changed = 4
first [0, 0, 0, 0]: 9.5 -> 10.5
```

## Try a different input position

```python
probe("test_basic_deform_conv_without_padding", 0)
```

```text
X[flat 0]: 0 -> 1
Y_without_padding: [1, 1, 2, 2] -> [1, 1, 2, 2]
changed = 1
first [0, 0, 0, 0]: 9.5 -> 10
```

## Sources and further reading
- [2025-05-12 · ONNX 1.18.0 · test_basic_deform_conv_without_padding](https://github.com/onnx/onnx/tree/v1.18.0/onnx/backend/test/data/node/test_basic_deform_conv_without_padding)
- [2025-05-12 · ONNX 1.18.0](https://github.com/onnx/onnx/releases/tag/v1.18.0)
- [2026-04 tutorial archive](/blog/month/2026-04/)

## Reflections

Each run starts from the original `DeformConv` fixture. Perturbing `X` at flat index 4 (`4` to `5`) changes 4 entries in `Y_without_padding`, compared with 1 at index 0 (`0` to `1`). Both the location and the value at that location can matter. I would isolate them in a third run.

## A question to consider

In `test_basic_deform_conv_without_padding`, use the same starting value at indices 4 and 0 and repeat both runs. Would the counts follow the values or the positions?
