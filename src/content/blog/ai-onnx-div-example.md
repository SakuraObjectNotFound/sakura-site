---
title: "Div in ONNX — a one-element change"
description: "Just one output value breaks ranks beyond tolerance. Guess where. In test_div_example (opset 14), flat index 1 of x goes from 4 to 5."
pubDate: 2026-02-02
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["AI Engineering", "ONNX", "Model Testing"]
featured: false
draft: false
summaryZh: "只有一个位置的变化超过了容差。猜猜在哪儿？ONNX Div（opset 14，test_div_example）中，x 展平后下标 1 处的值从 4 改为 5。"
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
