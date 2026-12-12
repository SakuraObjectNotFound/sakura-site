---
title: "Finding index 60 after ONNX Flatten (axis = 0)"
description: "Arrange 120 values in a 1 × 120 matrix. Predict the new coordinates of one element and check them against an ONNX test case."
pubDate: 2026-12-06
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["AI Engineering", "ONNX", "Model Testing"]
featured: false
draft: false
summaryZh: "把 120 个值排成 1 行、120 列。先在纸上推算一个元素的新坐标，再用 ONNX 的测试数据验证。"
---

No dimensions precede axis 0, so the output has one row. All four dimensions contribute to the width, giving 2 × 3 × 4 × 5 = 120 columns.

Count rows and columns from zero. Divide the flat index by the width of a row. Here `60 = 0 × 120 + 60`. The quotient gives the row and the remainder gives the column, so the coordinates are `[0, 60]`.

At flat index 60 in `a`, change `0.1589696` to `1.15897`. One value changes in `b`.

## Inputs and operator settings
| Input | Type | Shape | First values |
|---|---|---|---|
| `a` | `float32` | `[2, 3, 4, 5]` | `0.5488135, 0.7151893, 0.6027634, 0.5448832` |

Explicit node attributes are `{"axis": 0}`.

## Run the experiment
```shell
python -m pip install onnx==1.18.0 numpy==2.2.6 protobuf==5.29.5
```

```python
from onnx_lab import probe

probe("test_flatten_axis0", 60)
```

## What changed in the output

```text
a[flat 60]: 0.1589696 -> 1.15897
b: [1, 120] -> [1, 120]
changed = 1
first [0, 60]: 0.1589696 -> 1.15897
```

## Sources and further reading
- [ONNX Flatten · opset 23](https://onnx.ai/onnx/operators/onnx__Flatten.html#flatten-23)
- [2025-05-12 · ONNX 1.18.0 · test_flatten_axis0](https://github.com/onnx/onnx/tree/v1.18.0/onnx/backend/test/data/node/test_flatten_axis0)
- [2025-05-12 · ONNX 1.18.0](https://github.com/onnx/onnx/releases/tag/v1.18.0)
- [Finding index 60 after ONNX Flatten (axis = 1)](/blog/ai-onnx-flatten-axis1/)
- [2026-12 tutorial archive](/blog/month/2026-12/)

## Reflections

Suppose the leading 2 counts two customers in a batch. A downstream model that assigns one score per row now has just one row to score. It has lost the customer boundary even though every value is in order. I would check the row count against the number of customers before calling it.

## A question to consider

Which axis preserves one row per customer? Locate the last column for the first customer and the first column for the second.
