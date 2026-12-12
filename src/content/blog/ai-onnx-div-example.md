---
title: "Div in ONNX — a one-element change"
description: "Trace Div on fixture test_div_example at opset 14. Change one element, hold the other feeds fixed and count the output values that move beyond tolerance."
pubDate: 2026-02-02
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["AI Engineering", "ONNX", "Model Testing"]
featured: false
draft: false
summaryZh: "在 ONNX 14 号算子集中观察张量除法。固定 test_div_example 的形状与其他输入，改动一个元素，并逐项统计输出差异。"
---

Operand type and denominator values determine which numerical cases need a tolerance.

At flat index 1 in `x`, change `4` to `5`. One value changes in `z`.

## Inputs and operator settings
| Input | Type | Shape | First values |
|---|---|---|---|
| `x` | `float32` | `[2]` | `3, 4` |
| `y` | `float32` | `[2]` | `1, 2` |

This node uses default attributes.

## Run the experiment
```shell
python -m pip install onnx==1.18.0 numpy==2.2.6 protobuf==5.29.5
```

```python
from onnx_lab import probe

probe("test_div_example", 1)
```

## What changed in the output

```text
x[flat 1]: 4 -> 5
z: [2] -> [2]
changed = 1
first [1]: 2 -> 2.5
```

## Try a different input position

```python
probe("test_div_example", 0)
```

```text
x[flat 0]: 3 -> 4
z: [2] -> [2]
changed = 1
first [0]: 3 -> 4
```

## Sources and further reading
- [2025-05-12 · ONNX 1.18.0 · test_div_example](https://github.com/onnx/onnx/tree/v1.18.0/onnx/backend/test/data/node/test_div_example)
- [2025-05-12 · ONNX 1.18.0](https://github.com/onnx/onnx/releases/tag/v1.18.0)
- [2026-02 tutorial archive](/blog/month/2026-02/)

## Reflections

Both `Div` runs report one change. Editing flat index 1 moves the output at `[1]` from `2` to `2.5`. Editing 0 changes `[0]` from `3` to `4`. A count alone would miss a misplaced value.

## A question to consider

If the two results in `test_div_example` were swapped, what would a count-only test miss? How would you check both `[1]` and `[0]`?
