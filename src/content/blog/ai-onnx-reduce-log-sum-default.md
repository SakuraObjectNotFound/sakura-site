---
title: "ReduceLogSum in ONNX — default"
description: "Hold the other inputs fixed in test_reduce_log_sum_default (opset 18) while flat index 30 of data goes from 0.2645556 to 1.264556. One changed output value is enough for a little index detective work."
pubDate: 2026-04-21
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["AI Engineering", "ONNX", "Model Testing"]
featured: false
draft: false
summaryZh: "在 ONNX ReduceLogSum 的 test_reduce_log_sum_default 样例里，data 展平后下标 30 处的值从 0.2645556 改为 1.264556，其余输入不动。只揪出一个变化的位置，也值得顺着下标走一遍。"
---

Summation happens before the logarithm along the selected axes.

At flat index 30 in `data`, change `0.2645556` to `1.264556`. One value changes in `reduced`.

## Inputs and operator settings
| Input | Type | Shape | First values |
|---|---|---|---|
| `data` | `float32` | `[3, 4, 5]` | `0.5488135, 0.7151893, 0.6027634, 0.5448832` |
| `axes` | `int64` | `[0]` | `[]` |

This node uses default attributes.

## Run the experiment
```shell
python -m pip install onnx==1.18.0 numpy==2.2.6 protobuf==5.29.5
```

```python
from onnx_lab import probe

probe("test_reduce_log_sum_default", 30)
```

## What changed in the output

```text
data[flat 30]: 0.2645556 -> 1.264556
reduced: [1, 1, 1] -> [1, 1, 1]
changed = 1
first [0, 0, 0]: 3.433497 -> 3.465261
```

## Try a different input position

```python
probe("test_reduce_log_sum_default", 0)
```

```text
data[flat 0]: 0.5488135 -> 1.548814
reduced: [1, 1, 1] -> [1, 1, 1]
changed = 1
first [0, 0, 0]: 3.433497 -> 3.465261
```

## Sources and further reading
- [2025-05-12 · ONNX 1.18.0 · test_reduce_log_sum_default](https://github.com/onnx/onnx/tree/v1.18.0/onnx/backend/test/data/node/test_reduce_log_sum_default)
- [2025-05-12 · ONNX 1.18.0](https://github.com/onnx/onnx/releases/tag/v1.18.0)
- [ReduceLogSum in ONNX — desc axes](/blog/ai-onnx-reduce-log-sum-desc-axes/)
- [2026-04 tutorial archive](/blog/month/2026-04/)

## Reflections

Edits at flat indices 30 and 0 both reach `[0, 0, 0]` in `reduced`. Its original value of `3.433497` becomes `3.465261` and `3.465261` in the separate runs. One output position can respond to more than one input.

## A question to consider

In `test_reduce_log_sum_default`, change both inputs together. Could you predict the change at `[0, 0, 0]` by adding the two separate effects?
