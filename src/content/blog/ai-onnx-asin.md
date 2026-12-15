---
title: "Asin in ONNX — a one-element change"
description: "Who moved? Take attendance and just one output position answers. In test_asin (opset 22), flat index 30 of x goes from 0.2645556 to 1.264556."
pubDate: 2026-07-02
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["AI Engineering", "ONNX", "Model Testing"]
featured: false
draft: false
summaryZh: "谁跟着变了？逐项点名，输出里只有一个位置应声。ONNX Asin（opset 22，test_asin）中，x 展平后下标 30 处的值从 0.2645556 改为 1.264556。"
---

For a real angle, the input must lie between minus one and one.

At flat index 30 in `x`, change `0.2645556` to `1.264556`. One value changes in `y`.

## Inputs and operator settings
| Input | Type | Shape | First values |
|---|---|---|---|
| `x` | `float32` | `[3, 4, 5]` | `0.5488135, 0.7151893, 0.6027634, 0.5448832` |

This node uses default attributes.

## Run the experiment
```shell
python -m pip install onnx==1.18.0 numpy==2.2.6 protobuf==5.29.5
```

```python
from onnx_lab import probe

probe("test_asin", 30)
```

## What changed in the output

```text
x[flat 30]: 0.2645556 -> 1.264556
y: [3, 4, 5] -> [3, 4, 5]
changed = 1
first [1, 2, 0]: 0.2677431 -> nan
```

## Sources and further reading
- [2025-05-12 · ONNX 1.18.0 · test_asin](https://github.com/onnx/onnx/tree/v1.18.0/onnx/backend/test/data/node/test_asin)
- [2025-05-12 · ONNX 1.18.0](https://github.com/onnx/onnx/releases/tag/v1.18.0)
- [2026-07 tutorial archive](/blog/month/2026-07/)

## Reflections

Flat index 30 maps to `[1, 2, 0]`. Adding one takes the input to `1.264556`, outside the closed interval `[-1, 1]` where `asin` returns finite real values. The output changes from `0.2677431` to `NaN`. I would check `isfinite` before comparing numerical errors.

## A question to consider

Try -1 and -1.01. Which input should give a finite negative angle? How would a test distinguish a sign change from a domain error?
