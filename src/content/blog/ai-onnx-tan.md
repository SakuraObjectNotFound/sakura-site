---
title: "Tan in ONNX — a one-element change"
description: "Overlay the two outputs. Only one spot lights up beyond tolerance. Hold the other inputs fixed in test_tan (opset 22) while flat index 30 of x goes from 0.1549474 to 1.154947."
pubDate: 2026-08-15
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["AI Engineering", "ONNX", "Model Testing"]
featured: false
draft: false
summaryZh: "把两份输出叠起来，容差之外只亮一个点。在 ONNX Tan 的 test_tan 样例里，x 展平后下标 30 处的值从 0.1549474 改为 1.154947，其余输入不动。"
---

Check the angle and its distance from a pole before interpreting a large difference.

At flat index 30 in `x`, change `0.1549474` to `1.154947`. One value changes in `y`.

## Inputs and operator settings
| Input | Type | Shape | First values |
|---|---|---|---|
| `x` | `float32` | `[3, 4, 5]` | `1.764052, 0.4001572, 0.978738, 2.240893` |

This node uses default attributes.

## Run the experiment
```shell
python -m pip install onnx==1.18.0 numpy==2.2.6 protobuf==5.29.5
```

```python
from onnx_lab import probe

probe("test_tan", 30)
```

## What changed in the output

```text
x[flat 30]: 0.1549474 -> 1.154947
y: [3, 4, 5] -> [3, 4, 5]
changed = 1
first [1, 2, 0]: 0.1561995 -> 2.264478
```

## Try a different input position

```python
probe("test_tan", 0)
```

```text
x[flat 0]: 1.764052 -> 2.764052
y: [3, 4, 5] -> [3, 4, 5]
changed = 1
first [0, 0, 0]: -5.109902 -> -0.3965634
```

## Sources and further reading
- [2025-05-12 · ONNX 1.18.0 · test_tan](https://github.com/onnx/onnx/tree/v1.18.0/onnx/backend/test/data/node/test_tan)
- [2025-05-12 · ONNX 1.18.0](https://github.com/onnx/onnx/releases/tag/v1.18.0)
- [2026-08 tutorial archive](/blog/month/2026-08/)

## Reflections

Both `Tan` runs report one change. Editing flat index 30 moves the output at `[1, 2, 0]` from `0.1561995` to `2.264478`. Editing 0 changes `[0, 0, 0]` from `-5.109902` to `-0.3965634`. A count alone would miss a misplaced value.

## A question to consider

If the two results in `test_tan` were swapped, what would a count-only test miss? How would you check both `[1, 2, 0]` and `[0, 0, 0]`?
