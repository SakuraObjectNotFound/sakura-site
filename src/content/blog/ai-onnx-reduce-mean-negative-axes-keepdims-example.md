---
title: "ReduceMean in ONNX — negative axes keepdims"
description: "A round of spot the difference with exactly one output value to circle. In test_reduce_mean_negative_axes_keepdims_example (opset 18), flat index 6 of data goes from 40 to 41."
pubDate: 2026-06-30
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["AI Engineering", "ONNX", "Model Testing"]
featured: false
draft: false
summaryZh: "在输出里玩找不同，这局只需圈一处。ONNX ReduceMean（opset 18，test_reduce_mean_negative_axes_keepdims_example）中，data 展平后下标 6 处的值从 40 改为 41。"
---

The size of the reduced group determines how much a single change is diluted.

At flat index 6 in `data`, change `40` to `41`. One value changes in `reduced`.

## Inputs and operator settings
| Input | Type | Shape | First values |
|---|---|---|---|
| `data` | `float32` | `[3, 2, 2]` | `5, 1, 20, 2` |
| `axes` | `int64` | `[1]` | `-2` |

Explicit node attributes are `{"keepdims": 1}`.

## Run the experiment
```shell
python -m pip install onnx==1.18.0 numpy==2.2.6 protobuf==5.29.5
```

```python
from onnx_lab import probe

probe("test_reduce_mean_negative_axes_keepdims_example", 6)
```

## What changed in the output

```text
data[flat 6]: 40 -> 41
reduced: [3, 1, 2] -> [3, 1, 2]
changed = 1
first [1, 0, 0]: 35 -> 35.5
```

## Try a different input position

```python
probe("test_reduce_mean_negative_axes_keepdims_example", 0)
```

```text
data[flat 0]: 5 -> 6
reduced: [3, 1, 2] -> [3, 1, 2]
changed = 1
first [0, 0, 0]: 12.5 -> 13
```

## Sources and further reading
- [2025-05-12 · ONNX 1.18.0 · test_reduce_mean_negative_axes_keepdims_example](https://github.com/onnx/onnx/tree/v1.18.0/onnx/backend/test/data/node/test_reduce_mean_negative_axes_keepdims_example)
- [2025-05-12 · ONNX 1.18.0](https://github.com/onnx/onnx/releases/tag/v1.18.0)
- [ReduceMean in ONNX — do not keepdims](/blog/ai-onnx-reduce-mean-do-not-keepdims-example/)
- [2026-06 tutorial archive](/blog/month/2026-06/)

## Reflections

Both `ReduceMean` runs report one change. Editing flat index 6 moves the output at `[1, 0, 0]` from `35` to `35.5`. Editing 0 changes `[0, 0, 0]` from `12.5` to `13`. A count alone would miss a misplaced value.

I would compare the first runs of `test_reduce_mean_negative_axes_keepdims_example` and [`test_reduce_mean_keepdims_example`](/blog/ai-onnx-reduce-mean-keepdims-example/). If you kept just the output shape and the change count, could you identify which fixture you ran?

## A question to consider

If the two results in `test_reduce_mean_negative_axes_keepdims_example` were swapped, what would a count-only test miss? How would you check both `[1, 0, 0]` and `[0, 0, 0]`?
