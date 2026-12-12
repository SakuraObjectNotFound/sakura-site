---
title: "Add in ONNX — a one-element change"
description: "Trace Add on fixture test_add at opset 14. Change one element, hold the other feeds fixed and count the output values that move beyond tolerance."
pubDate: 2026-07-24
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["AI Engineering", "ONNX", "Model Testing"]
featured: false
draft: false
summaryZh: "在 ONNX 14 号算子集中观察广播加法。固定 test_add 的形状与其他输入，改动一个元素，并逐项统计输出差异。"
---

An input dimension of length one can affect several output positions through broadcasting.

At flat index 30 in `x`, change `0.1549474` to `1.154947`. One value changes in `sum`.

## Inputs and operator settings
| Input | Type | Shape | First values |
|---|---|---|---|
| `x` | `float32` | `[3, 4, 5]` | `1.764052, 0.4001572, 0.978738, 2.240893` |
| `y` | `float32` | `[3, 4, 5]` | `-0.6724604, -0.3595532, -0.8131463, -1.726283` |

This node uses default attributes.

## Run the experiment
```shell
python -m pip install onnx==1.18.0 numpy==2.2.6 protobuf==5.29.5
```

```python
from onnx_lab import probe

probe("test_add", 30)
```

## What changed in the output

```text
x[flat 30]: 0.1549474 -> 1.154947
sum: [3, 4, 5] -> [3, 4, 5]
changed = 1
first [1, 2, 0]: -0.2482295 -> 0.7517705
```

## Sources and further reading
- [2025-05-12 · ONNX 1.18.0 · test_add](https://github.com/onnx/onnx/tree/v1.18.0/onnx/backend/test/data/node/test_add)
- [2025-05-12 · ONNX 1.18.0](https://github.com/onnx/onnx/releases/tag/v1.18.0)
- [2026-07 tutorial archive](/blog/month/2026-07/)

## Reflections
I would put the first checkpoint on `sum` at `[1, 2, 0]`. It moves from `-0.2482295` to `0.7517705`, with just one value outside the tolerance. Inspecting only the first element can miss that response.

## A question to consider
In `sum`, 59 of 60 positions stayed within tolerance. Compare one of those with a changed position. Which input indices could each depend on?
