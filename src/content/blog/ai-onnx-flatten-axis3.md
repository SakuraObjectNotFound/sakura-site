---
title: "What a row sum measures after ONNX Flatten with axis 3"
description: "Use the integers 0 through 119 to see which pixels a row reduction combines. Compare scanline sums with per-channel totals on the same input."
pubDate: 2026-07-25
firstPublished: 2026-12-12
updatedDate: "2026-12-17"
tags: ["AI Engineering", "ONNX", "Model Testing"]
featured: false
draft: false
summaryZh: "把一张特征图的每条扫描线变成一行，检查下游按行求和的含义。用 0 到 119 的整数把分组错误变成可手算的差值。"
---

A row sum returns 24 numbers when you expected one per channel. Check the matrix width just before the reduction. Five columns match the width of a scanline.

At `axis=3` there are `2 × 3 × 4` scanlines. Offset 60 starts row 12. Use consecutive integers to see how much that row contributes.

## Inputs and operator settings
| Input | Type | Shape | First values |
|---|---|---|---|
| `a` | `float32` | `[2, 3, 4, 5]` | `0.5488135, 0.7151893, 0.6027634, 0.5448832` |

Explicit node attributes are `{"axis": 3}`.

## Run the experiment
```shell
python -m pip install onnx==1.18.0 numpy==2.2.6 protobuf==5.29.5
```

```python
from onnx_lab import probe

probe("test_flatten_axis3", 60)
```

## What changed in the output

```text
a[flat 60]: 0.1589696 -> 1.15897
b: [24, 5] -> [24, 5]
changed = 1
first [12, 0]: 0.1589696 -> 1.15897
```

## Try a different input position

```python
probe("test_flatten_axis3", 0)
```

```text
a[flat 0]: 0.5488135 -> 1.548814
b: [24, 5] -> [24, 5]
changed = 1
first [0, 0]: 0.5488135 -> 1.548814
```

## Reassemble a channel from four scanlines

Rows 12 through 15 cover the first channel of image two. To get six totals directly, reduce height and width on the original tensor. Both paths preserve the grand total while producing different numbers of individual results.

```python
import numpy as np

x = np.arange(120).reshape(2, 3, 4, 5)
lines = x.reshape(24, 5).sum(axis=1)
channels = x.sum(axis=(2, 3))
assert lines[12] == sum(range(60, 65)) == 310
assert lines[12:16].sum() == channels[1, 0] == 1390
```

## Sources and further reading
- [ONNX Flatten · opset 23](https://onnx.ai/onnx/operators/onnx__Flatten.html#flatten-23)
- [2025-05-12 · ONNX 1.18.0 · test_flatten_axis3](https://github.com/onnx/onnx/tree/v1.18.0/onnx/backend/test/data/node/test_flatten_axis3)
- [2025-05-12 · ONNX 1.18.0](https://github.com/onnx/onnx/releases/tag/v1.18.0)
- [2026-07 tutorial archive](/blog/month/2026-07/)
- [How to test the default axis in ONNX Flatten](/blog/ai-onnx-flatten-default-axis/)

## Reflections

A correct grand total can hide a grouping error. I like to spell out the exact inputs behind one subtotal.

## A question to consider

How could you change a scanline maximum while leaving its channel maximum untouched?
