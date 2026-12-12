---
title: "Unique in ONNX — sorted with axis 3d"
description: "Trace Unique on fixture test_unique_sorted_with_axis_3d at opset 11. Change one element, hold the other feeds fixed and count the output values that move beyond tolerance."
pubDate: 2026-02-09
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["AI Engineering", "ONNX", "Model Testing"]
featured: false
draft: false
summaryZh: "在 ONNX 11 号算子集中观察去重并记录索引。固定 test_unique_sorted_with_axis_3d 的形状与其他输入，改动一个元素，并逐项统计输出差异。"
---

A value can alter the number of groups as well as inverse indices and counts.

At flat index 8 in `X`, change `1` to `2`. One value changes in `Y`. All values in `indices` stay within tolerance. All values in `inverse_indices` stay within tolerance. All values in `counts` stay within tolerance.

## Inputs and operator settings
| Input | Type | Shape | First values |
|---|---|---|---|
| `X` | `float32` | `[2, 4, 2]` | `1, 1, 0, 1` |

Explicit node attributes are `{"axis": 1, "sorted": 1}`.

## Run the experiment
```shell
python -m pip install onnx==1.18.0 numpy==2.2.6 protobuf==5.29.5
```

```python
from onnx_lab import probe

probe("test_unique_sorted_with_axis_3d", 8)
```

## What changed in the output

```text
X[flat 8]: 1 -> 2
Y: [2, 3, 2] -> [2, 3, 2]
changed = 1
first [1, 1, 0]: 1 -> 2
indices: [3] -> [3]
changed = 0
inverse_indices: [4] -> [4]
changed = 0
counts: [3] -> [3]
changed = 0
```

## Try a different input position

```python
probe("test_unique_sorted_with_axis_3d", 0)
```

```text
X[flat 0]: 1 -> 2
Y: [2, 3, 2] -> [2, 3, 2]
changed = 1
first [0, 1, 0]: 1 -> 2
indices: [3] -> [3]
changed = 0
inverse_indices: [4] -> [4]
changed = 0
counts: [3] -> [3]
changed = 0
```

## Sources and further reading
- [2025-05-12 · ONNX 1.18.0 · test_unique_sorted_with_axis_3d](https://github.com/onnx/onnx/tree/v1.18.0/onnx/backend/test/data/node/test_unique_sorted_with_axis_3d)
- [2025-05-12 · ONNX 1.18.0](https://github.com/onnx/onnx/releases/tag/v1.18.0)
- [Unique in ONNX — sorted with axis](/blog/ai-onnx-unique-sorted-with-axis/)
- [2026-02 tutorial archive](/blog/month/2026-02/)

## Reflections

Both `Unique` runs report one change. Editing flat index 8 moves the output at `[1, 1, 0]` from `1` to `2`. Editing 0 changes `[0, 1, 0]` from `1` to `2`. A count alone would miss a misplaced value.

## A question to consider

If the two results in `test_unique_sorted_with_axis_3d` were swapped, what would a count-only test miss? How would you check both `[1, 1, 0]` and `[0, 1, 0]`?
