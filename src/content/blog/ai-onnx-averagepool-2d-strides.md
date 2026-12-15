---
title: "AveragePool in ONNX — 2d strides"
description: "So much for bringing just one friend. The edit changes 2 output values. Hold the other inputs fixed in test_averagepool_2d_strides (opset 22) while flat index 1536 of x goes from -1.61936 to -0.61936."
pubDate: 2026-02-21
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["AI Engineering", "ONNX", "Model Testing"]
featured: false
draft: false
summaryZh: "谁说一人只能带一位朋友？输出端有 2 处变化。在 ONNX AveragePool 的 test_averagepool_2d_strides 样例里，x 展平后下标 1536 处的值从 -1.61936 改为 -0.61936，其余输入不动。"
---

Only windows covering the changed position can receive its contribution.

At flat index 1536 in `x`, change `-1.61936` to `-0.61936`. 2 values change in `y`.

## Inputs and operator settings
| Input | Type | Shape | First values |
|---|---|---|---|
| `x` | `float32` | `[1, 3, 32, 32]` | `1.764052, 0.4001572, 0.978738, 2.240893` |

Explicit node attributes are `{"kernel_shape": [5, 5], "strides": [3, 3]}`.

## Run the experiment
```shell
python -m pip install onnx==1.18.0 numpy==2.2.6 protobuf==5.29.5
```

```python
from onnx_lab import probe

probe("test_averagepool_2d_strides", 1536)
```

## What changed in the output

```text
x[flat 1536]: -1.61936 -> -0.61936
y: [1, 3, 10, 10] -> [1, 3, 10, 10]
changed = 2
first [0, 1, 4, 0]: 0.07480925 -> 0.1148093
```

## Try a different input position

```python
probe("test_averagepool_2d_strides", 0)
```

```text
x[flat 0]: 1.764052 -> 2.764052
y: [1, 3, 10, 10] -> [1, 3, 10, 10]
changed = 1
first [0, 0, 0, 0]: 0.3002262 -> 0.3402262
```

## Sources and further reading
- [2025-05-12 · ONNX 1.18.0 · test_averagepool_2d_strides](https://github.com/onnx/onnx/tree/v1.18.0/onnx/backend/test/data/node/test_averagepool_2d_strides)
- [2025-05-12 · ONNX 1.18.0](https://github.com/onnx/onnx/releases/tag/v1.18.0)
- [AveragePool in ONNX — 1d default](/blog/ai-onnx-averagepool-1d-default/)
- [2026-02 tutorial archive](/blog/month/2026-02/)

## Reflections

Each run starts from the original `AveragePool` fixture. Perturbing `x` at flat index 1536 (`-1.61936` to `-0.61936`) changes 2 entries in `y`, compared with 1 at index 0 (`1.764052` to `2.764052`). Both the location and the value at that location can matter. I would isolate them in a third run.

Compare this run with [`test_averagepool_2d_default`](/blog/ai-onnx-averagepool-2d-default/). Start with `kernel_shape` (`[5, 5]` here, `[2, 2]` there). Check shapes separately from values to see where the setting makes a difference.

## A question to consider

In `test_averagepool_2d_strides`, use the same starting value at indices 1536 and 0 and repeat both runs. Would the counts follow the values or the positions?
