---
title: "Conv in ONNX — with strides and asymmetric padding"
description: "Hold the other inputs fixed in test_conv_with_strides_and_asymmetric_padding (opset 22) while flat index 17 of x goes from 17 to 18. One input stands up. 4 output positions follow."
pubDate: 2026-10-11
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["AI Engineering", "ONNX", "Model Testing"]
featured: false
draft: false
summaryZh: "在 ONNX Conv 的 test_conv_with_strides_and_asymmetric_padding 样例里，x 展平后下标 17 处的值从 17 改为 18，其余输入不动。输入只动一格，输出却有 4 处跟着起身。"
---

One input location can contribute to several output receptive fields.

At flat index 17 in `x`, change `17` to `18`. 4 values change in `y`.

## Inputs and operator settings
| Input | Type | Shape | First values |
|---|---|---|---|
| `x` | `float32` | `[1, 1, 7, 5]` | `0, 1, 2, 3` |
| `W` | `float32` | `[1, 1, 3, 3]` | `1, 1, 1, 1` |

Explicit node attributes are `{"kernel_shape": [3, 3], "pads": [1, 0, 1, 0], "strides": [2, 2]}`.

## Run the experiment
```shell
python -m pip install onnx==1.18.0 numpy==2.2.6 protobuf==5.29.5
```

```python
from onnx_lab import probe

probe("test_conv_with_strides_and_asymmetric_padding", 17)
```

## What changed in the output

```text
x[flat 17]: 17 -> 18
y: [1, 1, 4, 2] -> [1, 1, 4, 2]
changed = 4
first [0, 0, 1, 0]: 99 -> 100
```

## Try a different input position

```python
probe("test_conv_with_strides_and_asymmetric_padding", 0)
```

```text
x[flat 0]: 0 -> 1
y: [1, 1, 4, 2] -> [1, 1, 4, 2]
changed = 1
first [0, 0, 0, 0]: 21 -> 22
```

## Sources and further reading
- [2025-05-12 · ONNX 1.18.0 · test_conv_with_strides_and_asymmetric_padding](https://github.com/onnx/onnx/tree/v1.18.0/onnx/backend/test/data/node/test_conv_with_strides_and_asymmetric_padding)
- [2025-05-12 · ONNX 1.18.0](https://github.com/onnx/onnx/releases/tag/v1.18.0)
- [Conv in ONNX — with strides no padding](/blog/ai-onnx-conv-with-strides-no-padding/)
- [2026-10 tutorial archive](/blog/month/2026-10/)

## Reflections

Each run starts from the original `Conv` fixture. Perturbing `x` at flat index 17 (`17` to `18`) changes 4 entries in `y`, compared with 1 at index 0 (`0` to `1`). Both the location and the value at that location can matter. I would isolate them in a third run.

## A question to consider

In `test_conv_with_strides_and_asymmetric_padding`, use the same starting value at indices 17 and 0 and repeat both runs. Would the counts follow the values or the positions?
