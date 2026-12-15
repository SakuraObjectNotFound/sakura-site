---
title: "AveragePool in ONNX — 2d default"
description: "Spot the difference gets busy with 2 changed output values. Hold the other inputs fixed in test_averagepool_2d_default (opset 22) while flat index 1536 of x goes from -1.61936 to -0.61936."
pubDate: 2026-05-04
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["AI Engineering", "ONNX", "Model Testing"]
featured: false
draft: false
summaryZh: "找不同有点费眼睛，这一轮输出共变了 2 处。在 ONNX AveragePool 的 test_averagepool_2d_default 样例里，x 展平后下标 1536 处的值从 -1.61936 改为 -0.61936，其余输入不动。"
---

Only windows covering the changed position can receive its contribution.

At flat index 1536 in `x`, change `-1.61936` to `-0.61936`. 2 values change in `y`.

## Inputs and operator settings
| Input | Type | Shape | First values |
|---|---|---|---|
| `x` | `float32` | `[1, 3, 32, 32]` | `1.764052, 0.4001572, 0.978738, 2.240893` |

Explicit node attributes are `{"kernel_shape": [2, 2]}`.

## Run the experiment
```shell
python -m pip install onnx==1.18.0 numpy==2.2.6 protobuf==5.29.5
```

```python
from onnx_lab import probe

probe("test_averagepool_2d_default", 1536)
```

## What changed in the output

```text
x[flat 1536]: -1.61936 -> -0.61936
y: [1, 3, 31, 31] -> [1, 3, 31, 31]
changed = 2
first [0, 1, 15, 0]: -0.619472 -> -0.369472
```

## Try a different input position

```python
probe("test_averagepool_2d_default", 0)
```

```text
x[flat 0]: 1.764052 -> 2.764052
y: [1, 3, 31, 31] -> [1, 3, 31, 31]
changed = 1
first [0, 0, 0, 0]: -0.1760931 -> 0.07390687
```

## Sources and further reading
- [2025-05-12 · ONNX 1.18.0 · test_averagepool_2d_default](https://github.com/onnx/onnx/tree/v1.18.0/onnx/backend/test/data/node/test_averagepool_2d_default)
- [2025-05-12 · ONNX 1.18.0](https://github.com/onnx/onnx/releases/tag/v1.18.0)
- [AveragePool in ONNX — 2d ceil](/blog/ai-onnx-averagepool-2d-ceil/)
- [2026-05 tutorial archive](/blog/month/2026-05/)

## Reflections

Each run starts from the original `AveragePool` fixture. Perturbing `x` at flat index 1536 (`-1.61936` to `-0.61936`) changes 2 entries in `y`, compared with 1 at index 0 (`1.764052` to `2.764052`). Both the location and the value at that location can matter. I would isolate them in a third run.

Compare this run with [`test_averagepool_2d_strides`](/blog/ai-onnx-averagepool-2d-strides/). Start with `kernel_shape` (`[2, 2]` here, `[5, 5]` there). Check shapes separately from values to see where the setting makes a difference.

## A question to consider

In `test_averagepool_2d_default`, use the same starting value at indices 1536 and 0 and repeat both runs. Would the counts follow the values or the positions?
