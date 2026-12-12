---
title: "ReduceL1 in ONNX — do not keepdims"
description: "Trace ReduceL1 on fixture test_reduce_l1_do_not_keepdims_example at opset 18. Change one element, hold the other feeds fixed and count the output values that move beyond tolerance."
pubDate: 2026-03-10
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["AI Engineering", "ONNX", "Model Testing"]
featured: false
draft: false
summaryZh: "在 ONNX 18 号算子集中观察绝对值求和。固定 test_reduce_l1_do_not_keepdims_example 的形状与其他输入，改动一个元素，并逐项统计输出差异。"
---

Signs disappear before summation across the selected axes.

At flat index 6 in `data`, change `7` to `8`. One value changes in `reduced`.

## Inputs and operator settings
| Input | Type | Shape | First values |
|---|---|---|---|
| `data` | `float32` | `[3, 2, 2]` | `1, 2, 3, 4` |
| `axes` | `int64` | `[1]` | `2` |

Explicit node attributes are `{"keepdims": 0}`.

## Run the experiment
```shell
python -m pip install onnx==1.18.0 numpy==2.2.6 protobuf==5.29.5
```

```python
from onnx_lab import probe

probe("test_reduce_l1_do_not_keepdims_example", 6)
```

## What changed in the output

```text
data[flat 6]: 7 -> 8
reduced: [3, 2] -> [3, 2]
changed = 1
first [1, 1]: 15 -> 16
```

## Try a different input position

```python
probe("test_reduce_l1_do_not_keepdims_example", 0)
```

```text
data[flat 0]: 1 -> 2
reduced: [3, 2] -> [3, 2]
changed = 1
first [0, 0]: 3 -> 4
```

## Sources and further reading
- [2025-05-12 · ONNX 1.18.0 · test_reduce_l1_do_not_keepdims_example](https://github.com/onnx/onnx/tree/v1.18.0/onnx/backend/test/data/node/test_reduce_l1_do_not_keepdims_example)
- [2025-05-12 · ONNX 1.18.0](https://github.com/onnx/onnx/releases/tag/v1.18.0)
- [2026-03 tutorial archive](/blog/month/2026-03/)

## Reflections

Both `ReduceL1` runs report one change. Editing flat index 6 moves the output at `[1, 1]` from `15` to `16`. Editing 0 changes `[0, 0]` from `3` to `4`. A count alone would miss a misplaced value.

## A question to consider

If the two results in `test_reduce_l1_do_not_keepdims_example` were swapped, what would a count-only test miss? How would you check both `[1, 1]` and `[0, 0]`?
