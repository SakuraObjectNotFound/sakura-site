---
title: "CumSum in ONNX — 1d"
description: "Trace CumSum on fixture test_cumsum_1d at opset 14. Change one element, hold the other feeds fixed and count the output values that move beyond tolerance."
pubDate: 2026-11-19
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["AI Engineering", "ONNX", "Model Testing"]
featured: false
draft: false
summaryZh: "在 ONNX 14 号算子集中观察累积和。固定 test_cumsum_1d 的形状与其他输入，改动一个元素，并逐项统计输出差异。"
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
