---
title: "CumSum in ONNX — 1d"
description: "One input stands up. 3 output positions follow. In test_cumsum_1d (opset 14), flat index 2 of x goes from 3 to 4."
pubDate: 2026-11-19
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["AI Engineering", "ONNX", "Model Testing"]
featured: false
draft: false
summaryZh: "输入只动一格，输出却有 3 处跟着起身。ONNX CumSum（opset 14，test_cumsum_1d）中，x 展平后下标 2 处的值从 3 改为 4。"
---

The axis and direction determine which later entries inherit an input change.

At flat index 2 in `x`, change `3` to `4`. 3 values change in `y`.

## Inputs and operator settings
| Input | Type | Shape | First values |
|---|---|---|---|
| `x` | `float64` | `[5]` | `1, 2, 3, 4` |
| `axis` | `int32` | `[]` | `0` |

This node uses default attributes.

## Run the experiment
```shell
python -m pip install onnx==1.18.0 numpy==2.2.6 protobuf==5.29.5
```

```python
from onnx_lab import probe

probe("test_cumsum_1d", 2)
```

## What changed in the output

```text
x[flat 2]: 3 -> 4
y: [5] -> [5]
changed = 3
first [2]: 6 -> 7
```

## Try a different input position

```python
probe("test_cumsum_1d", 0)
```

```text
x[flat 0]: 1 -> 2
y: [5] -> [5]
changed = 5
first [0]: 1 -> 2
```

## Sources and further reading
- [2025-05-12 · ONNX 1.18.0 · test_cumsum_1d](https://github.com/onnx/onnx/tree/v1.18.0/onnx/backend/test/data/node/test_cumsum_1d)
- [2025-05-12 · ONNX 1.18.0](https://github.com/onnx/onnx/releases/tag/v1.18.0)
- [CumSum in ONNX — 2d axis 1](/blog/ai-onnx-cumsum-2d-axis-1/)
- [2026-11 tutorial archive](/blog/month/2026-11/)

## Reflections

Each run starts from the original `CumSum` fixture. Perturbing `x` at flat index 2 (`3` to `4`) changes 3 entries in `y`, compared with 5 at index 0 (`1` to `2`). Both the location and the value at that location can matter. I would isolate them in a third run.

## A question to consider

In `test_cumsum_1d`, use the same starting value at indices 2 and 0 and repeat both runs. Would the counts follow the values or the positions?
