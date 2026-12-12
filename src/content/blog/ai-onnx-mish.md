---
title: "Mish in ONNX — a one-element change"
description: "Trace Mish on fixture test_mish at opset 22. Change one element, hold the other feeds fixed and count the output values that move beyond tolerance."
pubDate: 2026-12-11
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["AI Engineering", "ONNX", "Model Testing"]
featured: false
draft: false
summaryZh: "在 ONNX 22 号算子集中观察Mish 激活。固定 test_mish 的形状与其他输入，改动一个元素，并逐项统计输出差异。"
---

A change near zero passes through both the input factor and its nonlinear gate.

At flat index 5000 in `X`, change `0.0010001` to `1.001`. One value changes in `Y`.

## Inputs and operator settings
| Input | Type | Shape | First values |
|---|---|---|---|
| `X` | `float32` | `[10000]` | `-10, -9.998, -9.995999, -9.993999` |

This node uses default attributes.

## Run the experiment
```shell
python -m pip install onnx==1.18.0 numpy==2.2.6 protobuf==5.29.5
```

```python
from onnx_lab import probe

probe("test_mish", 5000)
```

## What changed in the output

```text
X[flat 5000]: 0.0010001 -> 1.001
Y: [10000] -> [10000]
changed = 1
first [5000]: 0.0006003801 -> 0.8661476
```

## Try a different input position

```python
probe("test_mish", 0)
```

```text
X[flat 0]: -10 -> -9
Y: [10000] -> [10000]
changed = 1
first [0]: -0.0004541771 -> -0.001110366
```

## Sources and further reading
- [2025-05-12 · ONNX 1.18.0 · test_mish](https://github.com/onnx/onnx/tree/v1.18.0/onnx/backend/test/data/node/test_mish)
- [2025-05-12 · ONNX 1.18.0](https://github.com/onnx/onnx/releases/tag/v1.18.0)
- [2026-12 tutorial archive](/blog/month/2026-12/)

## Reflections

Both `Mish` runs report one change. Editing flat index 5000 moves the output at `[5000]` from `0.0006003801` to `0.8661476`. Editing 0 changes `[0]` from `-0.0004541771` to `-0.001110366`. A count alone would miss a misplaced value.

## A question to consider

If the two results in `test_mish` were swapped, what would a count-only test miss? How would you check both `[5000]` and `[0]`?
