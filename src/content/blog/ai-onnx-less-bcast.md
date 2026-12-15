---
title: "Less in ONNX — bcast"
description: "We marked the input. No trace exceeds tolerance at the output. In test_less_bcast (opset 13), flat index 30 of x goes from 0.1549474 to 1.154947."
pubDate: 2026-03-29
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["AI Engineering", "ONNX", "Model Testing"]
featured: false
draft: false
summaryZh: "给输入留个记号，输出端却找不到超出容差的痕迹。ONNX Less（opset 13，test_less_bcast）中，x 展平后下标 30 处的值从 0.1549474 改为 1.154947。"
---

The strict boundary excludes equal values.

At flat index 30 in `x`, change `0.1549474` to `1.154947`. All values in `less` stay within tolerance.

## Inputs and operator settings
| Input | Type | Shape | First values |
|---|---|---|---|
| `x` | `float32` | `[3, 4, 5]` | `1.764052, 0.4001572, 0.978738, 2.240893` |
| `y` | `float32` | `[5]` | `-0.6724604, -0.3595532, -0.8131463, -1.726283` |

This node uses default attributes.

## Run the experiment
```shell
python -m pip install onnx==1.18.0 numpy==2.2.6 protobuf==5.29.5
```

```python
from onnx_lab import probe

probe("test_less_bcast", 30)
```

## What changed in the output

```text
x[flat 30]: 0.1549474 -> 1.154947
less: [3, 4, 5] -> [3, 4, 5]
changed = 0
```

## Try a different input position

```python
probe("test_less_bcast", 0)
```

```text
x[flat 0]: 1.764052 -> 2.764052
less: [3, 4, 5] -> [3, 4, 5]
changed = 0
```

## Sources and further reading
- [2025-05-12 · ONNX 1.18.0 · test_less_bcast](https://github.com/onnx/onnx/tree/v1.18.0/onnx/backend/test/data/node/test_less_bcast)
- [2025-05-12 · ONNX 1.18.0](https://github.com/onnx/onnx/releases/tag/v1.18.0)
- [Less in ONNX — a one-element change](/blog/ai-onnx-less/)
- [2026-03 tutorial archive](/blog/month/2026-03/)

## Reflections

In `Less`, neither the first edit (`0.1549474` to `1.154947`) nor the second (`1.764052` to `2.764052`) changed `less` beyond tolerance. That covers just two changes, at indices 30 and 0. I would keep those input pairs alongside a positive control that does affect the output.

Compare the inputs here (`float32 [3, 4, 5], float32 [5]`) with those in [`test_less`](/blog/ai-onnx-less/) (`float32 [3, 4, 5], float32 [3, 4, 5]`). Map the flat offsets back to coordinates before comparing the two edits.

## A question to consider

Look at the inputs for `test_less_bcast`. Which value would you change first to make at least one difference visible in `less`, and why?
