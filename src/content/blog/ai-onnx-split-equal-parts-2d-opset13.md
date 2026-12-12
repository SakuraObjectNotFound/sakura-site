---
title: "Split in ONNX — equal parts 2d opset13"
description: "Trace Split on fixture test_split_equal_parts_2d_opset13 at opset 13. Change one element, hold the other feeds fixed and count the output values that move beyond tolerance."
pubDate: 2026-09-23
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["AI Engineering", "ONNX", "Model Testing"]
featured: false
draft: false
summaryZh: "在 ONNX 13 号算子集中观察按轴拆分张量。固定 test_split_equal_parts_2d_opset13 的形状与其他输入，改动一个元素，并逐项统计输出差异。"
---

The split boundaries identify the output that receives a particular input coordinate.

At flat index 6 in `input`, change `7` to `8`. One value changes in `output_1`. All values in `output_2` stay within tolerance.

## Inputs and operator settings
| Input | Type | Shape | First values |
|---|---|---|---|
| `input` | `float32` | `[2, 6]` | `1, 2, 3, 4` |

Explicit node attributes are `{"axis": 1}`.

## Run the experiment
```shell
python -m pip install onnx==1.18.0 numpy==2.2.6 protobuf==5.29.5
```

```python
from onnx_lab import probe

probe("test_split_equal_parts_2d_opset13", 6)
```

## What changed in the output

```text
input[flat 6]: 7 -> 8
output_1: [2, 3] -> [2, 3]
changed = 1
first [1, 0]: 7 -> 8
output_2: [2, 3] -> [2, 3]
changed = 0
```

## Sources and further reading
- [2025-05-12 · ONNX 1.18.0 · test_split_equal_parts_2d_opset13](https://github.com/onnx/onnx/tree/v1.18.0/onnx/backend/test/data/node/test_split_equal_parts_2d_opset13)
- [2025-05-12 · ONNX 1.18.0](https://github.com/onnx/onnx/releases/tag/v1.18.0)
- [Split in ONNX — 1d uneven split opset18](/blog/ai-onnx-split-1d-uneven-split-opset18/)
- [2026-09 tutorial archive](/blog/month/2026-09/)

## Reflections
I would put the first checkpoint on `output_1` at `[1, 0]`. It moves from `7` to `8`, with just one value outside the tolerance. Inspecting only the first element can miss that response.

## A question to consider
In `output_1`, 5 of 6 positions stayed within tolerance. Compare one of those with a changed position. Which input indices could each depend on?
