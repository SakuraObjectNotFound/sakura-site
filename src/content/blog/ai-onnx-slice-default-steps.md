---
title: "Slice in ONNX — default steps"
description: "We have a witness to the edit, but no output difference beyond tolerance. Hold the other inputs fixed in test_slice_default_steps (opset 13) while flat index 500 of x goes from 0.3827324 to 1.382732."
pubDate: 2026-10-28
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["AI Engineering", "ONNX", "Model Testing"]
featured: false
draft: false
summaryZh: "改动有凭有据，输出却没露出超过容差的破绽。在 ONNX Slice 的 test_slice_default_steps 样例里，x 展平后下标 500 处的值从 0.3827324 改为 1.382732，其余输入不动。"
---

A changed element outside the selected slice cannot reach the result.

At flat index 500 in `x`, change `0.3827324` to `1.382732`. All values in `y` stay within tolerance.

## Inputs and operator settings
| Input | Type | Shape | First values |
|---|---|---|---|
| `x` | `float32` | `[20, 10, 5]` | `1.764052, 0.4001572, 0.978738, 2.240893` |
| `starts` | `int64` | `[3]` | `0, 0, 3` |
| `ends` | `int64` | `[3]` | `20, 10, 4` |
| `axes` | `int64` | `[3]` | `0, 1, 2` |

This node uses default attributes.

## Run the experiment
```shell
python -m pip install onnx==1.18.0 numpy==2.2.6 protobuf==5.29.5
```

```python
from onnx_lab import probe

probe("test_slice_default_steps", 500)
```

## What changed in the output

```text
x[flat 500]: 0.3827324 -> 1.382732
y: [20, 10, 1] -> [20, 10, 1]
changed = 0
```

## Try a different input position

```python
probe("test_slice_default_steps", 0)
```

```text
x[flat 0]: 1.764052 -> 2.764052
y: [20, 10, 1] -> [20, 10, 1]
changed = 0
```

## Sources and further reading
- [2025-05-12 · ONNX 1.18.0 · test_slice_default_steps](https://github.com/onnx/onnx/tree/v1.18.0/onnx/backend/test/data/node/test_slice_default_steps)
- [2025-05-12 · ONNX 1.18.0](https://github.com/onnx/onnx/releases/tag/v1.18.0)
- [Slice in ONNX — default axes](/blog/ai-onnx-slice-default-axes/)
- [2026-10 tutorial archive](/blog/month/2026-10/)

## Reflections

In `Slice`, neither the first edit (`0.3827324` to `1.382732`) nor the second (`1.764052` to `2.764052`) changed `y` beyond tolerance. That covers just two changes, at indices 500 and 0. I would keep those input pairs alongside a positive control that does affect the output.

Compare the inputs here (`float32 [20, 10, 5], int64 [3], int64 [3], int64 [3]`) with those in [`test_slice_neg_steps`](/blog/ai-onnx-slice-neg-steps/) (`float32 [20, 10, 5], int64 [3], int64 [3], int64 [3], int64 [3]`). Map the flat offsets back to coordinates before comparing the two edits.

## A question to consider

Look at the inputs for `test_slice_default_steps`. Which value would you change first to make at least one difference visible in `y`, and why?
