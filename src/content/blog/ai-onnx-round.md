---
title: "Round in ONNX — a one-element change"
description: "Trace Round on fixture test_round at opset 22. Change one element, hold the other feeds fixed and count the output values that move beyond tolerance."
pubDate: 2026-03-03
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["AI Engineering", "ONNX", "Model Testing"]
featured: false
draft: false
summaryZh: "在 ONNX 22 号算子集中观察最近整数舍入。固定 test_round 的形状与其他输入，改动一个元素，并逐项统计输出差异。"
---

Halfway inputs deserve explicit checks alongside values away from ties.

At flat index 7 in `x`, change `2.5` to `3.5`. One value changes in `y`.

## Inputs and operator settings
| Input | Type | Shape | First values |
|---|---|---|---|
| `x` | `float32` | `[15]` | `0.1, 0.5, 0.9, 1.2` |

This node uses default attributes.

## Run the experiment
```shell
python -m pip install onnx==1.18.0 numpy==2.2.6 protobuf==5.29.5
```

```python
from onnx_lab import probe

probe("test_round", 7)
```

## What changed in the output

```text
x[flat 7]: 2.5 -> 3.5
y: [15] -> [15]
changed = 1
first [7]: 2 -> 4
```

## Try a different input position

```python
probe("test_round", 0)
```

```text
x[flat 0]: 0.1 -> 1.1
y: [15] -> [15]
changed = 1
first [0]: 0 -> 1
```

## Sources and further reading
- [2025-05-12 · ONNX 1.18.0 · test_round](https://github.com/onnx/onnx/tree/v1.18.0/onnx/backend/test/data/node/test_round)
- [2025-05-12 · ONNX 1.18.0](https://github.com/onnx/onnx/releases/tag/v1.18.0)
- [2026-03 tutorial archive](/blog/month/2026-03/)

## Reflections

Both `Round` runs report one change. Editing flat index 7 moves the output at `[7]` from `2` to `4`. Editing 0 changes `[0]` from `0` to `1`. A count alone would miss a misplaced value.

## A question to consider

If the two results in `test_round` were swapped, what would a count-only test miss? How would you check both `[7]` and `[0]`?
