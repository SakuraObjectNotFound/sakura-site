---
title: "Unique in ONNX — unsorted values without axis"
description: "Hold the other inputs fixed in test_unique_not_sorted_without_axis (opset 11) while flat index 3 of X goes from 3 to 4. One number edited, 5 output differences to circle."
pubDate: 2026-12-10
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["AI Engineering", "ONNX", "Model Testing"]
featured: false
draft: false
summaryZh: "在 ONNX Unique 的 test_unique_not_sorted_without_axis 样例里，X 展平后下标 3 处的值从 3 改为 4，其余输入不动。只动了一个数，输出却要画 5 个圈才能标完。"
---

A value can alter the number of groups as well as inverse indices and counts.

At flat index 3 in `X`, change `3` to `4`. 2 values change in `Y`. One value changes in `indices`. 2 values change in `inverse_indices`. All values in `counts` stay within tolerance.

## Inputs and operator settings
| Input | Type | Shape | First values |
|---|---|---|---|
| `X` | `float32` | `[6]` | `2, 1, 1, 3` |

Explicit node attributes are `{"sorted": 0}`.

## Run the experiment
```shell
python -m pip install onnx==1.18.0 numpy==2.2.6 protobuf==5.29.5
```

```python
from onnx_lab import probe

probe("test_unique_not_sorted_without_axis", 3)
```

## What changed in the output

```text
X[flat 3]: 3 -> 4
Y: [4] -> [4]
changed = 2
first [2]: 3 -> 4
indices: [4] -> [4]
changed = 1
first [3]: 4 -> 5
inverse_indices: [6] -> [6]
changed = 2
first [4]: 3 -> 2
counts: [4] -> [4]
changed = 0
```

## Try a different input position

```python
probe("test_unique_not_sorted_without_axis", 0)
```

```text
X[flat 0]: 2 -> 3
Y: [4] -> [3]
indices: [4] -> [3]
inverse_indices: [6] -> [6]
changed = 3
first [3]: 2 -> 0
counts: [4] -> [3]
```

## Sources and further reading
- [2025-05-12 · ONNX 1.18.0 · test_unique_not_sorted_without_axis](https://github.com/onnx/onnx/tree/v1.18.0/onnx/backend/test/data/node/test_unique_not_sorted_without_axis)
- [2025-05-12 · ONNX 1.18.0](https://github.com/onnx/onnx/releases/tag/v1.18.0)
- [Unique in ONNX — sorted without axis](/blog/ai-onnx-unique-sorted-without-axis/)
- [2026-12 tutorial archive](/blog/month/2026-12/)

## Reflections

Each run starts from the original `Unique` fixture. Perturbing `X` at flat index 3 (`3` to `4`) changes 2 entries in `inverse_indices`, compared with 3 at index 0 (`2` to `3`). Both the location and the value at that location can matter. I would isolate them in a third run.

## A question to consider

In `test_unique_not_sorted_without_axis`, use the same starting value at indices 3 and 0 and repeat both runs. Would the counts follow the values or the positions?
