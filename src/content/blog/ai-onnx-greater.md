---
title: "Greater in ONNX — a one-element change"
description: "We have a witness to the edit, but no output difference beyond tolerance. In test_greater (opset 13), flat index 30 of x goes from 0.1549474 to 1.154947."
pubDate: 2026-10-24
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["AI Engineering", "ONNX", "Model Testing"]
featured: false
draft: false
summaryZh: "改动有凭有据，输出却没露出超过容差的破绽。ONNX Greater（opset 13，test_greater）中，x 展平后下标 30 处的值从 0.1549474 改为 1.154947。"
---

Equality belongs on the false side of a strict greater-than comparison.

At flat index 30 in `x`, change `0.1549474` to `1.154947`. All values in `greater` stay within tolerance.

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

probe("test_greater", 30)
```

## What changed in the output

```text
x[flat 30]: 0.1549474 -> 1.154947
greater: [3, 4, 5] -> [3, 4, 5]
changed = 0
```

## Try a different input position

```python
probe("test_greater", 0)
```

```text
x[flat 0]: 1.764052 -> 2.764052
greater: [3, 4, 5] -> [3, 4, 5]
changed = 0
```

## Sources and further reading
- [2025-05-12 · ONNX 1.18.0 · test_greater](https://github.com/onnx/onnx/tree/v1.18.0/onnx/backend/test/data/node/test_greater)
- [2025-05-12 · ONNX 1.18.0](https://github.com/onnx/onnx/releases/tag/v1.18.0)
- [Greater in ONNX — bcast](/blog/ai-onnx-greater-bcast/)
- [2026-10 tutorial archive](/blog/month/2026-10/)

## Reflections

In `Greater`, neither the first edit (`0.1549474` to `1.154947`) nor the second (`1.764052` to `2.764052`) changed `greater` beyond tolerance. That covers just two changes, at indices 30 and 0. I would keep those input pairs alongside a positive control that does affect the output.

Compare the inputs here (`float32 [3, 4, 5], float32 [3, 4, 5]`) with those in [`test_greater_bcast`](/blog/ai-onnx-greater-bcast/) (`float32 [3, 4, 5], float32 [5]`). Map the flat offsets back to coordinates before comparing the two edits.

## A question to consider

Look at the inputs for `test_greater`. Which value would you change first to make at least one difference visible in `greater`, and why?
