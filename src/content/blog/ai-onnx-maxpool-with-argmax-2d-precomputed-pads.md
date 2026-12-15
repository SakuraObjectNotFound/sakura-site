---
title: "MaxPool in ONNX — with argmax 2d precomputed pads"
description: "One number edited, 2 output differences to circle. In test_maxpool_with_argmax_2d_precomputed_pads (opset 22), flat index 12 of x goes from 13 to 14."
pubDate: 2026-02-12
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["AI Engineering", "ONNX", "Model Testing"]
featured: false
draft: false
summaryZh: "只动了一个数，输出却要画 2 个圈才能标完。ONNX MaxPool（opset 22，test_maxpool_with_argmax_2d_precomputed_pads）中，x 展平后下标 12 处的值从 13 改为 14。"
---

A changed value affects a window only if it changes the winning value or index.

At flat index 12 in `x`, change `13` to `14`. One value changes in `y`. One value changes in `z`.

## Inputs and operator settings
| Input | Type | Shape | First values |
|---|---|---|---|
| `x` | `float32` | `[1, 1, 5, 5]` | `1, 2, 3, 4` |

Explicit node attributes are `{"kernel_shape": [5, 5], "pads": [2, 2, 2, 2]}`.

## Run the experiment
```shell
python -m pip install onnx==1.18.0 numpy==2.2.6 protobuf==5.29.5
```

```python
from onnx_lab import probe

probe("test_maxpool_with_argmax_2d_precomputed_pads", 12)
```

## What changed in the output

```text
x[flat 12]: 13 -> 14
y: [1, 1, 5, 5] -> [1, 1, 5, 5]
changed = 1
first [0, 0, 0, 0]: 13 -> 14
z: [1, 1, 5, 5] -> [1, 1, 5, 5]
changed = 1
first [0, 0, 0, 1]: 13 -> 12
```

## Try a different input position

```python
probe("test_maxpool_with_argmax_2d_precomputed_pads", 0)
```

```text
x[flat 0]: 1 -> 2
y: [1, 1, 5, 5] -> [1, 1, 5, 5]
changed = 0
z: [1, 1, 5, 5] -> [1, 1, 5, 5]
changed = 0
```

## Sources and further reading
- [2025-05-12 · ONNX 1.18.0 · test_maxpool_with_argmax_2d_precomputed_pads](https://github.com/onnx/onnx/tree/v1.18.0/onnx/backend/test/data/node/test_maxpool_with_argmax_2d_precomputed_pads)
- [2025-05-12 · ONNX 1.18.0](https://github.com/onnx/onnx/releases/tag/v1.18.0)
- [MaxPool in ONNX — 2d ceil](/blog/ai-onnx-maxpool-2d-ceil/)
- [2026-02 tutorial archive](/blog/month/2026-02/)

## Reflections

Each run starts from the original `MaxPool` fixture. Perturbing `x` at flat index 12 (`13` to `14`) changes one entry in `y`, compared with 0 at index 0 (`1` to `2`). Both the location and the value at that location can matter. I would isolate them in a third run.

I would compare the first runs of `test_maxpool_with_argmax_2d_precomputed_pads` and [`test_maxpool_2d_precomputed_pads`](/blog/ai-onnx-maxpool-2d-precomputed-pads/). If you kept just the output shape and the change count, could you identify which fixture you ran?

## A question to consider

In `test_maxpool_with_argmax_2d_precomputed_pads`, use the same starting value at indices 12 and 0 and repeat both runs. Would the counts follow the values or the positions?
