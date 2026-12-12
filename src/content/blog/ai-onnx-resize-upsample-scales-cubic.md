---
title: "Resize in ONNX — upsample scales cubic"
description: "Trace Resize on fixture test_resize_upsample_scales_cubic at opset 19. Change one element, hold the other feeds fixed and count the output values that move beyond tolerance."
pubDate: 2026-08-26
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["AI Engineering", "ONNX", "Model Testing"]
featured: false
draft: false
summaryZh: "在 ONNX 19 号算子集中观察改变采样分辨率。固定 test_resize_upsample_scales_cubic 的形状与其他输入，改动一个元素，并逐项统计输出差异。"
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

## Sources and further reading
- [2025-05-12 · ONNX 1.18.0 · test_resize_upsample_scales_cubic](https://github.com/onnx/onnx/tree/v1.18.0/onnx/backend/test/data/node/test_resize_upsample_scales_cubic)
- [2025-05-12 · ONNX 1.18.0](https://github.com/onnx/onnx/releases/tag/v1.18.0)
- [Resize in ONNX — downsample sizes cubic](/blog/ai-onnx-resize-downsample-sizes-cubic/)
- [2026-08 tutorial archive](/blog/month/2026-08/)

## Reflections
I would put the first checkpoint on `Y` at `[0, 0, 1, 0]`. It moves from `1.660156` to `1.621292`, with 35 positions beyond tolerance in this output. Inspecting only the first element can miss that response.

## A question to consider
In `Y`, 29 of 64 positions stayed within tolerance. Compare one of those with a changed position. Which input indices could each depend on?
