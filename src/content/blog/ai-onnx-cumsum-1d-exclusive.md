---
title: "CumSum in ONNX — 1d exclusive"
description: "One pebble dropped. The ripple reaches 2 output positions. Hold the other inputs fixed in test_cumsum_1d_exclusive (opset 14) while flat index 2 of x goes from 3 to 4."
pubDate: 2026-02-08
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["AI Engineering", "ONNX", "Model Testing"]
featured: false
draft: false
summaryZh: "一颗石子落下去，输出里数到了 2 处涟漪。在 ONNX CumSum 的 test_cumsum_1d_exclusive 样例里，x 展平后下标 2 处的值从 3 改为 4，其余输入不动。"
---

The axis and direction determine which later entries inherit an input change.

At flat index 2 in `x`, change `3` to `4`. 2 values change in `y`.

## Inputs and operator settings
| Input | Type | Shape | First values |
|---|---|---|---|
| `x` | `float64` | `[5]` | `1, 2, 3, 4` |
| `axis` | `int32` | `[]` | `0` |

Explicit node attributes are `{"exclusive": 1}`.

## Run the experiment
```shell
python -m pip install onnx==1.18.0 numpy==2.2.6 protobuf==5.29.5
```

```python
from onnx_lab import probe

probe("test_cumsum_1d_exclusive", 2)
```

## What changed in the output

```text
x[flat 2]: 3 -> 4
y: [5] -> [5]
changed = 2
first [3]: 6 -> 7
```

## Try a different input position

```python
probe("test_cumsum_1d_exclusive", 0)
```

```text
x[flat 0]: 1 -> 2
y: [5] -> [5]
changed = 4
first [1]: 1 -> 2
```

## Sources and further reading
- [2025-05-12 · ONNX 1.18.0 · test_cumsum_1d_exclusive](https://github.com/onnx/onnx/tree/v1.18.0/onnx/backend/test/data/node/test_cumsum_1d_exclusive)
- [2025-05-12 · ONNX 1.18.0](https://github.com/onnx/onnx/releases/tag/v1.18.0)
- [2026-02 tutorial archive](/blog/month/2026-02/)

## Reflections

Each run starts from the original `CumSum` fixture. Perturbing `x` at flat index 2 (`3` to `4`) changes 2 entries in `y`, compared with 4 at index 0 (`1` to `2`). Both the location and the value at that location can matter. I would isolate them in a third run.

## A question to consider

In `test_cumsum_1d_exclusive`, use the same starting value at indices 2 and 0 and repeat both runs. Would the counts follow the values or the positions?
