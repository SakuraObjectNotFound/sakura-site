---
title: "Add in ONNX — bcast"
description: "Hold the other inputs fixed in test_add_bcast (opset 14) while flat index 30 of x goes from 0.1549474 to 1.154947. A round of spot the difference with exactly one output value to circle."
pubDate: 2026-09-05
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["AI Engineering", "ONNX", "Model Testing"]
featured: false
draft: false
summaryZh: "在 ONNX Add 的 test_add_bcast 样例里，x 展平后下标 30 处的值从 0.1549474 改为 1.154947，其余输入不动。在输出里玩找不同，这局只需圈一处。"
---

An input dimension of length one can affect several output positions through broadcasting.

At flat index 30 in `x`, change `0.1549474` to `1.154947`. One value changes in `sum`.

## Inputs and operator settings
| Input | Type | Shape | First values |
|---|---|---|---|
| `x` | `float32` | `[3, 4, 5]` | `1.764052, 0.4001572, 0.978738, 2.240893` |
| `y` | `float32` | `[5]` | `-0.6724604, -0.3595532, -0.8131463, -1.726283` |

This node uses default attributes.

## Run the experiment
```shell
python -m pip install onnx==1.18.0 numpy==2.2.6 protobuf==5.29.5
```

```python
from onnx_lab import probe

probe("test_add_bcast", 30)
```

## What changed in the output

```text
x[flat 30]: 0.1549474 -> 1.154947
sum: [3, 4, 5] -> [3, 4, 5]
changed = 1
first [1, 2, 0]: -0.517513 -> 0.482487
```

## Try a different input position

```python
probe("test_add_bcast", 0)
```

```text
x[flat 0]: 1.764052 -> 2.764052
sum: [3, 4, 5] -> [3, 4, 5]
changed = 1
first [0, 0, 0]: 1.091592 -> 2.091592
```

## Sources and further reading
- [2025-05-12 · ONNX 1.18.0 · test_add_bcast](https://github.com/onnx/onnx/tree/v1.18.0/onnx/backend/test/data/node/test_add_bcast)
- [2025-05-12 · ONNX 1.18.0](https://github.com/onnx/onnx/releases/tag/v1.18.0)
- [Add in ONNX — a one-element change](/blog/ai-onnx-add/)
- [2026-09 tutorial archive](/blog/month/2026-09/)

## Reflections

Both `Add` runs report one change. Editing flat index 30 moves the output at `[1, 2, 0]` from `-0.517513` to `0.482487`. Editing 0 changes `[0, 0, 0]` from `1.091592` to `2.091592`. A count alone would miss a misplaced value.

## A question to consider

If the two results in `test_add_bcast` were swapped, what would a count-only test miss? How would you check both `[1, 2, 0]` and `[0, 0, 0]`?
