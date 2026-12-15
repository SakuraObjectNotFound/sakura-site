---
title: "NonZero in ONNX — a one-element change"
description: "Check the seating plan before comparing the guests. In test_nonzero_example, flat index 2 of condition goes from True to False and the shape of result goes from [2, 3] to [2, 2]."
pubDate: 2026-05-21
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["AI Engineering", "ONNX", "Model Testing"]
featured: false
draft: false
summaryZh: "先别急着逐项找不同，连形状都变了。ONNX NonZero 的 test_nonzero_example 里，condition 展平后下标 2 处的值从 True 改为 False，输出 result 的形状从 [2, 3] 变成 [2, 2]。"
---

A value crossing zero can change the number of returned coordinates.

At flat index 2 in `condition`, change `True` to `False`. The shape of `result` changes from `[2, 3]` to `[2, 2]`.

## Inputs and operator settings
| Input | Type | Shape | First values |
|---|---|---|---|
| `condition` | `bool` | `[2, 2]` | `True, False, True, True` |

This node uses default attributes.

## Run the experiment
```shell
python -m pip install onnx==1.18.0 numpy==2.2.6 protobuf==5.29.5
```

```python
from onnx_lab import probe

probe("test_nonzero_example", 2)
```

## What changed in the output

```text
condition[flat 2]: True -> False
result: [2, 3] -> [2, 2]
```

## Sources and further reading
- [2025-05-12 · ONNX 1.18.0 · test_nonzero_example](https://github.com/onnx/onnx/tree/v1.18.0/onnx/backend/test/data/node/test_nonzero_example)
- [2025-05-12 · ONNX 1.18.0](https://github.com/onnx/onnx/releases/tag/v1.18.0)
- [2026-05 tutorial archive](/blog/month/2026-05/)

## Reflections
The shape of `result` moves from `[2, 3]` to `[2, 2]`. The caller must establish how coordinates correspond before comparing elements.

## A question to consider
Move the same change to another valid position in `condition` if one is available, or try a second value. Which output coordinates do you expect to move, and how would you check?
