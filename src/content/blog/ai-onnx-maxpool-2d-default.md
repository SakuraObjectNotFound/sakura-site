---
title: "MaxPool in ONNX — 2d default"
description: "Hold the other inputs fixed in test_maxpool_2d_default (opset 22) while flat index 1536 of x goes from -1.61936 to -0.61936. We marked the input. No trace exceeds tolerance at the output."
pubDate: 2026-05-09
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["AI Engineering", "ONNX", "Model Testing"]
featured: false
draft: false
summaryZh: "在 ONNX MaxPool 的 test_maxpool_2d_default 样例里，x 展平后下标 1536 处的值从 -1.61936 改为 -0.61936，其余输入不动。给输入留个记号，输出端却找不到超出容差的痕迹。"
---

A changed value affects a window only if it changes the winning value or index.

At flat index 1536 in `x`, change `-1.61936` to `-0.61936`. All values in `y` stay within tolerance.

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

probe("test_maxpool_2d_default", 1536)
```

## What changed in the output

```text
x[flat 1536]: -1.61936 -> -0.61936
y: [1, 3, 31, 31] -> [1, 3, 31, 31]
changed = 0
```

## Try a different input position

```python
probe("test_maxpool_2d_default", 0)
```

```text
x[flat 0]: 1.764052 -> 2.764052
y: [1, 3, 31, 31] -> [1, 3, 31, 31]
changed = 1
first [0, 0, 0, 0]: 1.764052 -> 2.764052
```

## Sources and further reading
- [2025-05-12 · ONNX 1.18.0 · test_maxpool_2d_default](https://github.com/onnx/onnx/tree/v1.18.0/onnx/backend/test/data/node/test_maxpool_2d_default)
- [2025-05-12 · ONNX 1.18.0](https://github.com/onnx/onnx/releases/tag/v1.18.0)
- [MaxPool in ONNX — 2d same lower](/blog/ai-onnx-maxpool-2d-same-lower/)
- [2026-05 tutorial archive](/blog/month/2026-05/)

## Reflections

Each run starts from the original `MaxPool` fixture. Perturbing `x` at flat index 1536 (`-1.61936` to `-0.61936`) changes 0 entries in `y`, compared with 1 at index 0 (`1.764052` to `2.764052`). Both the location and the value at that location can matter. I would isolate them in a third run.

## A question to consider

In `test_maxpool_2d_default`, use the same starting value at indices 1536 and 0 and repeat both runs. Would the counts follow the values or the positions?
