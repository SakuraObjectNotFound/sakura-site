---
title: "Split in ONNX — equal parts 1d opset13"
description: "Trace Split on fixture test_split_equal_parts_1d_opset13 at opset 13. Change one element, hold the other feeds fixed and count the output values that move beyond tolerance."
pubDate: 2026-12-01
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["AI Engineering", "ONNX", "Model Testing"]
featured: false
draft: false
summaryZh: "在 ONNX 13 号算子集中观察按轴拆分张量。固定 test_split_equal_parts_1d_opset13 的形状与其他输入，改动一个元素，并逐项统计输出差异。"
---

The split boundaries identify the output that receives a particular input coordinate.

At flat index 3 in `input`, change `4` to `5`. All values in `output_1` stay within tolerance. One value changes in `output_2`. All values in `output_3` stay within tolerance.

## Inputs and operator settings
| Input | Type | Shape | First values |
|---|---|---|---|
| `input` | `float32` | `[6]` | `1, 2, 3, 4` |

Explicit node attributes are `{"axis": 0}`.

## Run the experiment
```shell
python -m pip install onnx==1.18.0 numpy==2.2.6 protobuf==5.29.5
```

```python
from onnx_lab import probe

probe("test_split_equal_parts_1d_opset13", 3)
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
```

## Try a different input position

```python
probe("test_split_equal_parts_1d_opset13", 0)
```

```text
input[flat 0]: 1 -> 2
output_1: [2] -> [2]
changed = 1
first [0]: 1 -> 2
output_2: [2] -> [2]
changed = 0
output_3: [2] -> [2]
changed = 0
```

## Sources and further reading
- [2025-05-12 · ONNX 1.18.0 · test_split_equal_parts_1d_opset13](https://github.com/onnx/onnx/tree/v1.18.0/onnx/backend/test/data/node/test_split_equal_parts_1d_opset13)
- [2025-05-12 · ONNX 1.18.0](https://github.com/onnx/onnx/releases/tag/v1.18.0)
- [Split in ONNX — 2d uneven split opset18](/blog/ai-onnx-split-2d-uneven-split-opset18/)
- [2026-12 tutorial archive](/blog/month/2026-12/)

## Reflections

Each run starts from the original `Split` fixture. Perturbing `input` at flat index 3 (`4` to `5`) changes 0 entries in `output_1`, compared with 1 at index 0 (`1` to `2`). Both the location and the value at that location can matter. I would isolate them in a third run.

Compare this run with [`test_split_equal_parts_1d_opset18`](/blog/ai-onnx-split-equal-parts-1d-opset18/). Start with `num_outputs` (omitted here, `3` there). Check shapes separately from values to see where the setting makes a difference.

## A question to consider

In `test_split_equal_parts_1d_opset13`, use the same starting value at indices 3 and 0 and repeat both runs. Would the counts follow the values or the positions?
