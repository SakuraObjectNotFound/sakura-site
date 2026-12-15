---
title: "Div in ONNX — a one-element change, input shape [3, 4, 5]"
description: "One pen, one circle. That covers every changed value in this output. Hold the other inputs fixed in test_div (opset 14) while flat index 30 of x goes from 0.1549474 to 1.154947."
pubDate: 2026-07-26
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["AI Engineering", "ONNX", "Model Testing"]
featured: false
draft: false
summaryZh: "对照表上只需要一支笔、一个圈，输出就这一处变了。在 ONNX Div 的 test_div 样例里，x 展平后下标 30 处的值从 0.1549474 改为 1.154947，其余输入不动。"
---

Operand type and denominator values determine which numerical cases need a tolerance.

At flat index 30 in `x`, change `0.1549474` to `1.154947`. One value changes in `z`.

## Inputs and operator settings
| Input | Type | Shape | First values |
|---|---|---|---|
| `x` | `float32` | `[3, 4, 5]` | `1.764052, 0.4001572, 0.978738, 2.240893` |
| `y` | `float32` | `[3, 4, 5]` | `1.29614, 1.118728, 1.317983, 1.414263` |

This node uses default attributes.

## Run the experiment
```shell
python -m pip install onnx==1.18.0 numpy==2.2.6 protobuf==5.29.5
```

```python
from onnx_lab import probe

probe("test_div", 30)
```

## What changed in the output

```text
x[flat 30]: 0.1549474 -> 1.154947
z: [3, 4, 5] -> [3, 4, 5]
changed = 1
first [1, 2, 0]: 0.1266861 -> 0.944293
```

## Try a different input position

```python
probe("test_div", 0)
```

```text
x[flat 0]: 1.764052 -> 2.764052
z: [3, 4, 5] -> [3, 4, 5]
changed = 1
first [0, 0, 0]: 1.361004 -> 2.132526
```

## Sources and further reading
- [2025-05-12 · ONNX 1.18.0 · test_div](https://github.com/onnx/onnx/tree/v1.18.0/onnx/backend/test/data/node/test_div)
- [2025-05-12 · ONNX 1.18.0](https://github.com/onnx/onnx/releases/tag/v1.18.0)
- [Div in ONNX — a one-element change](/blog/ai-onnx-div-example/)
- [2026-07 tutorial archive](/blog/month/2026-07/)

## Reflections

Both `Div` runs report one change. Editing flat index 30 moves the output at `[1, 2, 0]` from `0.1266861` to `0.944293`. Editing 0 changes `[0, 0, 0]` from `1.361004` to `2.132526`. A count alone would miss a misplaced value.

## A question to consider

If the two results in `test_div` were swapped, what would a count-only test miss? How would you check both `[1, 2, 0]` and `[0, 0, 0]`?
