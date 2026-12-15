---
title: "GreaterOrEqual in ONNX — comparing a 3D tensor against a length-five vector"
description: "In test_greater_equal_bcast (opset 16), flat index 30 of x goes from 0.1549474 to 1.154947. The detective comes back empty-handed. Every difference is within tolerance."
pubDate: 2026-05-14
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["AI Engineering", "ONNX", "Model Testing"]
featured: false
draft: false
summaryZh: "ONNX GreaterOrEqual（opset 16，test_greater_equal_bcast）中，x 展平后下标 30 处的值从 0.1549474 改为 1.154947。数值侦探这次空手而归，逐项检查也没有差异越过容差。"
---

A value equal to the threshold already satisfies this comparison.

At flat index 30 in `x`, change `0.1549474` to `1.154947`. All values in `greater_equal` stay within tolerance.

## Inputs and operator settings
| Input | Type | Shape | First values |
|---|---|---|---|
| `x` | `float32` | `[3, 4, 5]` | `1.764052, 0.4001572, 0.978738, 2.240893` |
| `y` | `float32` | `[5]` | `-0.6724604, -0.3595532, -0.8131463, -1.726283` |

This node uses default attributes.

## Run the experiment
```shell
python -m pip install onnx==1.18.0 numpy==2.2.6 protobuf==5.29.5
```

```python
from onnx_lab import probe

probe("test_greater_equal_bcast", 30)
```

## What changed in the output

```text
x[flat 30]: 0.1549474 -> 1.154947
greater_equal: [3, 4, 5] -> [3, 4, 5]
changed = 0
```

## Try a different input position

```python
probe("test_greater_equal_bcast", 0)
```

```text
x[flat 0]: 1.764052 -> 2.764052
greater_equal: [3, 4, 5] -> [3, 4, 5]
changed = 0
```

## Sources and further reading
- [2025-05-12 · ONNX 1.18.0 · test_greater_equal_bcast](https://github.com/onnx/onnx/tree/v1.18.0/onnx/backend/test/data/node/test_greater_equal_bcast)
- [2025-05-12 · ONNX 1.18.0](https://github.com/onnx/onnx/releases/tag/v1.18.0)
- [2026-05 tutorial archive](/blog/month/2026-05/)

## Reflections

In `GreaterOrEqual`, neither the first edit (`0.1549474` to `1.154947`) nor the second (`1.764052` to `2.764052`) changed `greater_equal` beyond tolerance. That covers just two changes, at indices 30 and 0. I would keep those input pairs alongside a positive control that does affect the output.

Compare the inputs here (`float32 [3, 4, 5], float32 [5]`) with those in [`test_greater_equal`](/blog/ai-onnx-greater-equal/) (`float32 [3, 4, 5], float32 [3, 4, 5]`). Map the flat offsets back to coordinates before comparing the two edits.

## A question to consider

Look at the inputs for `test_greater_equal_bcast`. Which value would you change first to make at least one difference visible in `greater_equal`, and why?
