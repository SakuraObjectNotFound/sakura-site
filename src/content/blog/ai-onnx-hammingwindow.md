---
title: "HammingWindow in ONNX — a one-element change"
description: "Check the seating plan before comparing the guests. In test_hammingwindow, flat index 0 of x goes from 10 to 11 and the shape of y goes from [10] to [11]."
pubDate: 2026-10-18
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["AI Engineering", "ONNX", "Model Testing"]
featured: false
draft: false
summaryZh: "先别急着逐项找不同，连形状都变了。ONNX HammingWindow 的 test_hammingwindow 里，x 展平后下标 0 处的值从 10 改为 11，输出 y 的形状从 [10] 变成 [11]。"
---

Compare both the number and values of the taper coefficients.

At flat index 0 in `x`, change `10` to `11`. The shape of `y` changes from `[10]` to `[11]`.

## Inputs and operator settings
| Input | Type | Shape | First values |
|---|---|---|---|
| `x` | `int32` | `[]` | `10` |

This node uses default attributes.

## Run the experiment
```shell
python -m pip install onnx==1.18.0 numpy==2.2.6 protobuf==5.29.5
```

```python
from onnx_lab import probe

probe("test_hammingwindow", 0)
```

## What changed in the output

```text
x[flat 0]: 10 -> 11
y: [10] -> [11]
```

## Sources and further reading
- [2025-05-12 · ONNX 1.18.0 · test_hammingwindow](https://github.com/onnx/onnx/tree/v1.18.0/onnx/backend/test/data/node/test_hammingwindow)
- [2025-05-12 · ONNX 1.18.0](https://github.com/onnx/onnx/releases/tag/v1.18.0)
- [HammingWindow in ONNX — symmetric](/blog/ai-onnx-hammingwindow-symmetric/)
- [2026-10 tutorial archive](/blog/month/2026-10/)

## Reflections

The shape of `y` moves from `[10]` to `[11]`. The caller must establish how coordinates correspond before comparing elements.

Compare this run with [`test_hannwindow_symmetric`](/blog/ai-onnx-hannwindow-symmetric/). Start with `periodic` (omitted here, `0` there). Check shapes separately from values to see where the setting makes a difference.

## A question to consider

In `test_hammingwindow`, replace the single input value while preserving its type and shape. Which output would you examine first?
