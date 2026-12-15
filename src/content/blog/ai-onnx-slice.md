---
title: "Slice in ONNX — a one-element change"
description: "In test_slice (opset 13), flat index 500 of x goes from 0.3827324 to 1.382732. We have a witness to the edit, but no output difference beyond tolerance."
pubDate: 2026-09-06
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["AI Engineering", "ONNX", "Model Testing"]
featured: false
draft: false
summaryZh: "ONNX Slice（opset 13，test_slice）中，x 展平后下标 500 处的值从 0.3827324 改为 1.382732。改动有凭有据，输出却没露出超过容差的破绽。"
---

A changed element outside the selected slice cannot reach the result.

At flat index 500 in `x`, change `0.3827324` to `1.382732`. All values in `y` stay within tolerance.

## Inputs and operator settings
| Input | Type | Shape | First values |
|---|---|---|---|
| `x` | `float32` | `[20, 10, 5]` | `1.764052, 0.4001572, 0.978738, 2.240893` |
| `starts` | `int64` | `[2]` | `0, 0` |
| `ends` | `int64` | `[2]` | `3, 10` |
| `axes` | `int64` | `[2]` | `0, 1` |
| `steps` | `int64` | `[2]` | `1, 1` |

This node uses default attributes.

## Run the experiment
```shell
python -m pip install onnx==1.18.0 numpy==2.2.6 protobuf==5.29.5
```

```python
from onnx_lab import probe

probe("test_slice", 500)
```

## What changed in the output

```text
x[flat 500]: 0.3827324 -> 1.382732
y: [3, 10, 5] -> [3, 10, 5]
changed = 0
```

## Try a different input position

```python
probe("test_slice", 0)
```

```text
x[flat 0]: 1.764052 -> 2.764052
y: [3, 10, 5] -> [3, 10, 5]
changed = 1
first [0, 0, 0]: 1.764052 -> 2.764052
```

## Sources and further reading
- [2025-05-12 · ONNX 1.18.0 · test_slice](https://github.com/onnx/onnx/tree/v1.18.0/onnx/backend/test/data/node/test_slice)
- [2025-05-12 · ONNX 1.18.0](https://github.com/onnx/onnx/releases/tag/v1.18.0)
- [Slice in ONNX — negative axes](/blog/ai-onnx-slice-negative-axes/)
- [2026-09 tutorial archive](/blog/month/2026-09/)

## Reflections

Each run starts from the original `Slice` fixture. Perturbing `x` at flat index 500 (`0.3827324` to `1.382732`) changes 0 entries in `y`, compared with 1 at index 0 (`1.764052` to `2.764052`). Both the location and the value at that location can matter. I would isolate them in a third run.

## A question to consider

In `test_slice`, use the same starting value at indices 500 and 0 and repeat both runs. Would the counts follow the values or the positions?
