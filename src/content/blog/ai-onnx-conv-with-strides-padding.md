---
title: "Conv in ONNX — with strides padding"
description: "One number edited, 2 output differences to circle. Hold the other inputs fixed in test_conv_with_strides_padding (opset 22) while flat index 17 of x goes from 17 to 18."
pubDate: 2026-08-09
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["AI Engineering", "ONNX", "Model Testing"]
featured: false
draft: false
summaryZh: "只动了一个数，输出却要画 2 个圈才能标完。在 ONNX Conv 的 test_conv_with_strides_padding 样例里，x 展平后下标 17 处的值从 17 改为 18，其余输入不动。"
---

One input location can contribute to several output receptive fields.

At flat index 17 in `x`, change `17` to `18`. 2 values change in `y`.

## Inputs and operator settings
| Input | Type | Shape | First values |
|---|---|---|---|
| `x` | `float32` | `[1, 1, 7, 5]` | `0, 1, 2, 3` |
| `W` | `float32` | `[1, 1, 3, 3]` | `1, 1, 1, 1` |

Explicit node attributes are `{"kernel_shape": [3, 3], "pads": [1, 1, 1, 1], "strides": [2, 2]}`.

## Run the experiment
```shell
python -m pip install onnx==1.18.0 numpy==2.2.6 protobuf==5.29.5
```

```python
from onnx_lab import probe

probe("test_conv_with_strides_padding", 17)
```

## What changed in the output

```text
x[flat 17]: 17 -> 18
y: [1, 1, 4, 3] -> [1, 1, 4, 3]
changed = 2
first [0, 0, 1, 1]: 108 -> 109
```

## Try a different input position

```python
probe("test_conv_with_strides_padding", 0)
```

```text
x[flat 0]: 0 -> 1
y: [1, 1, 4, 3] -> [1, 1, 4, 3]
changed = 1
first [0, 0, 0, 0]: 12 -> 13
```

## Sources and further reading
- [2025-05-12 · ONNX 1.18.0 · test_conv_with_strides_padding](https://github.com/onnx/onnx/tree/v1.18.0/onnx/backend/test/data/node/test_conv_with_strides_padding)
- [2025-05-12 · ONNX 1.18.0](https://github.com/onnx/onnx/releases/tag/v1.18.0)
- [Conv in ONNX — basic conv with padding](/blog/ai-onnx-basic-conv-with-padding/)
- [2026-08 tutorial archive](/blog/month/2026-08/)

## Reflections

Each run starts from the original `Conv` fixture. Perturbing `x` at flat index 17 (`17` to `18`) changes 2 entries in `y`, compared with 1 at index 0 (`0` to `1`). Both the location and the value at that location can matter. I would isolate them in a third run.

Compare this run with [`test_conv_with_strides_no_padding`](/blog/ai-onnx-conv-with-strides-no-padding/). Start with `pads` (`[1, 1, 1, 1]` here, `[0, 0, 0, 0]` there). Check shapes separately from values to see where the setting makes a difference.

## A question to consider

In `test_conv_with_strides_padding`, use the same starting value at indices 17 and 0 and repeat both runs. Would the counts follow the values or the positions?
