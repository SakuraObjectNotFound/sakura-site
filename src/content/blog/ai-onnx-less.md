---
title: "Less in ONNX — a one-element change"
description: "The output keeps a straight face. No difference clears the tolerance. Hold the other inputs fixed in test_less (opset 13) while flat index 30 of x goes from 0.1549474 to 1.154947."
pubDate: 2026-02-09
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["AI Engineering", "ONNX", "Model Testing"]
featured: false
draft: false
summaryZh: "这回输出很沉得住气，没一个位置超出容差。在 ONNX Less 的 test_less 样例里，x 展平后下标 30 处的值从 0.1549474 改为 1.154947，其余输入不动。"
---

The strict boundary excludes equal values.

At flat index 30 in `x`, change `0.1549474` to `1.154947`. All values in `less` stay within tolerance.

## Inputs and operator settings
| Input | Type | Shape | First values |
|---|---|---|---|
| `x` | `float32` | `[3, 4, 5]` | `1.764052, 0.4001572, 0.978738, 2.240893` |
| `y` | `float32` | `[3, 4, 5]` | `-0.6724604, -0.3595532, -0.8131463, -1.726283` |

This node uses default attributes.

## Run the experiment
```shell
python -m pip install onnx==1.18.0 numpy==2.2.6 protobuf==5.29.5
```

```python
from onnx_lab import probe

probe("test_less", 30)
```

## What changed in the output

```text
x[flat 30]: 0.1549474 -> 1.154947
less: [3, 4, 5] -> [3, 4, 5]
changed = 0
```

## Try a different input position

```python
probe("test_less", 0)
```

```text
x[flat 0]: 1.764052 -> 2.764052
less: [3, 4, 5] -> [3, 4, 5]
changed = 0
```

## Sources and further reading
- [2025-05-12 · ONNX 1.18.0 · test_less](https://github.com/onnx/onnx/tree/v1.18.0/onnx/backend/test/data/node/test_less)
- [2025-05-12 · ONNX 1.18.0](https://github.com/onnx/onnx/releases/tag/v1.18.0)
- [2026-02 tutorial archive](/blog/month/2026-02/)

## Reflections

In `Less`, neither the first edit (`0.1549474` to `1.154947`) nor the second (`1.764052` to `2.764052`) changed `less` beyond tolerance. That covers just two changes, at indices 30 and 0. I would keep those input pairs alongside a positive control that does affect the output.

Compare the inputs here (`float32 [3, 4, 5], float32 [3, 4, 5]`) with those in [`test_less_bcast`](/blog/ai-onnx-less-bcast/) (`float32 [3, 4, 5], float32 [5]`). Map the flat offsets back to coordinates before comparing the two edits.

## A question to consider

Look at the inputs for `test_less`. Which value would you change first to make at least one difference visible in `less`, and why?
