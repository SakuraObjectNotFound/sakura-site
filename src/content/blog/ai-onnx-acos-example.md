---
title: "Acos in ONNX — a one-element change"
description: "Trace Acos on fixture test_acos_example at opset 22. Change one element, hold the other feeds fixed and count the output values that move beyond tolerance."
pubDate: 2026-08-14
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["AI Engineering", "ONNX", "Model Testing"]
featured: false
draft: false
summaryZh: "在 ONNX 22 号算子集中观察反余弦。固定 test_acos_example 的形状与其他输入，改动一个元素，并逐项统计输出差异。"
---

Check the input domain before interpreting an angle in radians.

At flat index 1 in `x`, change `0` to `1`. One value changes in `y`.

## Inputs and operator settings
| Input | Type | Shape | First values |
|---|---|---|---|
| `x` | `float32` | `[3]` | `-0.5, 0, 0.5` |

This node uses default attributes.

## Run the experiment
```shell
python -m pip install onnx==1.18.0 numpy==2.2.6 protobuf==5.29.5
```

```python
from onnx_lab import probe

probe("test_acos_example", 1)
```

## What changed in the output

```text
x[flat 1]: 0 -> 1
y: [3] -> [3]
changed = 1
first [1]: 1.570796 -> 0
```

## Sources and further reading
- [2025-05-12 · ONNX 1.18.0 · test_acos_example](https://github.com/onnx/onnx/tree/v1.18.0/onnx/backend/test/data/node/test_acos_example)
- [2025-05-12 · ONNX 1.18.0](https://github.com/onnx/onnx/releases/tag/v1.18.0)
- [2026-08 tutorial archive](/blog/month/2026-08/)

## Reflections
I would put the first checkpoint on `y` at `[1]`. It moves from `1.570796` to `0`, with just one value outside the tolerance. Inspecting only the first element can miss that response.

## A question to consider
In `y`, 2 of 3 positions stayed within tolerance. Compare one of those with a changed position. Which input indices could each depend on?
