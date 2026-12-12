---
title: "ConvInteger in ONNX — unpadded input"
description: "Trace ConvInteger on fixture test_convinteger_without_padding at opset 10. Change one element, hold the other feeds fixed and count the output values that move beyond tolerance."
pubDate: 2026-09-01
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["AI Engineering", "ONNX", "Model Testing"]
featured: false
draft: false
summaryZh: "在 ONNX 10 号算子集中观察整数卷积。固定 test_convinteger_without_padding 的形状与其他输入，改动一个元素，并逐项统计输出差异。"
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

## Sources and further reading
- [2025-05-12 · ONNX 1.18.0 · test_convinteger_without_padding](https://github.com/onnx/onnx/tree/v1.18.0/onnx/backend/test/data/node/test_convinteger_without_padding)
- [2025-05-12 · ONNX 1.18.0](https://github.com/onnx/onnx/releases/tag/v1.18.0)
- [ConvInteger in ONNX — with padding](/blog/ai-onnx-convinteger-with-padding/)
- [2026-09 tutorial archive](/blog/month/2026-09/)

## Reflections
I would put the first checkpoint on `y` at `[0, 0, 0, 0]`. It moves from `12` to `13`, with 4 positions beyond tolerance in this output. Inspecting only the first element can miss that response.

## A question to consider
All 4 values in `y` changed. Can you find an input for which at least one stays the same?
