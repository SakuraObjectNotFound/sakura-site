---
title: "Resize in ONNX — upsample sizes nearest"
description: "Trace Resize on fixture test_resize_upsample_sizes_nearest at opset 19. Change one element, hold the other feeds fixed and count the output values that move beyond tolerance."
pubDate: 2026-02-06
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["AI Engineering", "ONNX", "Model Testing"]
featured: false
draft: false
summaryZh: "在 ONNX 19 号算子集中观察改变采样分辨率。固定 test_resize_upsample_sizes_nearest 的形状与其他输入，改动一个元素，并逐项统计输出差异。"
---

Coordinate transformation and interpolation determine which outputs depend on one input pixel.

At flat index 2 in `X`, change `3` to `4`. 12 values change in `Y`.

## Inputs and operator settings
| Input | Type | Shape | First values |
|---|---|---|---|
| `X` | `float32` | `[1, 1, 2, 2]` | `1, 2, 3, 4` |
| `sizes` | `int64` | `[4]` | `1, 1, 7, 8` |

Explicit node attributes are `{"mode": "nearest"}`.

## Run the experiment
```shell
python -m pip install onnx==1.18.0 numpy==2.2.6 protobuf==5.29.5
```

```python
from onnx_lab import probe

probe("test_resize_upsample_sizes_nearest", 2)
```

## What changed in the output

```text
X[flat 2]: 3 -> 4
Y: [1, 1, 7, 8] -> [1, 1, 7, 8]
changed = 12
first [0, 0, 4, 0]: 3 -> 4
```

## Try a different input position

```python
probe("test_resize_upsample_sizes_nearest", 0)
```

```text
X[flat 0]: 1 -> 2
Y: [1, 1, 7, 8] -> [1, 1, 7, 8]
changed = 16
first [0, 0, 0, 0]: 1 -> 2
```

## Sources and further reading
- [2025-05-12 · ONNX 1.18.0 · test_resize_upsample_sizes_nearest](https://github.com/onnx/onnx/tree/v1.18.0/onnx/backend/test/data/node/test_resize_upsample_sizes_nearest)
- [2025-05-12 · ONNX 1.18.0](https://github.com/onnx/onnx/releases/tag/v1.18.0)
- [2026-02 tutorial archive](/blog/month/2026-02/)

## Reflections

Each run starts from the original `Resize` fixture. Perturbing `X` at flat index 2 (`3` to `4`) changes 12 entries in `Y`, compared with 16 at index 0 (`1` to `2`). Both the location and the value at that location can matter. I would isolate them in a third run.

## A question to consider

In `test_resize_upsample_sizes_nearest`, use the same starting value at indices 2 and 0 and repeat both runs. Would the counts follow the values or the positions?
