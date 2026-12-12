---
title: "Where in ONNX — a one-element change"
description: "Trace Where on fixture test_where_example at opset 16. Change one element, hold the other feeds fixed and count the output values that move beyond tolerance."
pubDate: 2026-10-06
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["AI Engineering", "ONNX", "Model Testing"]
featured: false
draft: false
summaryZh: "在 ONNX 16 号算子集中观察按条件选择分支。固定 test_where_example 的形状与其他输入，改动一个元素，并逐项统计输出差异。"
---

The condition picks the contributing source at each output coordinate.

At flat index 2 in `condition`, change `True` to `False`. One value changes in `z`.

## Inputs and operator settings
| Input | Type | Shape | First values |
|---|---|---|---|
| `condition` | `bool` | `[2, 2]` | `True, False, True, True` |
| `x` | `float32` | `[2, 2]` | `1, 2, 3, 4` |
| `y` | `float32` | `[2, 2]` | `9, 8, 7, 6` |

This node uses default attributes.

## Run the experiment
```shell
python -m pip install onnx==1.18.0 numpy==2.2.6 protobuf==5.29.5
```

```python
from onnx_lab import probe

probe("test_where_example", 2)
```

## What changed in the output

```text
condition[flat 2]: True -> False
z: [2, 2] -> [2, 2]
changed = 1
first [1, 0]: 3 -> 7
```

## Try a different input position

```python
probe("test_where_example", 0)
```

```text
condition[flat 0]: True -> False
z: [2, 2] -> [2, 2]
changed = 1
first [0, 0]: 1 -> 9
```

## Sources and further reading
- [2025-05-12 · ONNX 1.18.0 · test_where_example](https://github.com/onnx/onnx/tree/v1.18.0/onnx/backend/test/data/node/test_where_example)
- [2025-05-12 · ONNX 1.18.0](https://github.com/onnx/onnx/releases/tag/v1.18.0)
- [Where in ONNX — long](/blog/ai-onnx-where-long-example/)
- [2026-10 tutorial archive](/blog/month/2026-10/)

## Reflections

Both `Where` runs report one change. Editing flat index 2 moves the output at `[1, 0]` from `3` to `7`. Editing 0 changes `[0, 0]` from `1` to `9`. A count alone would miss a misplaced value.

Compare the inputs here (`bool [2, 2], float32 [2, 2], float32 [2, 2]`) with those in [`test_where_long_example`](/blog/ai-onnx-where-long-example/) (`bool [2, 2], int64 [2, 2], int64 [2, 2]`). Map the flat offsets back to coordinates before comparing the two edits.

## A question to consider

If the two results in `test_where_example` were swapped, what would a count-only test miss? How would you check both `[1, 0]` and `[0, 0]`?
