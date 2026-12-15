---
title: "Transpose in ONNX — all permutations 5"
description: "Just one output value breaks ranks beyond tolerance. Guess where. In test_transpose_all_permutations_5 (opset 23), flat index 12 of data goes from 0.5680445 to 1.568045."
pubDate: 2026-08-20
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["AI Engineering", "ONNX", "Model Testing"]
featured: false
draft: false
summaryZh: "只有一个位置的变化超过了容差。猜猜在哪儿？ONNX Transpose（opset 23，test_transpose_all_permutations_5）中，data 展平后下标 12 处的值从 0.5680445 改为 1.568045。"
---

The permutation gives the output coordinate of a changed input.

At flat index 12 in `data`, change `0.5680445` to `1.568045`. One value changes in `transposed`.

## Inputs and operator settings
| Input | Type | Shape | First values |
|---|---|---|---|
| `data` | `float32` | `[2, 3, 4]` | `0.5488135, 0.7151893, 0.6027634, 0.5448832` |

Explicit node attributes are `{"perm": [2, 1, 0]}`.

## Run the experiment
```shell
python -m pip install onnx==1.18.0 numpy==2.2.6 protobuf==5.29.5
```

```python
from onnx_lab import probe

probe("test_transpose_all_permutations_5", 12)
```

## What changed in the output

```text
data[flat 12]: 0.5680445 -> 1.568045
transposed: [4, 3, 2] -> [4, 3, 2]
changed = 1
first [0, 0, 1]: 0.5680445 -> 1.568045
```

## Try a different input position

```python
probe("test_transpose_all_permutations_5", 0)
```

```text
data[flat 0]: 0.5488135 -> 1.548814
transposed: [4, 3, 2] -> [4, 3, 2]
changed = 1
first [0, 0, 0]: 0.5488135 -> 1.548814
```

## Sources and further reading
- [2025-05-12 · ONNX 1.18.0 · test_transpose_all_permutations_5](https://github.com/onnx/onnx/tree/v1.18.0/onnx/backend/test/data/node/test_transpose_all_permutations_5)
- [2025-05-12 · ONNX 1.18.0](https://github.com/onnx/onnx/releases/tag/v1.18.0)
- [Transpose in ONNX — default](/blog/ai-onnx-transpose-default/)
- [2026-08 tutorial archive](/blog/month/2026-08/)

## Reflections

Both `Transpose` runs report one change. Editing flat index 12 moves the output at `[0, 0, 1]` from `0.5680445` to `1.568045`. Editing 0 changes `[0, 0, 0]` from `0.5488135` to `1.548814`. A count alone would miss a misplaced value.

Compare this run with [`test_transpose_default`](/blog/ai-onnx-transpose-default/). Start with `perm` (`[2, 1, 0]` here, omitted there). Check shapes separately from values to see where the setting makes a difference.

## A question to consider

If the two results in `test_transpose_all_permutations_5` were swapped, what would a count-only test miss? How would you check both `[0, 0, 1]` and `[0, 0, 0]`?
