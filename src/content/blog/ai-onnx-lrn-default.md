---
title: "LRN in ONNX — default"
description: "One pebble dropped. The ripple reaches 3 output positions. Hold the other inputs fixed in test_lrn_default (opset 13) while flat index 312 of x goes from -1.126826 to -0.1268258."
pubDate: 2026-08-15
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["AI Engineering", "ONNX", "Model Testing"]
featured: false
draft: false
summaryZh: "一颗石子落下去，输出里数到了 3 处涟漪。在 ONNX LRN 的 test_lrn_default 样例里，x 展平后下标 312 处的值从 -1.126826 改为 -0.1268258，其余输入不动。"
---

The local channel neighbourhood shares part of the normalization denominator.

At flat index 312 in `x`, change `-1.126826` to `-0.1268258`. 3 values change in `y`.

## Inputs and operator settings
| Input | Type | Shape | First values |
|---|---|---|---|
| `x` | `float32` | `[5, 5, 5, 5]` | `1.764052, 0.4001572, 0.978738, 2.240893` |

Explicit node attributes are `{"size": 3}`.

## Run the experiment
```shell
python -m pip install onnx==1.18.0 numpy==2.2.6 protobuf==5.29.5
```

```python
from onnx_lab import probe

probe("test_lrn_default", 312)
```

## What changed in the output

```text
x[flat 312]: -1.126826 -> -0.1268258
y: [5, 5, 5, 5] -> [5, 5, 5, 5]
changed = 3
first [2, 1, 2, 2]: 1.211052 -> 1.21109
```

## Try a different input position

```python
probe("test_lrn_default", 0)
```

```text
x[flat 0]: 1.764052 -> 2.764052
y: [5, 5, 5, 5] -> [5, 5, 5, 5]
changed = 2
first [0, 0, 0, 0]: 1.763822 -> 2.763378
```

## Sources and further reading
- [2025-05-12 · ONNX 1.18.0 · test_lrn_default](https://github.com/onnx/onnx/tree/v1.18.0/onnx/backend/test/data/node/test_lrn_default)
- [2025-05-12 · ONNX 1.18.0](https://github.com/onnx/onnx/releases/tag/v1.18.0)
- [LRN in ONNX — a one-element change](/blog/ai-onnx-lrn/)
- [2026-08 tutorial archive](/blog/month/2026-08/)

## Reflections

Each run starts from the original `LRN` fixture. Perturbing `x` at flat index 312 (`-1.126826` to `-0.1268258`) changes 3 entries in `y`, compared with 2 at index 0 (`1.764052` to `2.764052`). Both the location and the value at that location can matter. I would isolate them in a third run.

Compare this run with [`test_lrn`](/blog/ai-onnx-lrn/). Start with `alpha` (omitted here, `0.00019999999494757503` there). Check shapes separately from values to see where the setting makes a difference.

## A question to consider

In `test_lrn_default`, use the same starting value at indices 312 and 0 and repeat both runs. Would the counts follow the values or the positions?
