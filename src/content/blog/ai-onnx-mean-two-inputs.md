---
title: "Mean in ONNX — two inputs"
description: "Guess how far the change travels. The output count stops at one. In test_mean_two_inputs (opset 13), flat index 1 of data_0 goes from 0 to 1."
pubDate: 2026-12-05
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["AI Engineering", "ONNX", "Model Testing"]
featured: false
draft: false
summaryZh: "先猜变化会传多远。揭晓答案，输出只动了一处。ONNX Mean（opset 13，test_mean_two_inputs）中，data_0 展平后下标 1 处的值从 0 改为 1。"
---

The unchanged operands dilute the contribution of a single modified input.

At flat index 1 in `data_0`, change `0` to `1`. One value changes in `result`.

## Inputs and operator settings
| Input | Type | Shape | First values |
|---|---|---|---|
| `data_0` | `float32` | `[3]` | `3, 0, 2` |
| `data_1` | `float32` | `[3]` | `1, 3, 4` |

This node uses default attributes.

## Run the experiment
```shell
python -m pip install onnx==1.18.0 numpy==2.2.6 protobuf==5.29.5
```

```python
from onnx_lab import probe

probe("test_mean_two_inputs", 1)
```

## What changed in the output

```text
data_0[flat 1]: 0 -> 1
result: [3] -> [3]
changed = 1
first [1]: 1.5 -> 2
```

## Try a different input position

```python
probe("test_mean_two_inputs", 0)
```

```text
data_0[flat 0]: 3 -> 4
result: [3] -> [3]
changed = 1
first [0]: 2 -> 2.5
```

## Sources and further reading
- [2025-05-12 · ONNX 1.18.0 · test_mean_two_inputs](https://github.com/onnx/onnx/tree/v1.18.0/onnx/backend/test/data/node/test_mean_two_inputs)
- [2025-05-12 · ONNX 1.18.0](https://github.com/onnx/onnx/releases/tag/v1.18.0)
- [Mean in ONNX — a one-element change](/blog/ai-onnx-mean-example/)
- [2026-12 tutorial archive](/blog/month/2026-12/)

## Reflections

Both `Mean` runs report one change. Editing flat index 1 moves the output at `[1]` from `1.5` to `2`. Editing 0 changes `[0]` from `2` to `2.5`. A count alone would miss a misplaced value.

## A question to consider

If the two results in `test_mean_two_inputs` were swapped, what would a count-only test miss? How would you check both `[1]` and `[0]`?
