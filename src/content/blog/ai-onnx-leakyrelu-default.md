---
title: "LeakyRelu in ONNX — default"
description: "Just one output value breaks ranks beyond tolerance. Guess where. Hold the other inputs fixed in test_leakyrelu_default (opset 16) while flat index 30 of x goes from 0.1549474 to 1.154947."
pubDate: 2026-07-11
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["AI Engineering", "ONNX", "Model Testing"]
featured: false
draft: false
summaryZh: "只有一个位置的变化超过了容差。猜猜在哪儿？在 ONNX LeakyRelu 的 test_leakyrelu_default 样例里，x 展平后下标 30 处的值从 0.1549474 改为 1.154947，其余输入不动。"
---

Check alpha when comparing a negative activation with a deployed model.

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

probe("test_leakyrelu_default", 30)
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
probe("test_leakyrelu_default", 0)
```

```text
x[flat 0]: 1.764052 -> 2.764052
y: [3, 4, 5] -> [3, 4, 5]
changed = 1
first [0, 0, 0]: 1.764052 -> 2.764052
```

## Sources and further reading
- [2025-05-12 · ONNX 1.18.0 · test_leakyrelu_default](https://github.com/onnx/onnx/tree/v1.18.0/onnx/backend/test/data/node/test_leakyrelu_default)
- [2025-05-12 · ONNX 1.18.0](https://github.com/onnx/onnx/releases/tag/v1.18.0)
- [LeakyRelu in ONNX — a one-element change](/blog/ai-onnx-leakyrelu-example/)
- [2026-07 tutorial archive](/blog/month/2026-07/)

## Reflections

Both `LeakyRelu` runs report one change. Editing flat index 30 moves the output at `[1, 2, 0]` from `0.1549474` to `1.154947`. Editing 0 changes `[0, 0, 0]` from `1.764052` to `2.764052`. A count alone would miss a misplaced value.

Compare this run with [`test_leakyrelu`](/blog/ai-onnx-leakyrelu/). Start with `alpha` (omitted here, `0.10000000149011612` there). Check shapes separately from values to see where the setting makes a difference.

## A question to consider

If the two results in `test_leakyrelu_default` were swapped, what would a count-only test miss? How would you check both `[1, 2, 0]` and `[0, 0, 0]`?
