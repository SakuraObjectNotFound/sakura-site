---
title: "Einsum in ONNX — batch diagonal"
description: "One changed output value is enough for a little index detective work. Hold the other inputs fixed in test_einsum_batch_diagonal (opset 12) while flat index 37 of x goes from 1.20238 to 2.20238."
pubDate: 2026-08-10
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["AI Engineering", "ONNX", "Model Testing"]
featured: false
draft: false
summaryZh: "只揪出一个变化的位置，也值得顺着下标走一遍。在 ONNX Einsum 的 test_einsum_batch_diagonal 样例里，x 展平后下标 37 处的值从 1.20238 改为 2.20238，其余输入不动。"
---

Repeated and omitted index labels determine which axes are summed.

At flat index 37 in `x`, change `1.20238` to `2.20238`. One value changes in `y`.

## Inputs and operator settings
| Input | Type | Shape | First values |
|---|---|---|---|
| `x` | `float64` | `[3, 5, 5]` | `1.764052, 0.4001572, 0.978738, 2.240893` |

Explicit node attributes are `{"equation": "...ii ->...i"}`.

## Run the experiment
```shell
python -m pip install onnx==1.18.0 numpy==2.2.6 protobuf==5.29.5
```

```python
from onnx_lab import probe

probe("test_einsum_batch_diagonal", 37)
```

## What changed in the output

```text
x[flat 37]: 1.20238 -> 2.20238
y: [3, 5] -> [3, 5]
changed = 1
first [1, 2]: 1.20238 -> 2.20238
```

## Try a different input position

```python
probe("test_einsum_batch_diagonal", 0)
```

```text
x[flat 0]: 1.764052 -> 2.764052
y: [3, 5] -> [3, 5]
changed = 1
first [0, 0]: 1.764052 -> 2.764052
```

## Sources and further reading
- [2025-05-12 · ONNX 1.18.0 · test_einsum_batch_diagonal](https://github.com/onnx/onnx/tree/v1.18.0/onnx/backend/test/data/node/test_einsum_batch_diagonal)
- [2025-05-12 · ONNX 1.18.0](https://github.com/onnx/onnx/releases/tag/v1.18.0)
- [Einsum in ONNX — sum](/blog/ai-onnx-einsum-sum/)
- [2026-08 tutorial archive](/blog/month/2026-08/)

## Reflections

Both `Einsum` runs report one change. Editing flat index 37 moves the output at `[1, 2]` from `1.20238` to `2.20238`. Editing 0 changes `[0, 0]` from `1.764052` to `2.764052`. A count alone would miss a misplaced value.

## A question to consider

If the two results in `test_einsum_batch_diagonal` were swapped, what would a count-only test miss? How would you check both `[1, 2]` and `[0, 0]`?
