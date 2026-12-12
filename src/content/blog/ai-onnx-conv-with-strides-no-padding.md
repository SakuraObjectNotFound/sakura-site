---
title: "Conv in ONNX — with strides no padding"
description: "Trace Conv on fixture test_conv_with_strides_no_padding at opset 22. Change one element, hold the other feeds fixed and count the output values that move beyond tolerance."
pubDate: 2026-09-05
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["AI Engineering", "ONNX", "Model Testing"]
featured: false
draft: false
summaryZh: "在 ONNX 22 号算子集中观察卷积窗口。固定 test_conv_with_strides_no_padding 的形状与其他输入，改动一个元素，并逐项统计输出差异。"
---

One input location can contribute to several output receptive fields.

At flat index 17 in `x`, change `17` to `18`. 2 values change in `y`.

## Inputs and operator settings
| Input | Type | Shape | First values |
|---|---|---|---|
| `x` | `float32` | `[1, 1, 7, 5]` | `0, 1, 2, 3` |
| `W` | `float32` | `[1, 1, 3, 3]` | `1, 1, 1, 1` |

Explicit node attributes are `{"kernel_shape": [3, 3], "pads": [0, 0, 0, 0], "strides": [2, 2]}`.

## Run the experiment
```shell
python -m pip install onnx==1.18.0 numpy==2.2.6 protobuf==5.29.5
```

```python
from onnx_lab import probe

probe("test_conv_with_strides_no_padding", 17)
```

## What changed in the output

```text
x[flat 17]: 17 -> 18
y: [1, 1, 3, 2] -> [1, 1, 3, 2]
changed = 2
first [0, 0, 1, 0]: 144 -> 145
```

## Try a different input position

```python
probe("test_conv_with_strides_no_padding", 0)
```

```text
x[flat 0]: 0 -> 1
y: [1, 1, 3, 2] -> [1, 1, 3, 2]
changed = 1
first [0, 0, 0, 0]: 54 -> 55
```

## Sources and further reading
- [2025-05-12 · ONNX 1.18.0 · test_conv_with_strides_no_padding](https://github.com/onnx/onnx/tree/v1.18.0/onnx/backend/test/data/node/test_conv_with_strides_no_padding)
- [2025-05-12 · ONNX 1.18.0](https://github.com/onnx/onnx/releases/tag/v1.18.0)
- [Conv in ONNX — with strides padding](/blog/ai-onnx-conv-with-strides-padding/)
- [2026-09 tutorial archive](/blog/month/2026-09/)

## Reflections

Each run starts from the original `Conv` fixture. Perturbing `x` at flat index 17 (`17` to `18`) changes 2 entries in `y`, compared with 1 at index 0 (`0` to `1`). Both the location and the value at that location can matter. I would isolate them in a third run.

Compare this run with [`test_conv_with_strides_padding`](/blog/ai-onnx-conv-with-strides-padding/). Start with `pads` (`[0, 0, 0, 0]` here, `[1, 1, 1, 1]` there). Check shapes separately from values to see where the setting makes a difference.

## A question to consider

In `test_conv_with_strides_no_padding`, use the same starting value at indices 17 and 0 and repeat both runs. Would the counts follow the values or the positions?
