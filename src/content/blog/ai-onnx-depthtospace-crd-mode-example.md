---
title: "DepthToSpace in ONNX — crd mode"
description: "Trace DepthToSpace on fixture test_depthtospace_crd_mode_example at opset 13. Change one element, hold the other feeds fixed and count the output values that move beyond tolerance."
pubDate: 2026-11-08
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["AI Engineering", "ONNX", "Model Testing"]
featured: false
draft: false
summaryZh: "在 ONNX 13 号算子集中观察通道转为空间位置。固定 test_depthtospace_crd_mode_example 的形状与其他输入，改动一个元素，并逐项统计输出差异。"
---

Look for the changed value at a new spatial coordinate.

At flat index 24 in `x`, change `36` to `37`. One value changes in `y`.

## Inputs and operator settings
| Input | Type | Shape | First values |
|---|---|---|---|
| `x` | `float32` | `[1, 8, 2, 3]` | `0, 1, 2, 3` |

Explicit node attributes are `{"blocksize": 2, "mode": "CRD"}`.

## Run the experiment
```shell
python -m pip install onnx==1.18.0 numpy==2.2.6 protobuf==5.29.5
```

```python
from onnx_lab import probe

probe("test_depthtospace_crd_mode_example", 24)
```

## What changed in the output

```text
x[flat 24]: 36 -> 37
y: [1, 2, 4, 6] -> [1, 2, 4, 6]
changed = 1
first [0, 1, 0, 0]: 36 -> 37
```

## Sources and further reading
- [2025-05-12 · ONNX 1.18.0 · test_depthtospace_crd_mode_example](https://github.com/onnx/onnx/tree/v1.18.0/onnx/backend/test/data/node/test_depthtospace_crd_mode_example)
- [2025-05-12 · ONNX 1.18.0](https://github.com/onnx/onnx/releases/tag/v1.18.0)
- [DepthToSpace in ONNX — a one-element change](/blog/ai-onnx-depthtospace-example/)
- [2026-11 tutorial archive](/blog/month/2026-11/)

## Reflections
I would put the first checkpoint on `y` at `[0, 1, 0, 0]`. It moves from `36` to `37`, with just one value outside the tolerance. Inspecting only the first element can miss that response.

## A question to consider
In `y`, 47 of 48 positions stayed within tolerance. Compare one of those with a changed position. Which input indices could each depend on?
