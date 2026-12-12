---
title: "Finding index 60 after ONNX Flatten (axis = -4)"
description: "Arrange 120 values in a 1 × 120 matrix. Predict the new coordinates of one element and check them against an ONNX test case."
pubDate: 2026-08-07
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["AI Engineering", "ONNX", "Model Testing"]
featured: false
draft: false
summaryZh: "把 120 个值排成 1 行、120 列。先在纸上推算一个元素的新坐标，再用 ONNX 的测试数据验证。"
---

The input has four dimensions. Adding the rank to the negative axis gives −4 + 4 = 0. All four dimensions contribute to the width, leaving one row of 2 × 3 × 4 × 5 = 120 values.

Count rows and columns from zero. Divide the flat index by the width of a row. Here `60 = 0 × 120 + 60`. The quotient gives the row and the remainder gives the column, so the coordinates are `[0, 60]`.

At flat index 60 in `a`, change `0.1589696` to `1.15897`. One value changes in `b`.

## Inputs and operator settings
| Input | Type | Shape | First values |
|---|---|---|---|
| `a` | `float32` | `[2, 3, 4, 5]` | `0.5488135, 0.7151893, 0.6027634, 0.5448832` |

Explicit node attributes are `{"axis": -4}`.

## Run the experiment
In Python 3.13, install the versions below and save the [experiment helper](/labs/onnx_lab.py) as `onnx_lab.py`. Run the Python example in that directory. The ONNX wheel includes the model and reference tensors.
```shell
python -m pip install onnx==1.18.0 numpy==2.2.6 protobuf==5.29.5
```

```python
from onnx_lab import probe

probe("test_flatten_negative_axis4", 60)
```

## What changed in the output

```text
a[flat 60]: 0.1589696 -> 1.15897
b: [1, 120] -> [1, 120]
changed = 1
first [0, 60]: 0.1589696 -> 1.15897
```
Floating-point comparisons use relative tolerance 1e-5 and absolute tolerance 1e-6. Integers and booleans are compared exactly. A shape change is reported separately.

## Sources and further reading
- [ONNX Flatten · opset 23](https://onnx.ai/onnx/operators/onnx__Flatten.html#flatten-23)
- [2025-05-12 · ONNX 1.18.0 · test_flatten_negative_axis4](https://github.com/onnx/onnx/tree/v1.18.0/onnx/backend/test/data/node/test_flatten_negative_axis4)
- [2025-05-12 · ONNX 1.18.0](https://github.com/onnx/onnx/releases/tag/v1.18.0)
- [Finding index 60 after ONNX Flatten (axis = 3)](/blog/ai-onnx-flatten-axis3/)
- [2026-08 tutorial archive](/blog/month/2026-08/)

## Reflections

I would also check the preceding element. Indices 59 and 60 map to `[0, 59]` and `[0, 60]`. Both positions sit in the same row, one column apart. Testing both coordinates gives a regression test for the order of the values.

## A question to consider

Where would a change at index 119 appear? Multiply your row number by the width and add the column number. Do you get 119 back?
