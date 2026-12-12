---
title: "LpPool in ONNX — 2d same lower"
description: "Trace LpPool on fixture test_lppool_2d_same_lower at opset 22. Change one element, hold the other feeds fixed and count the output values that move beyond tolerance."
pubDate: 2026-05-13
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["AI Engineering", "ONNX", "Model Testing"]
featured: false
draft: false
summaryZh: "在 ONNX 22 号算子集中观察局部范数池化。固定 test_lppool_2d_same_lower 的形状与其他输入，改动一个元素，并逐项统计输出差异。"
---

The pooling region determines which windows include the changed value.

At flat index 1536 in `x`, change `-1.61936` to `-0.61936`. 4 values change in `y`.

## Inputs and operator settings
| Input | Type | Shape | First values |
|---|---|---|---|
| `x` | `float32` | `[1, 3, 32, 32]` | `1.764052, 0.4001572, 0.978738, 2.240893` |

Explicit node attributes are `{"auto_pad": "SAME_LOWER", "kernel_shape": [2, 2], "p": 4}`.

## Run the experiment
```shell
python -m pip install onnx==1.18.0 numpy==2.2.6 protobuf==5.29.5
```

```python
from onnx_lab import probe

probe("test_lppool_2d_same_lower", 1536)
```

## What changed in the output

```text
x[flat 1536]: -1.61936 -> -0.61936
y: [1, 3, 32, 32] -> [1, 3, 32, 32]
changed = 4
first [0, 1, 16, 0]: 1.65601 -> 0.9431115
```

## Sources and further reading
- [2025-05-12 · ONNX 1.18.0 · test_lppool_2d_same_lower](https://github.com/onnx/onnx/tree/v1.18.0/onnx/backend/test/data/node/test_lppool_2d_same_lower)
- [2025-05-12 · ONNX 1.18.0](https://github.com/onnx/onnx/releases/tag/v1.18.0)
- [LpPool in ONNX — 2d default](/blog/ai-onnx-lppool-2d-default/)
- [2026-05 tutorial archive](/blog/month/2026-05/)

## Reflections
I would put the first checkpoint on `y` at `[0, 1, 16, 0]`. It moves from `1.65601` to `0.9431115`, with 4 positions beyond tolerance in this output. Inspecting only the first element can miss that response.

## A question to consider
In `y`, 3068 of 3072 positions stayed within tolerance. Compare one of those with a changed position. Which input indices could each depend on?
