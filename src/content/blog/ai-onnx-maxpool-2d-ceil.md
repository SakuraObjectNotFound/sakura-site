---
title: "MaxPool in ONNX — 2d ceil"
description: "A little commotion at the input. Every output difference stays within tolerance. In test_maxpool_2d_ceil (opset 22), flat index 8 of x goes from 9 to 10."
pubDate: 2026-01-06
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["AI Engineering", "ONNX", "Model Testing"]
featured: false
draft: false
summaryZh: "输入这边忙着改数，输出那边全在容差里喝茶。ONNX MaxPool（opset 22，test_maxpool_2d_ceil）中，x 展平后下标 8 处的值从 9 改为 10。"
---

A changed value affects a window only if it changes the winning value or index.

At flat index 8 in `x`, change `9` to `10`. All values in `y` stay within tolerance.

## Inputs and operator settings
| Input | Type | Shape | First values |
|---|---|---|---|
| `x` | `float32` | `[1, 1, 4, 4]` | `1, 2, 3, 4` |

Explicit node attributes are `{"ceil_mode": 1, "kernel_shape": [3, 3], "strides": [2, 2]}`.

## Run the experiment
```shell
python -m pip install onnx==1.18.0 numpy==2.2.6 protobuf==5.29.5
```

```python
from onnx_lab import probe

probe("test_maxpool_2d_ceil", 8)
```

## What changed in the output

```text
x[flat 8]: 9 -> 10
y: [1, 1, 2, 2] -> [1, 1, 2, 2]
changed = 0
```

## Try a different input position

```python
probe("test_maxpool_2d_ceil", 0)
```

```text
x[flat 0]: 1 -> 2
y: [1, 1, 2, 2] -> [1, 1, 2, 2]
changed = 0
```

## Sources and further reading
- [2025-05-12 · ONNX 1.18.0 · test_maxpool_2d_ceil](https://github.com/onnx/onnx/tree/v1.18.0/onnx/backend/test/data/node/test_maxpool_2d_ceil)
- [2025-05-12 · ONNX 1.18.0](https://github.com/onnx/onnx/releases/tag/v1.18.0)
- [2026-01 tutorial archive](/blog/month/2026-01/)

## Reflections

In `MaxPool`, neither the first edit (`9` to `10`) nor the second (`1` to `2`) changed `y` beyond tolerance. That covers just two changes, at indices 8 and 0. I would keep those input pairs alongside a positive control that does affect the output.

## A question to consider

Look at the inputs for `test_maxpool_2d_ceil`. Which value would you change first to make at least one difference visible in `y`, and why?
