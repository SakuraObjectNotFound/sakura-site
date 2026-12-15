---
title: "Sinh in ONNX — a one-element change, input shape [3, 4, 5]"
description: "One edit in, exactly one changed value out. A coincidence? In test_sinh (opset 22), flat index 30 of x goes from 0.1549474 to 1.154947."
pubDate: 2026-12-03
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["AI Engineering", "ONNX", "Model Testing"]
featured: false
draft: false
summaryZh: "输入换了个数，输出也恰好只换了一个。巧合吗？ONNX Sinh（opset 22，test_sinh）中，x 展平后下标 30 处的值从 0.1549474 改为 1.154947。"
---

The response to one input unit grows as magnitude increases.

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

probe("test_sinh", 30)
```

## What changed in the output

```text
x[flat 30]: 0.1549474 -> 1.154947
y: [3, 4, 5] -> [3, 4, 5]
changed = 1
first [1, 2, 0]: 0.1555682 -> 1.429391
```

## Try a different input position

```python
probe("test_sinh", 0)
```

```text
x[flat 0]: 1.764052 -> 2.764052
y: [3, 4, 5] -> [3, 4, 5]
changed = 1
first [0, 0, 0]: 2.832345 -> 7.900482
```

## Sources and further reading
- [2025-05-12 · ONNX 1.18.0 · test_sinh](https://github.com/onnx/onnx/tree/v1.18.0/onnx/backend/test/data/node/test_sinh)
- [2025-05-12 · ONNX 1.18.0](https://github.com/onnx/onnx/releases/tag/v1.18.0)
- [Sinh in ONNX — a one-element change](/blog/ai-onnx-sinh-example/)
- [2026-12 tutorial archive](/blog/month/2026-12/)

## Reflections

Both `Sinh` runs report one change. Editing flat index 30 moves the output at `[1, 2, 0]` from `0.1555682` to `1.429391`. Editing 0 changes `[0, 0, 0]` from `2.832345` to `7.900482`. A count alone would miss a misplaced value.

## A question to consider

If the two results in `test_sinh` were swapped, what would a count-only test miss? How would you check both `[1, 2, 0]` and `[0, 0, 0]`?
