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
In Python 3.13, install the versions below and save the [experiment helper](/labs/onnx_lab.py) as `onnx_lab.py`. Run the Python example in that directory. The ONNX wheel includes the model and reference tensors.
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
Floating-point comparisons use relative tolerance 1e-5 and absolute tolerance 1e-6. Integers and booleans are compared exactly. A shape change is reported separately.

## Sources and further reading
- [ONNX Flatten · opset 23](https://onnx.ai/onnx/operators/onnx__Flatten.html#flatten-23)
- [2025-05-12 · ONNX 1.18.0 · test_flatten_default_axis](https://github.com/onnx/onnx/tree/v1.18.0/onnx/backend/test/data/node/test_flatten_default_axis)
- [2025-05-12 · ONNX 1.18.0](https://github.com/onnx/onnx/releases/tag/v1.18.0)
- [Finding index 60 after ONNX Flatten (axis = -4)](/blog/ai-onnx-flatten-negative-axis4/)
- [2026-08 tutorial archive](/blog/month/2026-08/)

## Reflections

I would also check the preceding element. Indices 59 and 60 map to `[2, 11]` and `[2, 12]`. Both positions sit in the same row, one column apart. Testing both coordinates gives a regression test for the order of the values.

## A question to consider

Where would a change at index 119 appear? Multiply your row number by the width and add the column number. Do you get 119 back?
