---
title: "Transpose in ONNX — all permutations 4"
description: "One edit, one changed output value. Do the indices match too? Hold the other inputs fixed in test_transpose_all_permutations_4 (opset 23) while flat index 12 of data goes from 0.5680445 to 1.568045."
pubDate: 2026-08-27
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["AI Engineering", "ONNX", "Model Testing"]
featured: false
draft: false
summaryZh: "改一个，动一个。可它们的下标也一样吗？在 ONNX Transpose 的 test_transpose_all_permutations_4 样例里，data 展平后下标 12 处的值从 0.5680445 改为 1.568045，其余输入不动。"
---

The permutation gives the output coordinate of a changed input.

At flat index 12 in `data`, change `0.5680445` to `1.568045`. One value changes in `transposed`.

## Inputs and operator settings
| Input | Type | Shape | First values |
|---|---|---|---|
| `data` | `float32` | `[2, 3, 4]` | `0.5488135, 0.7151893, 0.6027634, 0.5448832` |

Explicit node attributes are `{"perm": [2, 0, 1]}`.

## Run the experiment
```shell
python -m pip install onnx==1.18.0 numpy==2.2.6 protobuf==5.29.5
```

```python
from onnx_lab import probe

probe("test_transpose_all_permutations_4", 12)
```

## What changed in the output

```text
data[flat 12]: 0.5680445 -> 1.568045
transposed: [4, 2, 3] -> [4, 2, 3]
changed = 1
first [0, 1, 0]: 0.5680445 -> 1.568045
```

## Try a different input position

```python
probe("test_transpose_all_permutations_4", 0)
```

```text
data[flat 0]: 0.5488135 -> 1.548814
transposed: [4, 2, 3] -> [4, 2, 3]
changed = 1
first [0, 0, 0]: 0.5488135 -> 1.548814
```

## Sources and further reading
- [2025-05-12 · ONNX 1.18.0 · test_transpose_all_permutations_4](https://github.com/onnx/onnx/tree/v1.18.0/onnx/backend/test/data/node/test_transpose_all_permutations_4)
- [2025-05-12 · ONNX 1.18.0](https://github.com/onnx/onnx/releases/tag/v1.18.0)
- [Transpose in ONNX — all permutations 5](/blog/ai-onnx-transpose-all-permutations-5/)
- [2026-08 tutorial archive](/blog/month/2026-08/)

## Reflections

Both `Transpose` runs report one change. Editing flat index 12 moves the output at `[0, 1, 0]` from `0.5680445` to `1.568045`. Editing 0 changes `[0, 0, 0]` from `0.5488135` to `1.548814`. A count alone would miss a misplaced value.

## A question to consider

If the two results in `test_transpose_all_permutations_4` were swapped, what would a count-only test miss? How would you check both `[0, 1, 0]` and `[0, 0, 0]`?
