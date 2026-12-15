---
title: "Unique in ONNX — sorted with negative axis"
description: "Check the seating plan before comparing the guests. In test_unique_sorted_with_negative_axis, flat index 4 of X goes from 0 to 1 and the shape of Y goes from [3, 2] to [3, 3]."
pubDate: 2026-03-10
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["AI Engineering", "ONNX", "Model Testing"]
featured: false
draft: false
summaryZh: "先别急着逐项找不同，连形状都变了。ONNX Unique 的 test_unique_sorted_with_negative_axis 里，X 展平后下标 4 处的值从 0 改为 1，输出 Y 的形状从 [3, 2] 变成 [3, 3]。"
---

A value can alter the number of groups as well as inverse indices and counts.

At flat index 4 in `X`, change `0` to `1`. The shape of `Y` changes from `[3, 2]` to `[3, 3]`. The shape of `indices` changes from `[2]` to `[3]`. 2 values change in `inverse_indices`. The shape of `counts` changes from `[2]` to `[3]`.

## Inputs and operator settings
| Input | Type | Shape | First values |
|---|---|---|---|
| `X` | `float32` | `[3, 3]` | `1, 0, 0, 1` |

Explicit node attributes are `{"axis": -1, "sorted": 1}`.

## Run the experiment
```shell
python -m pip install onnx==1.18.0 numpy==2.2.6 protobuf==5.29.5
```

```python
from onnx_lab import probe

probe("test_unique_sorted_with_negative_axis", 4)
```

## What changed in the output

```text
X[flat 4]: 0 -> 1
Y: [3, 2] -> [3, 3]
indices: [2] -> [3]
inverse_indices: [3] -> [3]
changed = 2
first [0]: 1 -> 2
counts: [2] -> [3]
```

## Try a different input position

```python
probe("test_unique_sorted_with_negative_axis", 0)
```

```text
X[flat 0]: 1 -> 2
Y: [3, 2] -> [3, 2]
changed = 1
first [0, 1]: 1 -> 2
indices: [2] -> [2]
changed = 0
inverse_indices: [3] -> [3]
changed = 0
counts: [2] -> [2]
changed = 0
```

## Sources and further reading
- [2025-05-12 · ONNX 1.18.0 · test_unique_sorted_with_negative_axis](https://github.com/onnx/onnx/tree/v1.18.0/onnx/backend/test/data/node/test_unique_sorted_with_negative_axis)
- [2025-05-12 · ONNX 1.18.0](https://github.com/onnx/onnx/releases/tag/v1.18.0)
- [Unique in ONNX — sorted with axis 3d](/blog/ai-onnx-unique-sorted-with-axis-3d/)
- [2026-03 tutorial archive](/blog/month/2026-03/)

## Reflections

Each run starts from the original `Unique` fixture. Perturbing `X` at flat index 4 (`0` to `1`) changes 2 entries in `inverse_indices`, compared with 0 at index 0 (`1` to `2`). Both the location and the value at that location can matter. I would isolate them in a third run.

## A question to consider

In `test_unique_sorted_with_negative_axis`, use the same starting value at indices 4 and 0 and repeat both runs. Would the counts follow the values or the positions?
