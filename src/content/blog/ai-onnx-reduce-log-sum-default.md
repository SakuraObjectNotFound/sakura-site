---
title: "ReduceLogSum in ONNX — default"
description: "Trace ReduceLogSum on fixture test_reduce_log_sum_default at opset 18. Change one element, hold the other feeds fixed and count the output values that move beyond tolerance."
pubDate: 2026-04-21
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["AI Engineering", "ONNX", "Model Testing"]
featured: false
draft: false
summaryZh: "在 ONNX 18 号算子集中观察和的对数。固定 test_reduce_log_sum_default 的形状与其他输入，改动一个元素，并逐项统计输出差异。"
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

## Sources and further reading
- [2025-05-12 · ONNX 1.18.0 · test_reduce_log_sum_default](https://github.com/onnx/onnx/tree/v1.18.0/onnx/backend/test/data/node/test_reduce_log_sum_default)
- [2025-05-12 · ONNX 1.18.0](https://github.com/onnx/onnx/releases/tag/v1.18.0)
- [ReduceLogSum in ONNX — desc axes](/blog/ai-onnx-reduce-log-sum-desc-axes/)
- [2026-04 tutorial archive](/blog/month/2026-04/)

## Reflections
I would put the first checkpoint on `reduced` at `[0, 0, 0]`. It moves from `3.433497` to `3.465261`, with just one value outside the tolerance. Inspecting only the first element can miss that response.

## A question to consider
All 1 values in `reduced` changed. Can you find an input for which at least one stays the same?
