---
title: "Cos in ONNX — a one-element change (Cos)"
description: "Trace Cos on fixture test_cos_example at opset 22. Change one element, hold the other feeds fixed and count the output values that move beyond tolerance."
pubDate: 2026-02-20
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["AI Engineering", "ONNX", "Model Testing"]
featured: false
draft: false
summaryZh: "在 ONNX 22 号算子集中观察余弦。固定 test_cos_example 的形状与其他输入，改动一个元素，并逐项统计输出差异。"
---

Inputs are angles in radians. The slope depends on the starting angle.

At flat index 1 in `x`, change `0` to `1`. One value changes in `y`.

## Inputs and operator settings
| Input | Type | Shape | First values |
|---|---|---|---|
| `x` | `float32` | `[3]` | `-1, 0, 1` |

This node uses default attributes.

## Run the experiment
```shell
python -m pip install onnx==1.18.0 numpy==2.2.6 protobuf==5.29.5
```

```python
from onnx_lab import probe

probe("test_cos_example", 1)
```

## What changed in the output

```text
x[flat 1]: 0 -> 1
y: [3] -> [3]
changed = 1
first [1]: 1 -> 0.5403023
```

## Sources and further reading
- [2025-05-12 · ONNX 1.18.0 · test_cos_example](https://github.com/onnx/onnx/tree/v1.18.0/onnx/backend/test/data/node/test_cos_example)
- [2025-05-12 · ONNX 1.18.0](https://github.com/onnx/onnx/releases/tag/v1.18.0)
- [Cos in ONNX — a one-element change](/blog/ai-onnx-cos/)
- [2026-02 tutorial archive](/blog/month/2026-02/)

## Reflections
I would put the first checkpoint on `y` at `[1]`. It moves from `1` to `0.5403023`, with just one value outside the tolerance. Inspecting only the first element can miss that response.

## A question to consider
In `y`, 2 of 3 positions stayed within tolerance. Compare one of those with a changed position. Which input indices could each depend on?
