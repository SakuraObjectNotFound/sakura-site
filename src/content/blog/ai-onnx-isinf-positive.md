---
title: "IsInf in ONNX — positive"
description: "We marked the input. No trace exceeds tolerance at the output. Hold the other inputs fixed in test_isinf_positive (opset 20) while flat index 3 of x goes from 3.6 to 4.6."
pubDate: 2026-02-07
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["AI Engineering", "ONNX", "Model Testing"]
featured: false
draft: false
summaryZh: "给输入留个记号，输出端却找不到超出容差的痕迹。在 ONNX IsInf 的 test_isinf_positive 样例里，x 展平后下标 3 处的值从 3.6 改为 4.6，其余输入不动。"
---

The mask changes only when a value crosses into or out of an infinity category.

At flat index 3 in `x`, change `3.6` to `4.6`. All values in `y` stay within tolerance.

## Inputs and operator settings
| Input | Type | Shape | First values |
|---|---|---|---|
| `x` | `float32` | `[6]` | `-1.7, nan, inf, 3.6` |

Explicit node attributes are `{"detect_negative": 0}`.

## Run the experiment
```shell
python -m pip install onnx==1.18.0 numpy==2.2.6 protobuf==5.29.5
```

```python
from onnx_lab import probe

probe("test_isinf_positive", 3)
```

## What changed in the output

```text
x[flat 3]: 3.6 -> 4.6
y: [6] -> [6]
changed = 0
```

## Try a different input position

```python
probe("test_isinf_positive", 0)
```

```text
x[flat 0]: -1.7 -> -0.7
y: [6] -> [6]
changed = 0
```

## Sources and further reading
- [2025-05-12 · ONNX 1.18.0 · test_isinf_positive](https://github.com/onnx/onnx/tree/v1.18.0/onnx/backend/test/data/node/test_isinf_positive)
- [2025-05-12 · ONNX 1.18.0](https://github.com/onnx/onnx/releases/tag/v1.18.0)
- [2026-02 tutorial archive](/blog/month/2026-02/)

## Reflections

In `IsInf`, neither the first edit (`3.6` to `4.6`) nor the second (`-1.7` to `-0.7`) changed `y` beyond tolerance. That covers just two changes, at indices 3 and 0. I would keep those input pairs alongside a positive control that does affect the output.

## A question to consider

Look at the inputs for `test_isinf_positive`. Which value would you change first to make at least one difference visible in `y`, and why?
