---
title: "ConvInteger in ONNX — unpadded input"
description: "Hold the other inputs fixed in test_convinteger_without_padding (opset 10) while flat index 4 of x goes from 6 to 7. One number edited, 4 output differences to circle."
pubDate: 2026-09-01
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["AI Engineering", "ONNX", "Model Testing"]
featured: false
draft: false
summaryZh: "在 ONNX ConvInteger 的 test_convinteger_without_padding 样例里，x 展平后下标 4 处的值从 6 改为 7，其余输入不动。只动了一个数，输出却要画 4 个圈才能标完。"
---

Input and weight zero points affect the accumulated integer products.

At flat index 4 in `x`, change `6` to `7`. 4 values change in `y`.

## Inputs and operator settings
| Input | Type | Shape | First values |
|---|---|---|---|
| `x` | `uint8` | `[1, 1, 3, 3]` | `2, 3, 4, 5` |
| `w` | `uint8` | `[1, 1, 2, 2]` | `1, 1, 1, 1` |
| `x_zero_point` | `uint8` | `[]` | `1` |

This node uses default attributes.

## Run the experiment
```shell
python -m pip install onnx==1.18.0 numpy==2.2.6 protobuf==5.29.5
```

```python
from onnx_lab import probe

probe("test_convinteger_without_padding", 4)
```

## What changed in the output

```text
x[flat 4]: 6 -> 7
y: [1, 1, 2, 2] -> [1, 1, 2, 2]
changed = 4
first [0, 0, 0, 0]: 12 -> 13
```

## Try a different input position

```python
probe("test_convinteger_without_padding", 0)
```

```text
x[flat 0]: 2 -> 3
y: [1, 1, 2, 2] -> [1, 1, 2, 2]
changed = 1
first [0, 0, 0, 0]: 12 -> 13
```

## Sources and further reading
- [2025-05-12 · ONNX 1.18.0 · test_convinteger_without_padding](https://github.com/onnx/onnx/tree/v1.18.0/onnx/backend/test/data/node/test_convinteger_without_padding)
- [2025-05-12 · ONNX 1.18.0](https://github.com/onnx/onnx/releases/tag/v1.18.0)
- [ConvInteger in ONNX — with padding](/blog/ai-onnx-convinteger-with-padding/)
- [2026-09 tutorial archive](/blog/month/2026-09/)

## Reflections

Each run starts from the original `ConvInteger` fixture. Perturbing `x` at flat index 4 (`6` to `7`) changes 4 entries in `y`, compared with 1 at index 0 (`2` to `3`). Both the location and the value at that location can matter. I would isolate them in a third run.

## A question to consider

In `test_convinteger_without_padding`, use the same starting value at indices 4 and 0 and repeat both runs. Would the counts follow the values or the positions?
