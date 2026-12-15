---
title: "HannWindow in ONNX — symmetric"
description: "Check the seating plan before comparing the guests. In test_hannwindow_symmetric, flat index 0 of x goes from 10 to 11 and the shape of y goes from [10] to [11]."
pubDate: 2026-05-06
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["AI Engineering", "ONNX", "Model Testing"]
featured: false
draft: false
summaryZh: "先别急着逐项找不同，连形状都变了。ONNX HannWindow 的 test_hannwindow_symmetric 里，x 展平后下标 0 处的值从 10 改为 11，输出 y 的形状从 [10] 变成 [11]。"
---

The chosen window length determines how a frame is tapered before a transform.

At flat index 0 in `x`, change `10` to `11`. The shape of `y` changes from `[10]` to `[11]`.

## Inputs and operator settings
| Input | Type | Shape | First values |
|---|---|---|---|
| `x` | `int32` | `[]` | `10` |

Explicit node attributes are `{"periodic": 0}`.

## Run the experiment
```shell
python -m pip install onnx==1.18.0 numpy==2.2.6 protobuf==5.29.5
```

```python
from onnx_lab import probe

probe("test_hannwindow_symmetric", 0)
```

## What changed in the output

```text
x[flat 0]: 10 -> 11
y: [10] -> [11]
```

## Sources and further reading
- [2025-05-12 · ONNX 1.18.0 · test_hannwindow_symmetric](https://github.com/onnx/onnx/tree/v1.18.0/onnx/backend/test/data/node/test_hannwindow_symmetric)
- [2025-05-12 · ONNX 1.18.0](https://github.com/onnx/onnx/releases/tag/v1.18.0)
- [HannWindow in ONNX — a one-element change](/blog/ai-onnx-hannwindow/)
- [2026-05 tutorial archive](/blog/month/2026-05/)

## Reflections

The shape of `y` moves from `[10]` to `[11]`. The caller must establish how coordinates correspond before comparing elements.

Compare this run with [`test_hannwindow`](/blog/ai-onnx-hannwindow/). Start with `periodic` (`0` here, omitted there). Check shapes separately from values to see where the setting makes a difference.

## A question to consider

In `test_hannwindow_symmetric`, replace the single input value while preserving its type and shape. Which output would you examine first?
