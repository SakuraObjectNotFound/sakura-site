---
title: "ReduceL2 in ONNX — do not keepdims"
description: "One changed output value is enough for a little index detective work. In test_reduce_l2_do_not_keepdims_example (opset 18), flat index 6 of data goes from 7 to 8."
pubDate: 2026-04-10
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["AI Engineering", "ONNX", "Model Testing"]
featured: false
draft: false
summaryZh: "只揪出一个变化的位置，也值得顺着下标走一遍。ONNX ReduceL2（opset 18，test_reduce_l2_do_not_keepdims_example）中，data 展平后下标 6 处的值从 7 改为 8。"
---

A single squared term changes the norm of its entire reduction group.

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

probe("test_reduce_l2_do_not_keepdims_example", 6)
```

## What changed in the output

```text
data[flat 6]: 7 -> 8
reduced: [3, 2] -> [3, 2]
changed = 1
first [1, 1]: 10.63015 -> 11.31371
```

## Try a different input position

```python
probe("test_reduce_l2_do_not_keepdims_example", 0)
```

```text
data[flat 0]: 1 -> 2
reduced: [3, 2] -> [3, 2]
changed = 1
first [0, 0]: 2.236068 -> 2.828427
```

## Sources and further reading
- [2025-05-12 · ONNX 1.18.0 · test_reduce_l2_do_not_keepdims_example](https://github.com/onnx/onnx/tree/v1.18.0/onnx/backend/test/data/node/test_reduce_l2_do_not_keepdims_example)
- [2025-05-12 · ONNX 1.18.0](https://github.com/onnx/onnx/releases/tag/v1.18.0)
- [ReduceL2 in ONNX — default axes keepdims](/blog/ai-onnx-reduce-l2-default-axes-keepdims-example/)
- [2026-04 tutorial archive](/blog/month/2026-04/)

## Reflections

Both `ReduceL2` runs report one change. Editing flat index 6 moves the output at `[1, 1]` from `10.63015` to `11.31371`. Editing 0 changes `[0, 0]` from `2.236068` to `2.828427`. A count alone would miss a misplaced value.

## A question to consider

If the two results in `test_reduce_l2_do_not_keepdims_example` were swapped, what would a count-only test miss? How would you check both `[1, 1]` and `[0, 0]`?
