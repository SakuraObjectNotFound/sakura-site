---
title: "Det in ONNX — nd"
description: "Trace Det on fixture test_det_nd at opset 22. Change one element, hold the other feeds fixed and count the output values that move beyond tolerance."
pubDate: 2026-11-23
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["AI Engineering", "ONNX", "Model Testing"]
featured: false
draft: false
summaryZh: "在 ONNX 22 号算子集中观察矩阵行列式。固定 test_det_nd 的形状与其他输入，改动一个元素，并逐项统计输出差异。"
---

A one-entry change depends on the rest of the matrix through its cofactor.

At flat index 6 in `x`, change `2` to `3`. One value changes in `y`.

## Inputs and operator settings
| Input | Type | Shape | First values |
|---|---|---|---|
| `x` | `float32` | `[3, 2, 2]` | `1, 2, 3, 4` |

This node uses default attributes.

## Run the experiment
```shell
python -m pip install onnx==1.18.0 numpy==2.2.6 protobuf==5.29.5
```

```python
from onnx_lab import probe

probe("test_det_nd", 6)
```

## What changed in the output

```text
x[flat 6]: 2 -> 3
y: [3] -> [3]
changed = 1
first [1]: -3 -> -5
```

## Sources and further reading
- [2025-05-12 · ONNX 1.18.0 · test_det_nd](https://github.com/onnx/onnx/tree/v1.18.0/onnx/backend/test/data/node/test_det_nd)
- [2025-05-12 · ONNX 1.18.0](https://github.com/onnx/onnx/releases/tag/v1.18.0)
- [Det in ONNX — 2d](/blog/ai-onnx-det-2d/)
- [2026-11 tutorial archive](/blog/month/2026-11/)

## Reflections
I would put the first checkpoint on `y` at `[1]`. It moves from `-3` to `-5`, with just one value outside the tolerance. Inspecting only the first element can miss that response.

## A question to consider
In `y`, 2 of 3 positions stayed within tolerance. Compare one of those with a changed position. Which input indices could each depend on?
