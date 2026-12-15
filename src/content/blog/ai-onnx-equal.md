---
title: "Equal in ONNX — a one-element change"
description: "We have a witness to the edit, but no output difference beyond tolerance. Hold the other inputs fixed in test_equal (opset 19) while flat index 30 of x goes from 1 to 2."
pubDate: 2026-11-27
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["AI Engineering", "ONNX", "Model Testing"]
featured: false
draft: false
summaryZh: "改动有凭有据，输出却没露出超过容差的破绽。在 ONNX Equal 的 test_equal 样例里，x 展平后下标 30 处的值从 1 改为 2，其余输入不动。"
---

A perturbation can change truth values only where the comparison crosses equality.

At flat index 30 in `x`, change `1` to `2`. All values in `z` stay within tolerance.

## Inputs and operator settings
| Input | Type | Shape | First values |
|---|---|---|---|
| `x` | `int32` | `[3, 4, 5]` | `17, 4, 9, 22` |
| `y` | `int32` | `[3, 4, 5]` | `-6, -3, -8, -17` |

This node uses default attributes.

## Run the experiment
```shell
python -m pip install onnx==1.18.0 numpy==2.2.6 protobuf==5.29.5
```

```python
from onnx_lab import probe

probe("test_equal", 30)
```

## What changed in the output

```text
x[flat 30]: 1 -> 2
z: [3, 4, 5] -> [3, 4, 5]
changed = 0
```

## Try a different input position

```python
probe("test_equal", 0)
```

```text
x[flat 0]: 17 -> 18
z: [3, 4, 5] -> [3, 4, 5]
changed = 0
```

## Sources and further reading
- [2025-05-12 · ONNX 1.18.0 · test_equal](https://github.com/onnx/onnx/tree/v1.18.0/onnx/backend/test/data/node/test_equal)
- [2025-05-12 · ONNX 1.18.0](https://github.com/onnx/onnx/releases/tag/v1.18.0)
- [Equal in ONNX — bcast](/blog/ai-onnx-equal-bcast/)
- [2026-11 tutorial archive](/blog/month/2026-11/)

## Reflections

In `Equal`, neither the first edit (`1` to `2`) nor the second (`17` to `18`) changed `z` beyond tolerance. That covers just two changes, at indices 30 and 0. I would keep those input pairs alongside a positive control that does affect the output.

Compare the inputs here (`int32 [3, 4, 5], int32 [3, 4, 5]`) with those in [`test_equal_bcast`](/blog/ai-onnx-equal-bcast/) (`int32 [3, 4, 5], int32 [5]`). Map the flat offsets back to coordinates before comparing the two edits.

## A question to consider

Look at the inputs for `test_equal`. Which value would you change first to make at least one difference visible in `z`, and why?
