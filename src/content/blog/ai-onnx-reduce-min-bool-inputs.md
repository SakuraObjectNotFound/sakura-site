---
title: "ReduceMin in ONNX — bool inputs"
description: "Hold the other inputs fixed in test_reduce_min_bool_inputs (opset 20) while flat index 4 of data goes from False to True. Roll call at the output. Exactly one value raises its hand."
pubDate: 2026-03-13
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["AI Engineering", "ONNX", "Model Testing"]
featured: false
draft: false
summaryZh: "在 ONNX ReduceMin 的 test_reduce_min_bool_inputs 样例里，data 展平后下标 4 处的值从 False 改为 True，其余输入不动。满场输出，只有一处举手说数值变了。"
---

The minimum changes only when the selected value or one of its competitors moves past it.

At flat index 4 in `data`, change `False` to `True`. One value changes in `reduced`.

## Inputs and operator settings
| Input | Type | Shape | First values |
|---|---|---|---|
| `data` | `bool` | `[4, 2]` | `True, True, True, False` |
| `axes` | `int64` | `[1]` | `1` |

Explicit node attributes are `{"keepdims": 1}`.

## Run the experiment
```shell
python -m pip install onnx==1.18.0 numpy==2.2.6 protobuf==5.29.5
```

```python
from onnx_lab import probe

probe("test_reduce_min_bool_inputs", 4)
```

## What changed in the output

```text
data[flat 4]: False -> True
reduced: [4, 1] -> [4, 1]
changed = 1
first [2, 0]: False -> True
```

## Try a different input position

```python
probe("test_reduce_min_bool_inputs", 0)
```

```text
data[flat 0]: True -> False
reduced: [4, 1] -> [4, 1]
changed = 1
first [0, 0]: True -> False
```

## Sources and further reading
- [2025-05-12 · ONNX 1.18.0 · test_reduce_min_bool_inputs](https://github.com/onnx/onnx/tree/v1.18.0/onnx/backend/test/data/node/test_reduce_min_bool_inputs)
- [2025-05-12 · ONNX 1.18.0](https://github.com/onnx/onnx/releases/tag/v1.18.0)
- [2026-03 tutorial archive](/blog/month/2026-03/)

## Reflections

Both `ReduceMin` runs report one change. Editing flat index 4 moves the output at `[2, 0]` from `False` to `True`. Editing 0 changes `[0, 0]` from `True` to `False`. A count alone would miss a misplaced value.

## A question to consider

If the two results in `test_reduce_min_bool_inputs` were swapped, what would a count-only test miss? How would you check both `[2, 0]` and `[0, 0]`?
