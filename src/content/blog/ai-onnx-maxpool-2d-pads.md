---
title: "MaxPool in ONNX — 2d pads"
description: "One number edited, 7 output differences to circle. Hold the other inputs fixed in test_maxpool_2d_pads (opset 22) while flat index 1176 of x goes from 0.4209183 to 1.420918."
pubDate: 2026-02-13
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["AI Engineering", "ONNX", "Model Testing"]
featured: false
draft: false
summaryZh: "只动了一个数，输出却要画 7 个圈才能标完。在 ONNX MaxPool 的 test_maxpool_2d_pads 样例里，x 展平后下标 1176 处的值从 0.4209183 改为 1.420918，其余输入不动。"
---

A changed value affects a window only if it changes the winning value or index.

At flat index 1176 in `x`, change `0.4209183` to `1.420918`. 7 values change in `y`.

## Inputs and operator settings
| Input | Type | Shape | First values |
|---|---|---|---|
| `x` | `float32` | `[1, 3, 28, 28]` | `1.764052, 0.4001572, 0.978738, 2.240893` |

Explicit node attributes are `{"kernel_shape": [3, 3], "pads": [2, 2, 2, 2]}`.

## Run the experiment
```shell
python -m pip install onnx==1.18.0 numpy==2.2.6 protobuf==5.29.5
```

```python
from onnx_lab import probe

probe("test_maxpool_2d_pads", 1176)
```

## What changed in the output

```text
x[flat 1176]: 0.4209183 -> 1.420918
y: [1, 3, 30, 30] -> [1, 3, 30, 30]
changed = 7
first [0, 1, 14, 0]: 1.221385 -> 1.420918
```

## Try a different input position

```python
probe("test_maxpool_2d_pads", 0)
```

```text
x[flat 0]: 1.764052 -> 2.764052
y: [1, 3, 30, 30] -> [1, 3, 30, 30]
changed = 9
first [0, 0, 0, 0]: 1.764052 -> 2.764052
```

## Sources and further reading
- [2025-05-12 · ONNX 1.18.0 · test_maxpool_2d_pads](https://github.com/onnx/onnx/tree/v1.18.0/onnx/backend/test/data/node/test_maxpool_2d_pads)
- [2025-05-12 · ONNX 1.18.0](https://github.com/onnx/onnx/releases/tag/v1.18.0)
- [MaxPool in ONNX — with argmax 2d precomputed pads](/blog/ai-onnx-maxpool-with-argmax-2d-precomputed-pads/)
- [2026-02 tutorial archive](/blog/month/2026-02/)

## Reflections

Each run starts from the original `MaxPool` fixture. Perturbing `x` at flat index 1176 (`0.4209183` to `1.420918`) changes 7 entries in `y`, compared with 9 at index 0 (`1.764052` to `2.764052`). Both the location and the value at that location can matter. I would isolate them in a third run.

## A question to consider

In `test_maxpool_2d_pads`, use the same starting value at indices 1176 and 0 and repeat both runs. Would the counts follow the values or the positions?
