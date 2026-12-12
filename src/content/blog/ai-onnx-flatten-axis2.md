---
title: "Finding index 60 after ONNX Flatten (axis = 2)"
description: "Arrange 120 values in a 6 × 20 matrix. Predict the new coordinates of one element and check them against an ONNX test case."
pubDate: 2026-12-06
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["AI Engineering", "ONNX", "Model Testing"]
featured: false
draft: false
summaryZh: "把 120 个值排成 6 行、20 列。先在纸上推算一个元素的新坐标，再用 ONNX 的测试数据验证。"
---

The first two dimensions give 2 × 3 = 6 rows and the last two give 4 × 5 = 20 columns. Each 4 × 5 matrix now occupies one row.

Count rows and columns from zero. Divide the flat index by the width of a row. Here `60 = 3 × 20 + 0`. The quotient gives the row and the remainder gives the column, so the coordinates are `[3, 0]`.

At flat index 60 in `a`, change `0.1589696` to `1.15897`. One value changes in `b`.

## Inputs and operator settings
| Input | Type | Shape | First values |
|---|---|---|---|
| `a` | `float32` | `[2, 3, 4, 5]` | `0.5488135, 0.7151893, 0.6027634, 0.5448832` |

Explicit node attributes are `{"axis": 2}`.

## Run the experiment
```shell
python -m pip install onnx==1.18.0 numpy==2.2.6 protobuf==5.29.5
```

```python
from onnx_lab import probe

probe("test_flatten_axis2", 60)
```

## What changed in the output

```text
a[flat 60]: 0.1589696 -> 1.15897
b: [6, 20] -> [6, 20]
changed = 1
first [3, 0]: 0.1589696 -> 1.15897
```

## Sources and further reading
- [ONNX Flatten · opset 23](https://onnx.ai/onnx/operators/onnx__Flatten.html#flatten-23)
- [2025-05-12 · ONNX 1.18.0 · test_flatten_axis2](https://github.com/onnx/onnx/tree/v1.18.0/onnx/backend/test/data/node/test_flatten_axis2)
- [2025-05-12 · ONNX 1.18.0](https://github.com/onnx/onnx/releases/tag/v1.18.0)
- [Finding index 60 after ONNX Flatten (axis = 1)](/blog/ai-onnx-flatten-axis1/)
- [2026-12 tutorial archive](/blog/month/2026-12/)

## Reflections

This layout is handy for a mean per channel. The row is three times the sample index plus the channel index. Row 3 therefore belongs to sample 1, channel 0. With twenty pixels in that row, adding one at index 60 raises its mean by about 0.05. The other five means should stay put.

## A question to consider

If you took column means instead, which column would change? What denominator would you use for the increment?
