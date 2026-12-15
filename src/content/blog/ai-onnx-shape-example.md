---
title: "Shape in ONNX — a one-element change, input shape [2, 3]"
description: "Hold the other inputs fixed in test_shape_example (opset 23) while flat index 3 of x goes from 4 to 5. Can the edit pass unnoticed? This time every difference stays within tolerance."
pubDate: 2026-12-01
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["AI Engineering", "ONNX", "Model Testing"]
featured: false
draft: false
summaryZh: "在 ONNX Shape 的 test_shape_example 样例里，x 展平后下标 3 处的值从 4 改为 5，其余输入不动。动过的输入能躲过检查吗？这次输出差异都在容差内。"
---

Changing a payload value alone usually leaves the reported dimensions intact.

At flat index 3 in `x`, change `4` to `5`. All values in `y` stay within tolerance.

## Inputs and operator settings
| Input | Type | Shape | First values |
|---|---|---|---|
| `x` | `float32` | `[2, 3]` | `1, 2, 3, 4` |

This node uses default attributes.

## Run the experiment
```shell
python -m pip install onnx==1.18.0 numpy==2.2.6 protobuf==5.29.5
```

```python
from onnx_lab import probe

probe("test_shape_example", 3)
```

## What changed in the output

```text
x[flat 3]: 4 -> 5
y: [2] -> [2]
changed = 0
```

## Try a different input position

```python
probe("test_shape_example", 0)
```

```text
x[flat 0]: 1 -> 2
y: [2] -> [2]
changed = 0
```

## Sources and further reading
- [2025-05-12 · ONNX 1.18.0 · test_shape_example](https://github.com/onnx/onnx/tree/v1.18.0/onnx/backend/test/data/node/test_shape_example)
- [2025-05-12 · ONNX 1.18.0](https://github.com/onnx/onnx/releases/tag/v1.18.0)
- [Shape in ONNX — a one-element change](/blog/ai-onnx-shape/)
- [2026-12 tutorial archive](/blog/month/2026-12/)

## Reflections

In `Shape`, neither the first edit (`4` to `5`) nor the second (`1` to `2`) changed `y` beyond tolerance. That covers just two changes, at indices 3 and 0. I would keep those input pairs alongside a positive control that does affect the output.

## A question to consider

Look at the inputs for `test_shape_example`. Which value would you change first to make at least one difference visible in `y`, and why?
