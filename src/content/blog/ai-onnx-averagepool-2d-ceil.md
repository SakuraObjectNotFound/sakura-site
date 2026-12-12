---
title: "AveragePool in ONNX — 2d ceil"
description: "Trace AveragePool on fixture test_averagepool_2d_ceil at opset 22. Change one element, hold the other feeds fixed and count the output values that move beyond tolerance."
pubDate: 2026-03-13
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["AI Engineering", "ONNX", "Model Testing"]
featured: false
draft: false
summaryZh: "在 ONNX 22 号算子集中观察局部平均池化。固定 test_averagepool_2d_ceil 的形状与其他输入，改动一个元素，并逐项统计输出差异。"
---

Only windows covering the changed position can receive its contribution.

At flat index 8 in `x`, change `9` to `10`. 2 values change in `y`.

## Inputs and operator settings
| Input | Type | Shape | First values |
|---|---|---|---|
| `x` | `float32` | `[1, 1, 4, 4]` | `1, 2, 3, 4` |

Explicit node attributes are `{"ceil_mode": 1, "kernel_shape": [3, 3], "strides": [2, 2]}`.

## Run the experiment
```shell
python -m pip install onnx==1.18.0 numpy==2.2.6 protobuf==5.29.5
```

```python
from onnx_lab import probe

probe("test_averagepool_2d_ceil", 8)
```

## What changed in the output

```text
x[flat 8]: 9 -> 10
y: [1, 1, 2, 2] -> [1, 1, 2, 2]
changed = 2
first [0, 0, 0, 0]: 6 -> 6.111111
```

## Try a different input position

```python
probe("test_averagepool_2d_ceil", 0)
```

```text
x[flat 0]: 1 -> 2
y: [1, 1, 2, 2] -> [1, 1, 2, 2]
changed = 1
first [0, 0, 0, 0]: 6 -> 6.111111
```

## Sources and further reading
- [2025-05-12 · ONNX 1.18.0 · test_averagepool_2d_ceil](https://github.com/onnx/onnx/tree/v1.18.0/onnx/backend/test/data/node/test_averagepool_2d_ceil)
- [2025-05-12 · ONNX 1.18.0](https://github.com/onnx/onnx/releases/tag/v1.18.0)
- [AveragePool in ONNX — 2d strides](/blog/ai-onnx-averagepool-2d-strides/)
- [2026-03 tutorial archive](/blog/month/2026-03/)

## Reflections

Each run starts from the original `AveragePool` fixture. Perturbing `x` at flat index 8 (`9` to `10`) changes 2 entries in `y`, compared with 1 at index 0 (`1` to `2`). Both the location and the value at that location can matter. I would isolate them in a third run.

## A question to consider

In `test_averagepool_2d_ceil`, use the same starting value at indices 8 and 0 and repeat both runs. Would the counts follow the values or the positions?
