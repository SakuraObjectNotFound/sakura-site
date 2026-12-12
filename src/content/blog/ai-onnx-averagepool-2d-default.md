---
title: "AveragePool in ONNX — 2d default"
description: "Trace AveragePool on fixture test_averagepool_2d_default at opset 22. Change one element, hold the other feeds fixed and count the output values that move beyond tolerance."
pubDate: 2026-05-04
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["AI Engineering", "ONNX", "Model Testing"]
featured: false
draft: false
summaryZh: "在 ONNX 22 号算子集中观察局部平均池化。固定 test_averagepool_2d_default 的形状与其他输入，改动一个元素，并逐项统计输出差异。"
---

Only windows covering the changed position can receive its contribution.

At flat index 1536 in `x`, change `-1.61936` to `-0.61936`. 2 values change in `y`.

## Inputs and operator settings
| Input | Type | Shape | First values |
|---|---|---|---|
| `x` | `float32` | `[1, 3, 32, 32]` | `1.764052, 0.4001572, 0.978738, 2.240893` |

Explicit node attributes are `{"kernel_shape": [2, 2]}`.

## Run the experiment
```shell
python -m pip install onnx==1.18.0 numpy==2.2.6 protobuf==5.29.5
```

```python
from onnx_lab import probe

probe("test_averagepool_2d_default", 1536)
```

## What changed in the output

```text
x[flat 1536]: -1.61936 -> -0.61936
y: [1, 3, 31, 31] -> [1, 3, 31, 31]
changed = 2
first [0, 1, 15, 0]: -0.619472 -> -0.369472
```

## Sources and further reading
- [2025-05-12 · ONNX 1.18.0 · test_averagepool_2d_default](https://github.com/onnx/onnx/tree/v1.18.0/onnx/backend/test/data/node/test_averagepool_2d_default)
- [2025-05-12 · ONNX 1.18.0](https://github.com/onnx/onnx/releases/tag/v1.18.0)
- [AveragePool in ONNX — 2d ceil](/blog/ai-onnx-averagepool-2d-ceil/)
- [2026-05 tutorial archive](/blog/month/2026-05/)

## Reflections
I would put the first checkpoint on `y` at `[0, 1, 15, 0]`. It moves from `-0.619472` to `-0.369472`, with 2 positions beyond tolerance in this output. Inspecting only the first element can miss that response.

## A question to consider
In `y`, 2881 of 2883 positions stayed within tolerance. Compare one of those with a changed position. Which input indices could each depend on?
