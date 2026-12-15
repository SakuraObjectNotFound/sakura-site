---
title: "Sigmoid in ONNX — a one-element change, input shape [3]"
description: "Guess how far the change travels. The output count stops at one. Hold the other inputs fixed in test_sigmoid_example (opset 13) while flat index 1 of x goes from 0 to 1."
pubDate: 2026-02-25
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["AI Engineering", "ONNX", "Model Testing"]
featured: false
draft: false
summaryZh: "先猜变化会传多远。揭晓答案，输出只动了一处。在 ONNX Sigmoid 的 test_sigmoid_example 样例里，x 展平后下标 1 处的值从 0 改为 1，其余输入不动。"
---

Inputs far from zero can change appreciably while the output stays near saturation.

At flat index 1 in `x`, change `0` to `1`. One value changes in `y`.

## Inputs and operator settings
| Input | Type | Shape | First values |
|---|---|---|---|
| `x` | `float32` | `[3]` | `-1, 0, 1` |

This node uses default attributes.

## Run the experiment
```shell
python -m pip install onnx==1.18.0 numpy==2.2.6 protobuf==5.29.5
```

```python
from onnx_lab import probe

probe("test_sigmoid_example", 1)
```

## What changed in the output

```text
x[flat 1]: 0 -> 1
y: [3] -> [3]
changed = 1
first [1]: 0.5 -> 0.7310586
```

## Try a different input position

```python
probe("test_sigmoid_example", 0)
```

```text
x[flat 0]: -1 -> 0
y: [3] -> [3]
changed = 1
first [0]: 0.2689414 -> 0.5
```

## Sources and further reading
- [2025-05-12 · ONNX 1.18.0 · test_sigmoid_example](https://github.com/onnx/onnx/tree/v1.18.0/onnx/backend/test/data/node/test_sigmoid_example)
- [2025-05-12 · ONNX 1.18.0](https://github.com/onnx/onnx/releases/tag/v1.18.0)
- [Sigmoid in ONNX — a one-element change](/blog/ai-onnx-sigmoid/)
- [2026-02 tutorial archive](/blog/month/2026-02/)

## Reflections

Both `Sigmoid` runs report one change. Editing flat index 1 moves the output at `[1]` from `0.5` to `0.7310586`. Editing 0 changes `[0]` from `0.2689414` to `0.5`. A count alone would miss a misplaced value.

## A question to consider

If the two results in `test_sigmoid_example` were swapped, what would a count-only test miss? How would you check both `[1]` and `[0]`?
