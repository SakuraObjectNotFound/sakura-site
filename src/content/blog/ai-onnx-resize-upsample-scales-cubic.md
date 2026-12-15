---
title: "Resize in ONNX — upsample scales cubic"
description: "A single edit gets 35 replies in changed output values. In test_resize_upsample_scales_cubic (opset 19), flat index 8 of X goes from 9 to 10."
pubDate: 2026-08-26
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["AI Engineering", "ONNX", "Model Testing"]
featured: false
draft: false
summaryZh: "一处小改动，在输出端收到了 35 份回信。ONNX Resize（opset 19，test_resize_upsample_scales_cubic）中，X 展平后下标 8 处的值从 9 改为 10。"
---

Coordinate transformation and interpolation determine which outputs depend on one input pixel.

At flat index 8 in `X`, change `9` to `10`. 35 values change in `Y`.

## Inputs and operator settings
| Input | Type | Shape | First values |
|---|---|---|---|
| `X` | `float32` | `[1, 1, 4, 4]` | `1, 2, 3, 4` |
| `scales` | `float32` | `[4]` | `1, 1, 2, 2` |

Explicit node attributes are `{"mode": "cubic"}`.

## Run the experiment
```shell
python -m pip install onnx==1.18.0 numpy==2.2.6 protobuf==5.29.5
```

```python
from onnx_lab import probe

probe("test_resize_upsample_scales_cubic", 8)
```

## What changed in the output

```text
X[flat 8]: 9 -> 10
Y: [1, 1, 8, 8] -> [1, 1, 8, 8]
changed = 35
first [0, 0, 1, 0]: 1.660156 -> 1.621292
```

## Try a different input position

```python
probe("test_resize_upsample_scales_cubic", 0)
```

```text
X[flat 0]: 1 -> 2
Y: [1, 1, 8, 8] -> [1, 1, 8, 8]
changed = 25
first [0, 0, 0, 0]: 0.4726562 -> 1.694717
```

## Sources and further reading
- [2025-05-12 · ONNX 1.18.0 · test_resize_upsample_scales_cubic](https://github.com/onnx/onnx/tree/v1.18.0/onnx/backend/test/data/node/test_resize_upsample_scales_cubic)
- [2025-05-12 · ONNX 1.18.0](https://github.com/onnx/onnx/releases/tag/v1.18.0)
- [Resize in ONNX — downsample sizes cubic](/blog/ai-onnx-resize-downsample-sizes-cubic/)
- [2026-08 tutorial archive](/blog/month/2026-08/)

## Reflections

Each run starts from the original `Resize` fixture. Perturbing `X` at flat index 8 (`9` to `10`) changes 35 entries in `Y`, compared with 25 at index 0 (`1` to `2`). Both the location and the value at that location can matter. I would isolate them in a third run.

## A question to consider

In `test_resize_upsample_scales_cubic`, use the same starting value at indices 8 and 0 and repeat both runs. Would the counts follow the values or the positions?
