---
title: "Finding index 60 after ONNX Flatten (default axis)"
description: "Arrange 120 values in a 5 × 24 matrix. Predict the new coordinates of one element and check them against an ONNX test case."
pubDate: 2026-08-08
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["AI Engineering", "ONNX", "Model Testing"]
featured: false
draft: false
summaryZh: "把 120 个值排成 5 行、24 列。先在纸上推算一个元素的新坐标，再用 ONNX 的测试数据验证。"
---

The model omits the axis attribute, which defaults to 1. The first dimension gives five rows and the other three give 4 × 3 × 2 = 24 columns.

Count rows and columns from zero. Divide the flat index by the width of a row. Here `60 = 2 × 24 + 12`. The quotient gives the row and the remainder gives the column, so the coordinates are `[2, 12]`.

At flat index 60 in `a`, change `0.1589696` to `1.15897`. One value changes in `b`.

## Inputs and operator settings
| Input | Type | Shape | First values |
|---|---|---|---|
| `a` | `float32` | `[5, 4, 3, 2]` | `0.5488135, 0.7151893, 0.6027634, 0.5448832` |

The node has no explicit attributes. The linked model records the node and the order of its feeds.

## Run the experiment
```shell
python -m pip install onnx==1.18.0 numpy==2.2.6 protobuf==5.29.5
```

```python
from onnx_lab import probe

probe("test_flatten_default_axis", 60)
```

## What changed in the output

```text
a[flat 60]: 0.1589696 -> 1.15897
b: [5, 24] -> [5, 24]
changed = 1
first [2, 12]: 0.1589696 -> 1.15897
```

## Sources and further reading
- [ONNX Flatten · opset 23](https://onnx.ai/onnx/operators/onnx__Flatten.html#flatten-23)
- [2025-05-12 · ONNX 1.18.0 · test_flatten_default_axis](https://github.com/onnx/onnx/tree/v1.18.0/onnx/backend/test/data/node/test_flatten_default_axis)
- [2025-05-12 · ONNX 1.18.0](https://github.com/onnx/onnx/releases/tag/v1.18.0)
- [Finding index 60 after ONNX Flatten (axis = -4)](/blog/ai-onnx-flatten-negative-axis4/)
- [2026-08 tutorial archive](/blog/month/2026-08/)

## Reflections

For an export test, I would run two graphs on the same input. One omits axis and the other sets it to 1. Check that both shapes are `[5, 24]`, then compare row 2, column 12. If a loader produces `[1, 120]`, check how it fills in absent attributes.

## A question to consider

What is the smallest positive size of the first dimension that would expose a mistaken default of zero?
