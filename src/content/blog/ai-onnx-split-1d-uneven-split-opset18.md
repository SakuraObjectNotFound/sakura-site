---
title: "Split in ONNX — 1d uneven split opset18"
description: "Trace Split on fixture test_split_1d_uneven_split_opset18 at opset 18. Change one element, hold the other feeds fixed and count the output values that move beyond tolerance."
pubDate: 2026-07-04
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["AI Engineering", "ONNX", "Model Testing"]
featured: false
draft: false
summaryZh: "在 ONNX 18 号算子集中观察按轴拆分张量。固定 test_split_1d_uneven_split_opset18 的形状与其他输入，改动一个元素，并逐项统计输出差异。"
---

The split boundaries identify the output that receives a particular input coordinate.

At flat index 3 in `input`, change `4` to `5`. All values in `output_1` stay within tolerance. One value changes in `output_2`. All values in `output_3` stay within tolerance. All values in `output_4` stay within tolerance.

## Inputs and operator settings
| Input | Type | Shape | First values |
|---|---|---|---|
| `input` | `float32` | `[7]` | `1, 2, 3, 4` |

Explicit node attributes are `{"num_outputs": 4}`.

## Run the experiment
```shell
python -m pip install onnx==1.18.0 numpy==2.2.6 protobuf==5.29.5
```

```python
from onnx_lab import probe

probe("test_split_1d_uneven_split_opset18", 3)
```

## What changed in the output

```text
input[flat 3]: 4 -> 5
output_1: [2] -> [2]
changed = 0
output_2: [2] -> [2]
changed = 1
first [1]: 4 -> 5
output_3: [2] -> [2]
changed = 0
output_4: [1] -> [1]
changed = 0
```

## Sources and further reading
- [2025-05-12 · ONNX 1.18.0 · test_split_1d_uneven_split_opset18](https://github.com/onnx/onnx/tree/v1.18.0/onnx/backend/test/data/node/test_split_1d_uneven_split_opset18)
- [2025-05-12 · ONNX 1.18.0](https://github.com/onnx/onnx/releases/tag/v1.18.0)
- [Split in ONNX — equal parts 2d](/blog/ai-onnx-split-equal-parts-2d/)
- [2026-07 tutorial archive](/blog/month/2026-07/)

## Reflections
Changing `input` produced no difference above tolerance in `output_1`. I would move the probe or cross a value boundary before drawing a conclusion about sensitivity.

## A question to consider
None of the 2 values in `output_1` crossed the tolerance. Which input could distinguish a rounding effect from a change masked by the operator?
