---
title: "Col2Im in ONNX — dilations"
description: "Trace Col2Im on fixture test_col2im_dilations at opset 18. Change one element, hold the other feeds fixed and count the output values that move beyond tolerance."
pubDate: 2026-04-26
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["AI Engineering", "ONNX", "Model Testing"]
featured: false
draft: false
summaryZh: "在 ONNX 18 号算子集中观察将列块还原到图像。固定 test_col2im_dilations 的形状与其他输入，改动一个元素，并逐项统计输出差异。"
---

Overlapping blocks can contribute to the same output pixel.

At flat index 10 in `input`, change `3` to `4`. One value changes in `output`.

## Inputs and operator settings
| Input | Type | Shape | First values |
|---|---|---|---|
| `input` | `float32` | `[1, 4, 5]` | `1, 5, 9, 13` |
| `image_shape` | `int64` | `[2]` | `6, 6` |
| `block_shape` | `int64` | `[2]` | `2, 2` |

Explicit node attributes are `{"dilations": [1, 5]}`.

## Run the experiment
```shell
python -m pip install onnx==1.18.0 numpy==2.2.6 protobuf==5.29.5
```

```python
from onnx_lab import probe

probe("test_col2im_dilations", 10)
```

## What changed in the output

```text
input[flat 10]: 3 -> 4
output: [1, 1, 6, 6] -> [1, 1, 6, 6]
changed = 1
first [0, 0, 1, 0]: 8 -> 9
```

## Sources and further reading
- [2025-05-12 · ONNX 1.18.0 · test_col2im_dilations](https://github.com/onnx/onnx/tree/v1.18.0/onnx/backend/test/data/node/test_col2im_dilations)
- [2025-05-12 · ONNX 1.18.0](https://github.com/onnx/onnx/releases/tag/v1.18.0)
- [Col2Im in ONNX — a one-element change](/blog/ai-onnx-col2im/)
- [2026-04 tutorial archive](/blog/month/2026-04/)

## Reflections
I would put the first checkpoint on `output` at `[0, 0, 1, 0]`. It moves from `8` to `9`, with just one value outside the tolerance. Inspecting only the first element can miss that response.

## A question to consider
In `output`, 35 of 36 positions stayed within tolerance. Compare one of those with a changed position. Which input indices could each depend on?
