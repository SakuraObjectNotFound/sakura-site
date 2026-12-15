---
title: "Size in ONNX — a one-element change, input shape [2, 3]"
description: "The outputs keep the secret. No clue lies outside tolerance. In test_size_example (opset 23), flat index 3 of x goes from 4 to 5."
pubDate: 2026-10-24
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["AI Engineering", "ONNX", "Model Testing"]
featured: false
draft: false
summaryZh: "输出集体保密，容差之外找不到一条线索。ONNX Size（opset 23，test_size_example）中，x 展平后下标 3 处的值从 4 改为 5。"
---

A value change preserves the count when dimensions stay fixed.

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

probe("test_size_example", 3)
```

## What changed in the output

```text
x[flat 3]: 4 -> 5
y: [] -> []
changed = 0
```

## Try a different input position

```python
probe("test_size_example", 0)
```

```text
x[flat 0]: 1 -> 2
y: [] -> []
changed = 0
```

## Sources and further reading
- [2025-05-12 · ONNX 1.18.0 · test_size_example](https://github.com/onnx/onnx/tree/v1.18.0/onnx/backend/test/data/node/test_size_example)
- [2025-05-12 · ONNX 1.18.0](https://github.com/onnx/onnx/releases/tag/v1.18.0)
- [Size in ONNX — a one-element change](/blog/ai-onnx-size/)
- [2026-10 tutorial archive](/blog/month/2026-10/)

## Reflections

In `Size`, neither the first edit (`4` to `5`) nor the second (`1` to `2`) changed `y` beyond tolerance. That covers just two changes, at indices 3 and 0. I would keep those input pairs alongside a positive control that does affect the output.

## A question to consider

Look at the inputs for `test_size_example`. Which value would you change first to make at least one difference visible in `y`, and why?
