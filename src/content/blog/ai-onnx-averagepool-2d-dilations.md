---
title: "AveragePool in ONNX — 2d dilations"
description: "Trace AveragePool on fixture test_averagepool_2d_dilations at opset 22. Change one element, hold the other feeds fixed and count the output values that move beyond tolerance."
pubDate: 2026-12-07
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["AI Engineering", "ONNX", "Model Testing"]
featured: false
draft: false
summaryZh: "在 ONNX 22 号算子集中观察局部平均池化。固定 test_averagepool_2d_dilations 的形状与其他输入，改动一个元素，并逐项统计输出差异。"
---

Only windows covering the changed position can receive its contribution.

At flat index 8 in `x`, change `9` to `10`. One value changes in `y`.

## Inputs and operator settings
| Input | Type | Shape | First values |
|---|---|---|---|
| `x` | `float32` | `[1, 1, 4, 4]` | `1, 2, 3, 4` |

Explicit node attributes are `{"ceil_mode": 1, "dilations": [2, 2], "kernel_shape": [2, 2], "strides": [1, 1]}`.

## Run the experiment
```shell
python -m pip install onnx==1.18.0 numpy==2.2.6 protobuf==5.29.5
```

```python
from onnx_lab import probe

probe("test_averagepool_2d_dilations", 8)
```

## What changed in the output

```text
x[flat 8]: 9 -> 10
y: [1, 1, 2, 2] -> [1, 1, 2, 2]
changed = 1
first [0, 0, 0, 0]: 6 -> 6.25
```

## Sources and further reading
- [2025-05-12 · ONNX 1.18.0 · test_averagepool_2d_dilations](https://github.com/onnx/onnx/tree/v1.18.0/onnx/backend/test/data/node/test_averagepool_2d_dilations)
- [2025-05-12 · ONNX 1.18.0](https://github.com/onnx/onnx/releases/tag/v1.18.0)
- [AveragePool in ONNX — 2d pads](/blog/ai-onnx-averagepool-2d-pads/)
- [2026-12 tutorial archive](/blog/month/2026-12/)

## Reflections
I would put the first checkpoint on `y` at `[0, 0, 0, 0]`. It moves from `6` to `6.25`, with just one value outside the tolerance. Inspecting only the first element can miss that response.

## A question to consider
In `y`, 3 of 4 positions stayed within tolerance. Compare one of those with a changed position. Which input indices could each depend on?
