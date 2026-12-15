---
title: "Conv in ONNX — basic conv unpadded input"
description: "Spot the difference gets busy with 9 changed output values. In test_basic_conv_without_padding (opset 22), flat index 12 of x goes from 12 to 13."
pubDate: 2026-12-04
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["AI Engineering", "ONNX", "Model Testing"]
featured: false
draft: false
summaryZh: "找不同有点费眼睛，这一轮输出共变了 9 处。ONNX Conv（opset 22，test_basic_conv_without_padding）中，x 展平后下标 12 处的值从 12 改为 13。"
---

One input location can contribute to several output receptive fields.

At flat index 12 in `x`, change `12` to `13`. 9 values change in `y`.

## Inputs and operator settings
| Input | Type | Shape | First values |
|---|---|---|---|
| `x` | `float32` | `[1, 1, 5, 5]` | `0, 1, 2, 3` |
| `W` | `float32` | `[1, 1, 3, 3]` | `1, 1, 1, 1` |

Explicit node attributes are `{"kernel_shape": [3, 3], "pads": [0, 0, 0, 0]}`.

## Run the experiment
```shell
python -m pip install onnx==1.18.0 numpy==2.2.6 protobuf==5.29.5
```

```python
from onnx_lab import probe

probe("test_basic_conv_without_padding", 12)
```

## What changed in the output

```text
x[flat 12]: 12 -> 13
y: [1, 1, 3, 3] -> [1, 1, 3, 3]
changed = 9
first [0, 0, 0, 0]: 54 -> 55
```

## Try a different input position

```python
probe("test_basic_conv_without_padding", 0)
```

```text
x[flat 0]: 0 -> 1
y: [1, 1, 3, 3] -> [1, 1, 3, 3]
changed = 1
first [0, 0, 0, 0]: 54 -> 55
```

## Sources and further reading
- [2025-05-12 · ONNX 1.18.0 · test_basic_conv_without_padding](https://github.com/onnx/onnx/tree/v1.18.0/onnx/backend/test/data/node/test_basic_conv_without_padding)
- [2025-05-12 · ONNX 1.18.0](https://github.com/onnx/onnx/releases/tag/v1.18.0)
- [Conv in ONNX — with strides and asymmetric padding](/blog/ai-onnx-conv-with-strides-and-asymmetric-padding/)
- [2026-12 tutorial archive](/blog/month/2026-12/)

## Reflections

Each run starts from the original `Conv` fixture. Perturbing `x` at flat index 12 (`12` to `13`) changes 9 entries in `y`, compared with 1 at index 0 (`0` to `1`). Both the location and the value at that location can matter. I would isolate them in a third run.

## A question to consider

In `test_basic_conv_without_padding`, use the same starting value at indices 12 and 0 and repeat both runs. Would the counts follow the values or the positions?
