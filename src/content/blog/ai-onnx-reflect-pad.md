---
title: "Pad in ONNX — reflect pad"
description: "A single edit gets 2 replies in changed output values. In test_reflect_pad (opset 23), flat index 30 of x goes from 0 to 1."
pubDate: 2026-06-05
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["AI Engineering", "ONNX", "Model Testing"]
featured: false
draft: false
summaryZh: "一处小改动，在输出端收到了 2 份回信。ONNX Pad（opset 23，test_reflect_pad）中，x 展平后下标 30 处的值从 0 改为 1。"
---

The padding mode determines whether edge values are copied, reflected or replaced by a constant.

At flat index 30 in `x`, change `0` to `1`. 2 values change in `y`.

## Inputs and operator settings
| Input | Type | Shape | First values |
|---|---|---|---|
| `x` | `int32` | `[1, 3, 4, 5]` | `0, 0, 0, -1` |
| `pads` | `int64` | `[8]` | `0, 0, 1, 1` |

Explicit node attributes are `{"mode": "reflect"}`.

## Run the experiment
```shell
python -m pip install onnx==1.18.0 numpy==2.2.6 protobuf==5.29.5
```

```python
from onnx_lab import probe

probe("test_reflect_pad", 30)
```

## What changed in the output

```text
x[flat 30]: 0 -> 1
y: [1, 3, 6, 7] -> [1, 3, 6, 7]
changed = 2
first [0, 1, 3, 1]: 0 -> 1
```

## Try a different input position

```python
probe("test_reflect_pad", 0)
```

```text
x[flat 0]: 0 -> 1
y: [1, 3, 6, 7] -> [1, 3, 6, 7]
changed = 1
first [0, 0, 1, 1]: 0 -> 1
```

## Sources and further reading
- [2025-05-12 · ONNX 1.18.0 · test_reflect_pad](https://github.com/onnx/onnx/tree/v1.18.0/onnx/backend/test/data/node/test_reflect_pad)
- [2025-05-12 · ONNX 1.18.0](https://github.com/onnx/onnx/releases/tag/v1.18.0)
- [Pad in ONNX — constant pad axes](/blog/ai-onnx-constant-pad-axes/)
- [2026-06 tutorial archive](/blog/month/2026-06/)

## Reflections

Each run starts from the original `Pad` fixture. Perturbing `x` at flat index 30 (`0` to `1`) changes 2 entries in `y`, compared with 1 at index 0 (`0` to `1`). Both the location and the value at that location can matter. I would isolate them in a third run.

## A question to consider

In `test_reflect_pad`, use the same starting value at indices 30 and 0 and repeat both runs. Would the counts follow the values or the positions?
