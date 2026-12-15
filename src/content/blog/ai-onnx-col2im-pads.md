---
title: "Col2Im in ONNX — pads"
description: "Just one output value breaks ranks beyond tolerance. Guess where. In test_col2im_pads (opset 18), flat index 37 of input goes from 38 to 39."
pubDate: 2026-08-25
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["AI Engineering", "ONNX", "Model Testing"]
featured: false
draft: false
summaryZh: "只有一个位置的变化超过了容差。猜猜在哪儿？ONNX Col2Im（opset 18，test_col2im_pads）中，input 展平后下标 37 处的值从 38 改为 39。"
---

Overlapping blocks can contribute to the same output pixel.

At flat index 37 in `input`, change `38` to `39`. One value changes in `output`.

## Inputs and operator settings
| Input | Type | Shape | First values |
|---|---|---|---|
| `input` | `float32` | `[1, 5, 15]` | `1, 6, 11, 16` |
| `image_shape` | `int64` | `[2]` | `5, 5` |
| `block_shape` | `int64` | `[2]` | `1, 5` |

Explicit node attributes are `{"pads": [0, 1, 0, 1]}`.

## Run the experiment
```shell
python -m pip install onnx==1.18.0 numpy==2.2.6 protobuf==5.29.5
```

```python
from onnx_lab import probe

probe("test_col2im_pads", 37)
```

## What changed in the output

```text
input[flat 37]: 38 -> 39
output: [1, 1, 5, 5] -> [1, 1, 5, 5]
changed = 1
first [0, 0, 2, 2]: 114 -> 115
```

## Try a different input position

```python
probe("test_col2im_pads", 0)
```

```text
input[flat 0]: 1 -> 2
output: [1, 1, 5, 5] -> [1, 1, 5, 5]
changed = 0
```

## Sources and further reading
- [2025-05-12 · ONNX 1.18.0 · test_col2im_pads](https://github.com/onnx/onnx/tree/v1.18.0/onnx/backend/test/data/node/test_col2im_pads)
- [2025-05-12 · ONNX 1.18.0](https://github.com/onnx/onnx/releases/tag/v1.18.0)
- [Col2Im in ONNX — dilations](/blog/ai-onnx-col2im-dilations/)
- [2026-08 tutorial archive](/blog/month/2026-08/)

## Reflections

Each run starts from the original `Col2Im` fixture. Perturbing `input` at flat index 37 (`38` to `39`) changes one entry in `output`, compared with 0 at index 0 (`1` to `2`). Both the location and the value at that location can matter. I would isolate them in a third run.

## A question to consider

In `test_col2im_pads`, use the same starting value at indices 37 and 0 and repeat both runs. Would the counts follow the values or the positions?
