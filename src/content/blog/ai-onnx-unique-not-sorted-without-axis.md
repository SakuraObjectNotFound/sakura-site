---
title: "Unique in ONNX — unsorted values without axis"
description: "Trace Unique on fixture test_unique_not_sorted_without_axis at opset 11. Change one element, hold the other feeds fixed and count the output values that move beyond tolerance."
pubDate: 2026-12-10
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["AI Engineering", "ONNX", "Model Testing"]
featured: false
draft: false
summaryZh: "在 ONNX 11 号算子集中观察去重并记录索引。固定 test_unique_not_sorted_without_axis 的形状与其他输入，改动一个元素，并逐项统计输出差异。"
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

## Sources and further reading
- [2025-05-12 · ONNX 1.18.0 · test_unique_not_sorted_without_axis](https://github.com/onnx/onnx/tree/v1.18.0/onnx/backend/test/data/node/test_unique_not_sorted_without_axis)
- [2025-05-12 · ONNX 1.18.0](https://github.com/onnx/onnx/releases/tag/v1.18.0)
- [Unique in ONNX — sorted without axis](/blog/ai-onnx-unique-sorted-without-axis/)
- [2026-12 tutorial archive](/blog/month/2026-12/)

## Reflections
I would put the first checkpoint on `Y` at `[2]`. It moves from `3` to `4`, with 2 positions beyond tolerance in this output. Inspecting only the first element can miss that response.

## A question to consider
In `Y`, 2 of 4 positions stayed within tolerance. Compare one of those with a changed position. Which input indices could each depend on?
