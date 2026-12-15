---
title: "LpPool in ONNX — 2d same lower"
description: "One edit in the log, 4 changed output values on the tally. Hold the other inputs fixed in test_lppool_2d_same_lower (opset 22) while flat index 1536 of x goes from -1.61936 to -0.61936."
pubDate: 2026-05-13
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["AI Engineering", "ONNX", "Model Testing"]
featured: false
draft: false
summaryZh: "输入端只改一笔，输出端的清单却有 4 行变化要记。在 ONNX LpPool 的 test_lppool_2d_same_lower 样例里，x 展平后下标 1536 处的值从 -1.61936 改为 -0.61936，其余输入不动。"
---

The pooling region determines which windows include the changed value.

At flat index 1536 in `x`, change `-1.61936` to `-0.61936`. 4 values change in `y`.

## Inputs and operator settings
| Input | Type | Shape | First values |
|---|---|---|---|
| `x` | `float32` | `[1, 3, 32, 32]` | `1.764052, 0.4001572, 0.978738, 2.240893` |

Explicit node attributes are `{"auto_pad": "SAME_LOWER", "kernel_shape": [2, 2], "p": 4}`.

## Run the experiment
```shell
python -m pip install onnx==1.18.0 numpy==2.2.6 protobuf==5.29.5
```

```python
from onnx_lab import probe

probe("test_lppool_2d_same_lower", 1536)
```

## What changed in the output

```text
x[flat 1536]: -1.61936 -> -0.61936
y: [1, 3, 32, 32] -> [1, 3, 32, 32]
changed = 4
first [0, 1, 16, 0]: 1.65601 -> 0.9431115
```

## Try a different input position

```python
probe("test_lppool_2d_same_lower", 0)
```

```text
x[flat 0]: 1.764052 -> 2.764052
y: [1, 3, 32, 32] -> [1, 3, 32, 32]
changed = 4
first [0, 0, 0, 0]: 1.764052 -> 2.764052
```

## Sources and further reading
- [2025-05-12 · ONNX 1.18.0 · test_lppool_2d_same_lower](https://github.com/onnx/onnx/tree/v1.18.0/onnx/backend/test/data/node/test_lppool_2d_same_lower)
- [2025-05-12 · ONNX 1.18.0](https://github.com/onnx/onnx/releases/tag/v1.18.0)
- [LpPool in ONNX — 2d default](/blog/ai-onnx-lppool-2d-default/)
- [2026-05 tutorial archive](/blog/month/2026-05/)

## Reflections

I changed flat indices 1536 and 0 of `x` in separate `LpPool` runs. Each run changed 4 entries in `y`. The first reported coordinates were `[0, 1, 16, 0]` and `[0, 0, 0, 0]`. I would print both full `positions` arrays and intersect them to find outputs affected by both edits.

## A question to consider

In `test_lppool_2d_same_lower`, can `first` tell you how much the two sets of 4 positions overlap? Which indices would you retain?
