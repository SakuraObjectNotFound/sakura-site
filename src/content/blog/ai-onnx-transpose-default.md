---
title: "Transpose in ONNX — default"
description: "Hold the other inputs fixed in test_transpose_default (opset 23) while flat index 12 of data goes from 0.5680445 to 1.568045. A solo act at the output. Exactly one position changes."
pubDate: 2026-08-14
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["AI Engineering", "ONNX", "Model Testing"]
featured: false
draft: false
summaryZh: "在 ONNX Transpose 的 test_transpose_default 样例里，data 展平后下标 12 处的值从 0.5680445 改为 1.568045，其余输入不动。输出端的独角戏，变动只落在一个位置。"
---

The permutation gives the output coordinate of a changed input.

At flat index 12 in `data`, change `0.5680445` to `1.568045`. One value changes in `transposed`.

## Inputs and operator settings
| Input | Type | Shape | First values |
|---|---|---|---|
| `data` | `float32` | `[2, 3, 4]` | `0.5488135, 0.7151893, 0.6027634, 0.5448832` |

This node uses default attributes.

## Run the experiment
```shell
python -m pip install onnx==1.18.0 numpy==2.2.6 protobuf==5.29.5
```

```python
from onnx_lab import probe

probe("test_transpose_default", 12)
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
probe("test_transpose_default", 0)
```

```text
data[flat 0]: 0.5488135 -> 1.548814
transposed: [4, 3, 2] -> [4, 3, 2]
changed = 1
first [0, 0, 0]: 0.5488135 -> 1.548814
```

## Sources and further reading
- [2025-05-12 · ONNX 1.18.0 · test_transpose_default](https://github.com/onnx/onnx/tree/v1.18.0/onnx/backend/test/data/node/test_transpose_default)
- [2025-05-12 · ONNX 1.18.0](https://github.com/onnx/onnx/releases/tag/v1.18.0)
- [Transpose in ONNX — all permutations 0](/blog/ai-onnx-transpose-all-permutations-0/)
- [2026-08 tutorial archive](/blog/month/2026-08/)

## Reflections

Both `Transpose` runs report one change. Editing flat index 12 moves the output at `[0, 0, 1]` from `0.5680445` to `1.568045`. Editing 0 changes `[0, 0, 0]` from `0.5488135` to `1.548814`. A count alone would miss a misplaced value.

Compare this run with [`test_transpose_all_permutations_3`](/blog/ai-onnx-transpose-all-permutations-3/). Start with `perm` (omitted here, `[1, 2, 0]` there). Check shapes separately from values to see where the setting makes a difference.

## A question to consider

If the two results in `test_transpose_default` were swapped, what would a count-only test miss? How would you check both `[0, 0, 1]` and `[0, 0, 0]`?
