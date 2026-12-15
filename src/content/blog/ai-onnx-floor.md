---
title: "Floor in ONNX — a one-element change"
description: "In test_floor (opset 13), flat index 30 of x goes from 0.1549474 to 1.154947. One edit in, exactly one changed value out. A coincidence?"
pubDate: 2026-05-14
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["AI Engineering", "ONNX", "Model Testing"]
featured: false
draft: false
summaryZh: "ONNX Floor（opset 13，test_floor）中，x 展平后下标 30 处的值从 0.1549474 改为 1.154947。输入换了个数，输出也恰好只换了一个。巧合吗？"
---

Negative values expose the difference between flooring and truncating toward zero.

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

probe("test_floor", 30)
```

## What changed in the output

```text
x[flat 30]: 0.1549474 -> 1.154947
y: [3, 4, 5] -> [3, 4, 5]
changed = 1
first [1, 2, 0]: 0 -> 1
```

## Try a different input position

```python
probe("test_floor", 0)
```

```text
x[flat 0]: 1.764052 -> 2.764052
y: [3, 4, 5] -> [3, 4, 5]
changed = 1
first [0, 0, 0]: 1 -> 2
```

## Sources and further reading
- [2025-05-12 · ONNX 1.18.0 · test_floor](https://github.com/onnx/onnx/tree/v1.18.0/onnx/backend/test/data/node/test_floor)
- [2025-05-12 · ONNX 1.18.0](https://github.com/onnx/onnx/releases/tag/v1.18.0)
- [2026-05 tutorial archive](/blog/month/2026-05/)

## Reflections

Both `Floor` runs report one change. Editing flat index 30 moves the output at `[1, 2, 0]` from `0` to `1`. Editing 0 changes `[0, 0, 0]` from `1` to `2`. A count alone would miss a misplaced value.

## A question to consider

If the two results in `test_floor` were swapped, what would a count-only test miss? How would you check both `[1, 2, 0]` and `[0, 0, 0]`?
