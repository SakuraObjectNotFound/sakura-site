---
title: "ConvInteger in ONNX — with padding"
description: "Trace ConvInteger on fixture test_convinteger_with_padding at opset 10. Change one element, hold the other feeds fixed and count the output values that move beyond tolerance."
pubDate: 2026-03-30
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["AI Engineering", "ONNX", "Model Testing"]
featured: false
draft: false
summaryZh: "在 ONNX 10 号算子集中观察整数卷积。固定 test_convinteger_with_padding 的形状与其他输入，改动一个元素，并逐项统计输出差异。"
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

## Sources and further reading
- [2025-05-12 · ONNX 1.18.0 · test_convinteger_with_padding](https://github.com/onnx/onnx/tree/v1.18.0/onnx/backend/test/data/node/test_convinteger_with_padding)
- [2025-05-12 · ONNX 1.18.0](https://github.com/onnx/onnx/releases/tag/v1.18.0)
- [2026-03 tutorial archive](/blog/month/2026-03/)

## Reflections
I would put the first checkpoint on `y` at `[0, 0, 1, 1]`. It moves from `12` to `13`, with 4 positions beyond tolerance in this output. Inspecting only the first element can miss that response.

## A question to consider
In `y`, 12 of 16 positions stayed within tolerance. Compare one of those with a changed position. Which input indices could each depend on?
