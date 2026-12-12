---
title: "CumSum in ONNX — 2d axis 0"
description: "Trace CumSum on fixture test_cumsum_2d_axis_0 at opset 14. Change one element, hold the other feeds fixed and count the output values that move beyond tolerance."
pubDate: 2026-05-17
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["AI Engineering", "ONNX", "Model Testing"]
featured: false
draft: false
summaryZh: "在 ONNX 14 号算子集中观察累积和。固定 test_cumsum_2d_axis_0 的形状与其他输入，改动一个元素，并逐项统计输出差异。"
---

The axis and direction determine which later entries inherit an input change.

At flat index 3 in `x`, change `4` to `5`. One value changes in `y`.

## Inputs and operator settings
| Input | Type | Shape | First values |
|---|---|---|---|
| `x` | `float64` | `[2, 3]` | `1, 2, 3, 4` |
| `axis` | `int32` | `[]` | `0` |

This node uses default attributes.

## Run the experiment
```shell
python -m pip install onnx==1.18.0 numpy==2.2.6 protobuf==5.29.5
```

```python
from onnx_lab import probe

probe("test_cumsum_2d_axis_0", 3)
```

## What changed in the output

```text
x[flat 3]: 4 -> 5
y: [2, 3] -> [2, 3]
changed = 1
first [1, 0]: 5 -> 6
```

## Try a different input position

```python
probe("test_cumsum_2d_axis_0", 0)
```

```text
x[flat 0]: 1 -> 2
y: [2, 3] -> [2, 3]
changed = 2
first [0, 0]: 1 -> 2
```

## Sources and further reading
- [2025-05-12 · ONNX 1.18.0 · test_cumsum_2d_axis_0](https://github.com/onnx/onnx/tree/v1.18.0/onnx/backend/test/data/node/test_cumsum_2d_axis_0)
- [2025-05-12 · ONNX 1.18.0](https://github.com/onnx/onnx/releases/tag/v1.18.0)
- [CumSum in ONNX — 1d reverse](/blog/ai-onnx-cumsum-1d-reverse/)
- [2026-05 tutorial archive](/blog/month/2026-05/)

## Reflections

Each run starts from the original `CumSum` fixture. Perturbing `x` at flat index 3 (`4` to `5`) changes one entry in `y`, compared with 2 at index 0 (`1` to `2`). Both the location and the value at that location can matter. I would isolate them in a third run.

## A question to consider

In `test_cumsum_2d_axis_0`, use the same starting value at indices 3 and 0 and repeat both runs. Would the counts follow the values or the positions?
