---
title: "Sub in ONNX — a one-element change"
description: "Trace Sub on fixture test_sub_example at opset 14. Change one element, hold the other feeds fixed and count the output values that move beyond tolerance."
pubDate: 2026-02-14
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["AI Engineering", "ONNX", "Model Testing"]
featured: false
draft: false
summaryZh: "在 ONNX 14 号算子集中观察广播减法。固定 test_sub_example 的形状与其他输入，改动一个元素，并逐项统计输出差异。"
---

The order of the operands controls the sign of a residual.

At flat index 1 in `x`, change `2` to `3`. One value changes in `z`.

## Inputs and operator settings
| Input | Type | Shape | First values |
|---|---|---|---|
| `x` | `float32` | `[3]` | `1, 2, 3` |
| `y` | `float32` | `[3]` | `3, 2, 1` |

This node uses default attributes.

## Run the experiment
```shell
python -m pip install onnx==1.18.0 numpy==2.2.6 protobuf==5.29.5
```

```python
from onnx_lab import probe

probe("test_sub_example", 1)
```

## What changed in the output

```text
x[flat 1]: 2 -> 3
z: [3] -> [3]
changed = 1
first [1]: 0 -> 1
```

## Sources and further reading
- [2025-05-12 · ONNX 1.18.0 · test_sub_example](https://github.com/onnx/onnx/tree/v1.18.0/onnx/backend/test/data/node/test_sub_example)
- [2025-05-12 · ONNX 1.18.0](https://github.com/onnx/onnx/releases/tag/v1.18.0)
- [2026-02 tutorial archive](/blog/month/2026-02/)

## Reflections
I would put the first checkpoint on `z` at `[1]`. It moves from `0` to `1`, with just one value outside the tolerance. Inspecting only the first element can miss that response.

## A question to consider
In `z`, 2 of 3 positions stayed within tolerance. Compare one of those with a changed position. Which input indices could each depend on?
