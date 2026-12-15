---
title: "ConvInteger in ONNX — with padding"
description: "One edit in the log, 4 changed output values on the tally. In test_convinteger_with_padding (opset 10), flat index 4 of x goes from 6 to 7."
pubDate: 2026-03-30
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["AI Engineering", "ONNX", "Model Testing"]
featured: false
draft: false
summaryZh: "输入端只改一笔，输出端的清单却有 4 行变化要记。ONNX ConvInteger（opset 10，test_convinteger_with_padding）中，x 展平后下标 4 处的值从 6 改为 7。"
---

Input and weight zero points affect the accumulated integer products.

At flat index 4 in `x`, change `6` to `7`. 4 values change in `y`.

## Inputs and operator settings
| Input | Type | Shape | First values |
|---|---|---|---|
| `x` | `uint8` | `[1, 1, 3, 3]` | `2, 3, 4, 5` |
| `w` | `uint8` | `[1, 1, 2, 2]` | `1, 1, 1, 1` |
| `x_zero_point` | `uint8` | `[]` | `1` |

Explicit node attributes are `{"pads": [1, 1, 1, 1]}`.

## Run the experiment
```shell
python -m pip install onnx==1.18.0 numpy==2.2.6 protobuf==5.29.5
```

```python
from onnx_lab import probe

probe("test_convinteger_with_padding", 4)
```

## What changed in the output

```text
x[flat 4]: 6 -> 7
y: [1, 1, 4, 4] -> [1, 1, 4, 4]
changed = 4
first [0, 0, 1, 1]: 12 -> 13
```

## Try a different input position

```python
probe("test_convinteger_with_padding", 0)
```

```text
x[flat 0]: 2 -> 3
y: [1, 1, 4, 4] -> [1, 1, 4, 4]
changed = 4
first [0, 0, 0, 0]: 1 -> 2
```

## Sources and further reading
- [2025-05-12 · ONNX 1.18.0 · test_convinteger_with_padding](https://github.com/onnx/onnx/tree/v1.18.0/onnx/backend/test/data/node/test_convinteger_with_padding)
- [2025-05-12 · ONNX 1.18.0](https://github.com/onnx/onnx/releases/tag/v1.18.0)
- [2026-03 tutorial archive](/blog/month/2026-03/)

## Reflections

I changed flat indices 4 and 0 of `x` in separate `ConvInteger` runs. Each run changed 4 entries in `y`. The first reported coordinates were `[0, 0, 1, 1]` and `[0, 0, 0, 0]`. I would print both full `positions` arrays and intersect them to find outputs affected by both edits.

## A question to consider

In `test_convinteger_with_padding`, can `first` tell you how much the two sets of 4 positions overlap? Which indices would you retain?
