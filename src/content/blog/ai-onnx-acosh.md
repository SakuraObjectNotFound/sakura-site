---
title: "Acosh in ONNX — a one-element change (Acosh)"
description: "Trace Acosh on fixture test_acosh at opset 22. Change one element, hold the other feeds fixed and count the output values that move beyond tolerance."
pubDate: 2026-12-05
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["AI Engineering", "ONNX", "Model Testing"]
featured: false
draft: false
summaryZh: "在 ONNX 22 号算子集中观察反双曲余弦。固定 test_acosh 的形状与其他输入，改动一个元素，并逐项统计输出差异。"
---

Real outputs require inputs at least one.

At flat index 30 in `x`, change `3.381001` to `4.381001`. One value changes in `y`.

## Inputs and operator settings
| Input | Type | Shape | First values |
|---|---|---|---|
| `x` | `float32` | `[3, 4, 5]` | `5.939322, 7.436704, 6.42487, 5.903949` |

This node uses default attributes.

## Run the experiment
```shell
python -m pip install onnx==1.18.0 numpy==2.2.6 protobuf==5.29.5
```

```python
from onnx_lab import probe

probe("test_acosh", 30)
```

## What changed in the output

```text
x[flat 30]: 3.381001 -> 4.381001
y: [3, 4, 5] -> [3, 4, 5]
changed = 1
first [1, 2, 0]: 1.888694 -> 2.157137
```

## Sources and further reading
- [2025-05-12 · ONNX 1.18.0 · test_acosh](https://github.com/onnx/onnx/tree/v1.18.0/onnx/backend/test/data/node/test_acosh)
- [2025-05-12 · ONNX 1.18.0](https://github.com/onnx/onnx/releases/tag/v1.18.0)
- [Acosh in ONNX — a one-element change](/blog/ai-onnx-acosh-example/)
- [2026-12 tutorial archive](/blog/month/2026-12/)

## Reflections
I would put the first checkpoint on `y` at `[1, 2, 0]`. It moves from `1.888694` to `2.157137`, with just one value outside the tolerance. Inspecting only the first element can miss that response.

## A question to consider
In `y`, 59 of 60 positions stayed within tolerance. Compare one of those with a changed position. Which input indices could each depend on?
