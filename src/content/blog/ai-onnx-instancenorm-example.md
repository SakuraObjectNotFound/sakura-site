---
title: "InstanceNormalization in ONNX — a one-element change"
description: "Spot the difference gets busy with 3 changed output values. In test_instancenorm_example (opset 22), flat index 3 of x goes from 2 to 3."
pubDate: 2026-12-06
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["AI Engineering", "ONNX", "Model Testing"]
featured: false
draft: false
summaryZh: "找不同有点费眼睛，这一轮输出共变了 3 处。ONNX InstanceNormalization（opset 22，test_instancenorm_example）中，x 展平后下标 3 处的值从 2 改为 3。"
---

A changed value contributes to the statistics used for other values in its instance and channel.

At flat index 3 in `x`, change `2` to `3`. 3 values change in `y`.

## Inputs and operator settings
| Input | Type | Shape | First values |
|---|---|---|---|
| `x` | `float32` | `[1, 2, 1, 3]` | `-1, 0, 1, 2` |
| `s` | `float32` | `[2]` | `1, 1.5` |
| `bias` | `float32` | `[2]` | `0, 1` |

This node uses default attributes.

## Run the experiment
```shell
python -m pip install onnx==1.18.0 numpy==2.2.6 protobuf==5.29.5
```

```python
from onnx_lab import probe

probe("test_instancenorm_example", 3)
```

## What changed in the output

```text
x[flat 3]: 2 -> 3
y: [1, 2, 1, 3] -> [1, 2, 1, 3]
changed = 3
first [0, 1, 0, 0]: -0.8371035 -> -0.06063616
```

## Try a different input position

```python
probe("test_instancenorm_example", 0)
```

```text
x[flat 0]: -1 -> 0
y: [1, 2, 1, 3] -> [1, 2, 1, 3]
changed = 3
first [0, 0, 0, 0]: -1.224736 -> -0.7070909
```

## Sources and further reading
- [2025-05-12 · ONNX 1.18.0 · test_instancenorm_example](https://github.com/onnx/onnx/tree/v1.18.0/onnx/backend/test/data/node/test_instancenorm_example)
- [2025-05-12 · ONNX 1.18.0](https://github.com/onnx/onnx/releases/tag/v1.18.0)
- [InstanceNormalization in ONNX — epsilon](/blog/ai-onnx-instancenorm-epsilon/)
- [2026-12 tutorial archive](/blog/month/2026-12/)

## Reflections

I changed flat indices 3 and 0 of `x` in separate `InstanceNormalization` runs. Each run changed 3 entries in `y`. The first reported coordinates were `[0, 1, 0, 0]` and `[0, 0, 0, 0]`. I would print both full `positions` arrays and intersect them to find outputs affected by both edits.

## A question to consider

In `test_instancenorm_example`, can `first` tell you how much the two sets of 3 positions overlap? Which indices would you retain?
