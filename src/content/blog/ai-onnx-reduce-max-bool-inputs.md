---
title: "ReduceMax in ONNX — bool inputs"
description: "The detective comes back empty-handed. Every difference is within tolerance. Hold the other inputs fixed in test_reduce_max_bool_inputs (opset 20) while flat index 4 of data goes from False to True."
pubDate: 2026-10-06
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["AI Engineering", "ONNX", "Model Testing"]
featured: false
draft: false
summaryZh: "数值侦探这次空手而归，逐项检查也没有差异越过容差。在 ONNX ReduceMax 的 test_reduce_max_bool_inputs 样例里，data 展平后下标 4 处的值从 False 改为 True，其余输入不动。"
---

A changed non-maximum can leave the reduction output unchanged.

At flat index 4 in `data`, change `False` to `True`. All values in `reduced` stay within tolerance.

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

probe("test_reduce_max_bool_inputs", 4)
```

## What changed in the output

```text
data[flat 4]: False -> True
reduced: [4, 1] -> [4, 1]
changed = 0
```

## Try a different input position

```python
probe("test_reduce_max_bool_inputs", 0)
```

```text
data[flat 0]: True -> False
reduced: [4, 1] -> [4, 1]
changed = 0
```

## Sources and further reading
- [2025-05-12 · ONNX 1.18.0 · test_reduce_max_bool_inputs](https://github.com/onnx/onnx/tree/v1.18.0/onnx/backend/test/data/node/test_reduce_max_bool_inputs)
- [2025-05-12 · ONNX 1.18.0](https://github.com/onnx/onnx/releases/tag/v1.18.0)
- [ReduceMax in ONNX — do not keepdims](/blog/ai-onnx-reduce-max-do-not-keepdims-example/)
- [2026-10 tutorial archive](/blog/month/2026-10/)

## Reflections

In `ReduceMax`, neither the first edit (`False` to `True`) nor the second (`True` to `False`) changed `reduced` beyond tolerance. That covers just two changes, at indices 4 and 0. I would keep those input pairs alongside a positive control that does affect the output.

## A question to consider

Look at the inputs for `test_reduce_max_bool_inputs`. Which value would you change first to make at least one difference visible in `reduced`, and why?
