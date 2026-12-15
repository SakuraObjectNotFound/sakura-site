---
title: "Acosh in ONNX — a one-element change, input shape [3, 4, 5]"
description: "Hold the other inputs fixed in test_acosh (opset 22) while flat index 30 of x goes from 3.381001 to 4.381001. A solo act at the output. Exactly one position changes."
pubDate: 2026-12-05
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["AI Engineering", "ONNX", "Model Testing"]
featured: false
draft: false
summaryZh: "在 ONNX Acosh 的 test_acosh 样例里，x 展平后下标 30 处的值从 3.381001 改为 4.381001，其余输入不动。输出端的独角戏，变动只落在一个位置。"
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

## Try a different input position

```python
probe("test_acosh", 0)
```

```text
x[flat 0]: 5.939322 -> 6.939322
y: [3, 4, 5] -> [3, 4, 5]
changed = 1
first [0, 0, 0]: 2.467578 -> 2.625118
```

## Sources and further reading
- [2025-05-12 · ONNX 1.18.0 · test_acosh](https://github.com/onnx/onnx/tree/v1.18.0/onnx/backend/test/data/node/test_acosh)
- [2025-05-12 · ONNX 1.18.0](https://github.com/onnx/onnx/releases/tag/v1.18.0)
- [Acosh in ONNX — a one-element change](/blog/ai-onnx-acosh-example/)
- [2026-12 tutorial archive](/blog/month/2026-12/)

## Reflections

Both `Acosh` runs report one change. Editing flat index 30 moves the output at `[1, 2, 0]` from `1.888694` to `2.157137`. Editing 0 changes `[0, 0, 0]` from `2.467578` to `2.625118`. A count alone would miss a misplaced value.

## A question to consider

If the two results in `test_acosh` were swapped, what would a count-only test miss? How would you check both `[1, 2, 0]` and `[0, 0, 0]`?
