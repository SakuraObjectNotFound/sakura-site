---
title: "Sqrt in ONNX — a one-element change"
description: "In test_sqrt (opset 13), flat index 30 of x goes from 0.1549474 to 1.154947. One edit in, exactly one changed value out. A coincidence?"
pubDate: 2026-12-01
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["AI Engineering", "ONNX", "Model Testing"]
featured: false
draft: false
summaryZh: "ONNX Sqrt（opset 13，test_sqrt）中，x 展平后下标 30 处的值从 0.1549474 改为 1.154947。输入换了个数，输出也恰好只换了一个。巧合吗？"
---

The real-valued domain starts at zero, where the local sensitivity is high.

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

probe("test_sqrt", 30)
```

## What changed in the output

```text
x[flat 30]: 0.1549474 -> 1.154947
y: [3, 4, 5] -> [3, 4, 5]
changed = 1
first [1, 2, 0]: 0.3936336 -> 1.074685
```

## Try a different input position

```python
probe("test_sqrt", 0)
```

```text
x[flat 0]: 1.764052 -> 2.764052
y: [3, 4, 5] -> [3, 4, 5]
changed = 1
first [0, 0, 0]: 1.328176 -> 1.662544
```

## Sources and further reading
- [2025-05-12 · ONNX 1.18.0 · test_sqrt](https://github.com/onnx/onnx/tree/v1.18.0/onnx/backend/test/data/node/test_sqrt)
- [2025-05-12 · ONNX 1.18.0](https://github.com/onnx/onnx/releases/tag/v1.18.0)
- [2026-12 tutorial archive](/blog/month/2026-12/)

## Reflections

Both `Sqrt` runs report one change. Editing flat index 30 moves the output at `[1, 2, 0]` from `0.3936336` to `1.074685`. Editing 0 changes `[0, 0, 0]` from `1.328176` to `1.662544`. A count alone would miss a misplaced value.

## A question to consider

If the two results in `test_sqrt` were swapped, what would a count-only test miss? How would you check both `[1, 2, 0]` and `[0, 0, 0]`?
