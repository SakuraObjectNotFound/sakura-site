---
title: "Size in ONNX — a one-element change"
description: "Hold the other inputs fixed in test_size (opset 23) while flat index 30 of x goes from 0.1549474 to 1.154947. Can the edit pass unnoticed? This time every difference stays within tolerance."
pubDate: 2026-03-13
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["AI Engineering", "ONNX", "Model Testing"]
featured: false
draft: false
summaryZh: "在 ONNX Size 的 test_size 样例里，x 展平后下标 30 处的值从 0.1549474 改为 1.154947，其余输入不动。动过的输入能躲过检查吗？这次输出差异都在容差内。"
---

A value change preserves the count when dimensions stay fixed.

At flat index 30 in `x`, change `0.1549474` to `1.154947`. All values in `y` stay within tolerance.

## Inputs and operator settings
| Input | Type | Shape | First values |
|---|---|---|---|
| `x` | `float32` | `[3, 4, 5]` | `1.764052, 0.4001572, 0.978738, 2.240893` |

This node uses default attributes.

## Run the experiment
```shell
python -m pip install onnx==1.18.0 numpy==2.2.6 protobuf==5.29.5
```

```python
from onnx_lab import probe

probe("test_size", 30)
```

## What changed in the output

```text
x[flat 30]: 0.1549474 -> 1.154947
y: [] -> []
changed = 0
```

## Try a different input position

```python
probe("test_size", 0)
```

```text
x[flat 0]: 1.764052 -> 2.764052
y: [] -> []
changed = 0
```

## Sources and further reading
- [2025-05-12 · ONNX 1.18.0 · test_size](https://github.com/onnx/onnx/tree/v1.18.0/onnx/backend/test/data/node/test_size)
- [2025-05-12 · ONNX 1.18.0](https://github.com/onnx/onnx/releases/tag/v1.18.0)
- [2026-03 tutorial archive](/blog/month/2026-03/)

## Reflections

In `Size`, neither the first edit (`0.1549474` to `1.154947`) nor the second (`1.764052` to `2.764052`) changed `y` beyond tolerance. That covers just two changes, at indices 30 and 0. I would keep those input pairs alongside a positive control that does affect the output.

## A question to consider

Look at the inputs for `test_size`. Which value would you change first to make at least one difference visible in `y`, and why?
