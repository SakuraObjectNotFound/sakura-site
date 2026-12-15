---
title: "LpPool in ONNX — 1d default"
description: "In test_lppool_1d_default (opset 22), flat index 48 of x goes from -1.613898 to -0.6138978. Spot the difference gets busy with 2 changed output values."
pubDate: 2026-11-17
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["AI Engineering", "ONNX", "Model Testing"]
featured: false
draft: false
summaryZh: "ONNX LpPool（opset 22，test_lppool_1d_default）中，x 展平后下标 48 处的值从 -1.613898 改为 -0.6138978。找不同有点费眼睛，这一轮输出共变了 2 处。"
---

The pooling region determines which windows include the changed value.

At flat index 48 in `x`, change `-1.613898` to `-0.6138978`. 2 values change in `y`.

## Inputs and operator settings
| Input | Type | Shape | First values |
|---|---|---|---|
| `x` | `float32` | `[1, 3, 32]` | `1.764052, 0.4001572, 0.978738, 2.240893` |

Explicit node attributes are `{"kernel_shape": [2], "p": 3, "strides": [1]}`.

## Run the experiment
```shell
python -m pip install onnx==1.18.0 numpy==2.2.6 protobuf==5.29.5
```

```python
from onnx_lab import probe

probe("test_lppool_1d_default", 48)
```

## What changed in the output

```text
x[flat 48]: -1.613898 -> -0.6138978
y: [1, 3, 31] -> [1, 3, 31]
changed = 2
first [0, 1, 15]: 1.671933 -> 0.8884728
```

## Try a different input position

```python
probe("test_lppool_1d_default", 0)
```

```text
x[flat 0]: 1.764052 -> 2.764052
y: [1, 3, 31] -> [1, 3, 31]
changed = 1
first [0, 0, 0]: 1.770889 -> 2.766845
```

## Sources and further reading
- [2025-05-12 · ONNX 1.18.0 · test_lppool_1d_default](https://github.com/onnx/onnx/tree/v1.18.0/onnx/backend/test/data/node/test_lppool_1d_default)
- [2025-05-12 · ONNX 1.18.0](https://github.com/onnx/onnx/releases/tag/v1.18.0)
- [LpPool in ONNX — 2d same upper](/blog/ai-onnx-lppool-2d-same-upper/)
- [2026-11 tutorial archive](/blog/month/2026-11/)

## Reflections

Each run starts from the original `LpPool` fixture. Perturbing `x` at flat index 48 (`-1.613898` to `-0.6138978`) changes 2 entries in `y`, compared with 1 at index 0 (`1.764052` to `2.764052`). Both the location and the value at that location can matter. I would isolate them in a third run.

## A question to consider

In `test_lppool_1d_default`, use the same starting value at indices 48 and 0 and repeat both runs. Would the counts follow the values or the positions?
