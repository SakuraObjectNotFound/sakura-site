---
title: "IsInf in ONNX — a one-element change"
description: "Trace IsInf on fixture test_isinf at opset 20. Change one element, hold the other feeds fixed and count the output values that move beyond tolerance."
pubDate: 2026-04-07
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["AI Engineering", "ONNX", "Model Testing"]
featured: false
draft: false
summaryZh: "在 ONNX 20 号算子集中观察无穷值识别。固定 test_isinf 的形状与其他输入，改动一个元素，并逐项统计输出差异。"
---

The mask changes only when a value crosses into or out of an infinity category.

At flat index 3 in `x`, change `2.8` to `3.8`. All values in `y` stay within tolerance.

## Inputs and operator settings
| Input | Type | Shape | First values |
|---|---|---|---|
| `x` | `float32` | `[6]` | `-1.2, nan, inf, 2.8` |

This node uses default attributes.

## Run the experiment
```shell
python -m pip install onnx==1.18.0 numpy==2.2.6 protobuf==5.29.5
```

```python
from onnx_lab import probe

probe("test_isinf", 3)
```

## What changed in the output

```text
x[flat 3]: 2.8 -> 3.8
y: [6] -> [6]
changed = 0
```

## Try a different input position

```python
probe("test_isinf", 0)
```

```text
x[flat 0]: -1.2 -> -0.2
y: [6] -> [6]
changed = 0
```

## Sources and further reading
- [2025-05-12 · ONNX 1.18.0 · test_isinf](https://github.com/onnx/onnx/tree/v1.18.0/onnx/backend/test/data/node/test_isinf)
- [2025-05-12 · ONNX 1.18.0](https://github.com/onnx/onnx/releases/tag/v1.18.0)
- [IsInf in ONNX — positive](/blog/ai-onnx-isinf-positive/)
- [2026-04 tutorial archive](/blog/month/2026-04/)

## Reflections

In `IsInf`, neither the first edit (`2.8` to `3.8`) nor the second (`-1.2` to `-0.2`) changed `y` beyond tolerance. That covers just two changes, at indices 3 and 0. I would keep those input pairs alongside a positive control that does affect the output.

## A question to consider

Look at the inputs for `test_isinf`. Which value would you change first to make at least one difference visible in `y`, and why?
