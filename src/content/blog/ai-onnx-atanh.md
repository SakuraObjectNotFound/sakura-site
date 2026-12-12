---
title: "Atanh in ONNX — a one-element change, input shape [3, 4, 5]"
description: "Trace Atanh on fixture test_atanh at opset 22. Change one element, hold the other feeds fixed and count the output values that move beyond tolerance."
pubDate: 2026-11-20
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["AI Engineering", "ONNX", "Model Testing"]
featured: false
draft: false
summaryZh: "在 ONNX 22 号算子集中观察反双曲正切。固定 test_atanh 的形状与其他输入，改动一个元素，并逐项统计输出差异。"
---

Values near either end of the open interval from minus one to one deserve separate checks.

At flat index 30 in `x`, change `0.2645556` to `1.264556`. One value changes in `y`.

## Inputs and operator settings
| Input | Type | Shape | First values |
|---|---|---|---|
| `x` | `float32` | `[3, 4, 5]` | `0.5488135, 0.7151893, 0.6027634, 0.5448832` |

This node uses default attributes.

## Run the experiment
```shell
python -m pip install onnx==1.18.0 numpy==2.2.6 protobuf==5.29.5
```

```python
from onnx_lab import probe

probe("test_atanh", 30)
```

## What changed in the output

```text
x[flat 30]: 0.2645556 -> 1.264556
y: [3, 4, 5] -> [3, 4, 5]
changed = 1
first [1, 2, 0]: 0.2710005 -> nan
```

## Sources and further reading
- [2025-05-12 · ONNX 1.18.0 · test_atanh](https://github.com/onnx/onnx/tree/v1.18.0/onnx/backend/test/data/node/test_atanh)
- [2025-05-12 · ONNX 1.18.0](https://github.com/onnx/onnx/releases/tag/v1.18.0)
- [Atanh in ONNX — a one-element change](/blog/ai-onnx-atanh-example/)
- [2026-11 tutorial archive](/blog/month/2026-11/)

## Reflections

Flat index 30 maps to `[1, 2, 0]`. Adding one takes the input to `1.264556`, outside the open interval `(-1, 1)` where `atanh` returns finite real values. The output changes from `0.2710005` to `NaN`. I would check `isfinite` before comparing numerical errors.

## A question to consider

Try 0.99, 1 and 1.01 in the same cell. Which gives a finite value, which gives infinity and which gives NaN?
