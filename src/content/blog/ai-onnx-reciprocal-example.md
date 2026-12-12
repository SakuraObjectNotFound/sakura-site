---
title: "Reciprocal in ONNX — a one-element change, input shape [2]"
description: "Trace Reciprocal on fixture test_reciprocal_example at opset 13. Change one element, hold the other feeds fixed and count the output values that move beyond tolerance."
pubDate: 2026-04-01
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["AI Engineering", "ONNX", "Model Testing"]
featured: false
draft: false
summaryZh: "在 ONNX 13 号算子集中观察逐元素倒数。固定 test_reciprocal_example 的形状与其他输入，改动一个元素，并逐项统计输出差异。"
---

Values near zero amplify small changes in the input.

At flat index 1 in `x`, change `2` to `3`. One value changes in `y`.

## Inputs and operator settings
| Input | Type | Shape | First values |
|---|---|---|---|
| `x` | `float32` | `[2]` | `-4, 2` |

This node uses default attributes.

## Run the experiment
```shell
python -m pip install onnx==1.18.0 numpy==2.2.6 protobuf==5.29.5
```

```python
from onnx_lab import probe

probe("test_reciprocal_example", 1)
```

## What changed in the output

```text
x[flat 1]: 2 -> 3
y: [2] -> [2]
changed = 1
first [1]: 0.5 -> 0.3333333
```

## Try a different input position

```python
probe("test_reciprocal_example", 0)
```

```text
x[flat 0]: -4 -> -3
y: [2] -> [2]
changed = 1
first [0]: -0.25 -> -0.3333333
```

## Sources and further reading
- [2025-05-12 · ONNX 1.18.0 · test_reciprocal_example](https://github.com/onnx/onnx/tree/v1.18.0/onnx/backend/test/data/node/test_reciprocal_example)
- [2025-05-12 · ONNX 1.18.0](https://github.com/onnx/onnx/releases/tag/v1.18.0)
- [Reciprocal in ONNX — a one-element change](/blog/ai-onnx-reciprocal/)
- [2026-04 tutorial archive](/blog/month/2026-04/)

## Reflections

Both `Reciprocal` runs report one change. Editing flat index 1 moves the output at `[1]` from `0.5` to `0.3333333`. Editing 0 changes `[0]` from `-0.25` to `-0.3333333`. A count alone would miss a misplaced value.

## A question to consider

If the two results in `test_reciprocal_example` were swapped, what would a count-only test miss? How would you check both `[1]` and `[0]`?
