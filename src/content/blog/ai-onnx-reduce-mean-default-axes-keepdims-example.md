---
title: "ReduceMean in ONNX — default axes keepdims"
description: "Hold the other inputs fixed in test_reduce_mean_default_axes_keepdims_example (opset 18) while flat index 6 of data goes from 40 to 41. One edit, one changed output value. Do the indices match too?"
pubDate: 2026-10-18
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["AI Engineering", "ONNX", "Model Testing"]
featured: false
draft: false
summaryZh: "在 ONNX ReduceMean 的 test_reduce_mean_default_axes_keepdims_example 样例里，data 展平后下标 6 处的值从 40 改为 41，其余输入不动。改一个，动一个。可它们的下标也一样吗？"
---

The size of the reduced group determines how much a single change is diluted.

At flat index 6 in `data`, change `40` to `41`. One value changes in `reduced`.

## Inputs and operator settings
| Input | Type | Shape | First values |
|---|---|---|---|
| `data` | `float32` | `[3, 2, 2]` | `5, 1, 20, 2` |
| `axes` | `int64` | `[0]` | `[]` |

Explicit node attributes are `{"keepdims": 1}`.

## Run the experiment
```shell
python -m pip install onnx==1.18.0 numpy==2.2.6 protobuf==5.29.5
```

```python
from onnx_lab import probe

probe("test_reduce_mean_default_axes_keepdims_example", 6)
```

## What changed in the output

```text
data[flat 6]: 40 -> 41
reduced: [1, 1, 1] -> [1, 1, 1]
changed = 1
first [0, 0, 0]: 18.25 -> 18.33333
```

## Try a different input position

```python
probe("test_reduce_mean_default_axes_keepdims_example", 0)
```

```text
data[flat 0]: 5 -> 6
reduced: [1, 1, 1] -> [1, 1, 1]
changed = 1
first [0, 0, 0]: 18.25 -> 18.33333
```

## Sources and further reading
- [2025-05-12 · ONNX 1.18.0 · test_reduce_mean_default_axes_keepdims_example](https://github.com/onnx/onnx/tree/v1.18.0/onnx/backend/test/data/node/test_reduce_mean_default_axes_keepdims_example)
- [2025-05-12 · ONNX 1.18.0](https://github.com/onnx/onnx/releases/tag/v1.18.0)
- [ReduceMean in ONNX — keepdims](/blog/ai-onnx-reduce-mean-keepdims-example/)
- [2026-10 tutorial archive](/blog/month/2026-10/)

## Reflections

Edits at flat indices 6 and 0 both reach `[0, 0, 0]` in `reduced`. Its original value of `18.25` becomes `18.33333` and `18.33333` in the separate runs. One output position can respond to more than one input.

## A question to consider

In `test_reduce_mean_default_axes_keepdims_example`, change both inputs together. Could you predict the change at `[0, 0, 0]` by adding the two separate effects?
