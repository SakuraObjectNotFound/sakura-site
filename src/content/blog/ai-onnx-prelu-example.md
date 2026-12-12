---
title: "PRelu in ONNX — a one-element change"
description: "Trace PRelu on fixture test_prelu_example at opset 16. Change one element, hold the other feeds fixed and count the output values that move beyond tolerance."
pubDate: 2026-07-08
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["AI Engineering", "ONNX", "Model Testing"]
featured: false
draft: false
summaryZh: "在 ONNX 16 号算子集中观察可学习斜率整流。固定 test_prelu_example 的形状与其他输入，改动一个元素，并逐项统计输出差异。"
---

The slope tensor can broadcast across several input positions.

At flat index 30 in `x`, change `0.1549474` to `1.154947`. One value changes in `y`.

## Inputs and operator settings
| Input | Type | Shape | First values |
|---|---|---|---|
| `x` | `float32` | `[3, 4, 5]` | `1.764052, 0.4001572, 0.978738, 2.240893` |
| `slope` | `float32` | `[3, 4, 5]` | `-0.6724604, -0.3595532, -0.8131463, -1.726283` |

This node uses default attributes.

## Run the experiment
```shell
python -m pip install onnx==1.18.0 numpy==2.2.6 protobuf==5.29.5
```

```python
from onnx_lab import probe

probe("test_prelu_example", 30)
```

## What changed in the output

```text
x[flat 30]: 0.1549474 -> 1.154947
y: [3, 4, 5] -> [3, 4, 5]
changed = 1
first [1, 2, 0]: 0.1549474 -> 1.154947
```

## Try a different input position

```python
probe("test_prelu_example", 0)
```

```text
x[flat 0]: 1.764052 -> 2.764052
y: [3, 4, 5] -> [3, 4, 5]
changed = 1
first [0, 0, 0]: 1.764052 -> 2.764052
```

## Sources and further reading
- [2025-05-12 · ONNX 1.18.0 · test_prelu_example](https://github.com/onnx/onnx/tree/v1.18.0/onnx/backend/test/data/node/test_prelu_example)
- [2025-05-12 · ONNX 1.18.0](https://github.com/onnx/onnx/releases/tag/v1.18.0)
- [PRelu in ONNX — broadcast](/blog/ai-onnx-prelu-broadcast/)
- [2026-07 tutorial archive](/blog/month/2026-07/)

## Reflections

Both `PRelu` runs report one change. Editing flat index 30 moves the output at `[1, 2, 0]` from `0.1549474` to `1.154947`. Editing 0 changes `[0, 0, 0]` from `1.764052` to `2.764052`. A count alone would miss a misplaced value.

Compare the inputs here (`float32 [3, 4, 5], float32 [3, 4, 5]`) with those in [`test_prelu_broadcast`](/blog/ai-onnx-prelu-broadcast/) (`float32 [3, 4, 5], float32 [5]`). Map the flat offsets back to coordinates before comparing the two edits.

## A question to consider

If the two results in `test_prelu_example` were swapped, what would a count-only test miss? How would you check both `[1, 2, 0]` and `[0, 0, 0]`?
