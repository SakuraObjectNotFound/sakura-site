---
title: "Erf in ONNX — a one-element change"
description: "Trace Erf on fixture test_erf at opset 13. Change one element, hold the other feeds fixed and count the output values that move beyond tolerance."
pubDate: 2026-06-25
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["AI Engineering", "ONNX", "Model Testing"]
featured: false
draft: false
summaryZh: "在 ONNX 13 号算子集中观察误差函数。固定 test_erf 的形状与其他输入，改动一个元素，并逐项统计输出差异。"
---

Large absolute inputs approach saturation, making an absolute tolerance important.

At flat index 1536 in `x`, change `-1.61936` to `-0.61936`. One value changes in `y`.

## Inputs and operator settings
| Input | Type | Shape | First values |
|---|---|---|---|
| `x` | `float32` | `[1, 3, 32, 32]` | `1.764052, 0.4001572, 0.978738, 2.240893` |

This node uses default attributes.

## Run the experiment
```shell
python -m pip install onnx==1.18.0 numpy==2.2.6 protobuf==5.29.5
```

```python
from onnx_lab import probe

probe("test_erf", 1536)
```

## What changed in the output

```text
x[flat 1536]: -1.61936 -> -0.61936
y: [1, 3, 32, 32] -> [1, 3, 32, 32]
changed = 1
first [0, 1, 16, 0]: -0.9779857 -> -0.6189196
```

## Sources and further reading
- [2025-05-12 · ONNX 1.18.0 · test_erf](https://github.com/onnx/onnx/tree/v1.18.0/onnx/backend/test/data/node/test_erf)
- [2025-05-12 · ONNX 1.18.0](https://github.com/onnx/onnx/releases/tag/v1.18.0)
- [2026-06 tutorial archive](/blog/month/2026-06/)

## Reflections
I would put the first checkpoint on `y` at `[0, 1, 16, 0]`. It moves from `-0.9779857` to `-0.6189196`, with just one value outside the tolerance. Inspecting only the first element can miss that response.

## A question to consider
In `y`, 3071 of 3072 positions stayed within tolerance. Compare one of those with a changed position. Which input indices could each depend on?
