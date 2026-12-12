---
title: "Resize in ONNX — downsample sizes cubic"
description: "Trace Resize on fixture test_resize_downsample_sizes_cubic at opset 19. Change one element, hold the other feeds fixed and count the output values that move beyond tolerance."
pubDate: 2026-08-13
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["AI Engineering", "ONNX", "Model Testing"]
featured: false
draft: false
summaryZh: "在 ONNX 19 号算子集中观察改变采样分辨率。固定 test_resize_downsample_sizes_cubic 的形状与其他输入，改动一个元素，并逐项统计输出差异。"
---

Coordinate transformation and interpolation determine which outputs depend on one input pixel.

At flat index 8 in `X`, change `9` to `10`. 6 values change in `Y`.

## Inputs and operator settings
| Input | Type | Shape | First values |
|---|---|---|---|
| `X` | `float32` | `[1, 1, 4, 4]` | `1, 2, 3, 4` |
| `sizes` | `int64` | `[4]` | `1, 1, 3, 3` |

Explicit node attributes are `{"mode": "cubic"}`.

## Run the experiment
```shell
python -m pip install onnx==1.18.0 numpy==2.2.6 protobuf==5.29.5
```

```python
from onnx_lab import probe

probe("test_resize_downsample_sizes_cubic", 8)
```

## What changed in the output

```text
X[flat 8]: 9 -> 10
Y: [1, 1, 3, 3] -> [1, 1, 3, 3]
changed = 6
first [0, 0, 0, 0]: 1.630787 -> 1.615918
```

## Try a different input position

```python
probe("test_resize_downsample_sizes_cubic", 0)
```

```text
X[flat 0]: 1 -> 2
Y: [1, 1, 3, 3] -> [1, 1, 3, 3]
changed = 4
first [0, 0, 0, 0]: 1.630787 -> 2.364347
```

## Sources and further reading
- [2025-05-12 · ONNX 1.18.0 · test_resize_downsample_sizes_cubic](https://github.com/onnx/onnx/tree/v1.18.0/onnx/backend/test/data/node/test_resize_downsample_sizes_cubic)
- [2025-05-12 · ONNX 1.18.0](https://github.com/onnx/onnx/releases/tag/v1.18.0)
- [Resize in ONNX — upsample scales nearest](/blog/ai-onnx-resize-upsample-scales-nearest/)
- [2026-08 tutorial archive](/blog/month/2026-08/)

## Reflections

Each run starts from the original `Resize` fixture. Perturbing `X` at flat index 8 (`9` to `10`) changes 6 entries in `Y`, compared with 4 at index 0 (`1` to `2`). Both the location and the value at that location can matter. I would isolate them in a third run.

## A question to consider

In `test_resize_downsample_sizes_cubic`, use the same starting value at indices 8 and 0 and repeat both runs. Would the counts follow the values or the positions?
