---
title: "Add in ONNX — bcast"
description: "Trace Add on fixture test_add_bcast at opset 14. Change one element, hold the other feeds fixed and count the output values that move beyond tolerance."
pubDate: 2026-09-05
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["AI Engineering", "ONNX", "Model Testing"]
featured: false
draft: false
summaryZh: "在 ONNX 14 号算子集中观察广播加法。固定 test_add_bcast 的形状与其他输入，改动一个元素，并逐项统计输出差异。"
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
