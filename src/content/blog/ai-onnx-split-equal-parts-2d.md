---
title: "Split in ONNX — equal parts 2d"
description: "Just one footprint at the output clears the tolerance. In test_split_equal_parts_2d (opset 18), flat index 6 of input goes from 7 to 8."
pubDate: 2026-06-27
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["AI Engineering", "ONNX", "Model Testing"]
featured: false
draft: false
summaryZh: "输出端只留下一枚超过容差的脚印。ONNX Split（opset 18，test_split_equal_parts_2d）中，input 展平后下标 6 处的值从 7 改为 8。"
---

The split boundaries identify the output that receives a particular input coordinate.

At flat index 6 in `input`, change `7` to `8`. One value changes in `output_1`. All values in `output_2` stay within tolerance.

## Inputs and operator settings
| Input | Type | Shape | First values |
|---|---|---|---|
| `input` | `float32` | `[2, 6]` | `1, 2, 3, 4` |

Explicit node attributes are `{"axis": 1, "num_outputs": 2}`.

## Run the experiment
```shell
python -m pip install onnx==1.18.0 numpy==2.2.6 protobuf==5.29.5
```

```python
from onnx_lab import probe

probe("test_split_equal_parts_2d", 6)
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

## Try a different input position

```python
probe("test_split_equal_parts_2d", 0)
```

```text
input[flat 0]: 1 -> 2
output_1: [2, 3] -> [2, 3]
changed = 1
first [0, 0]: 1 -> 2
output_2: [2, 3] -> [2, 3]
changed = 0
```

## Sources and further reading
- [2025-05-12 · ONNX 1.18.0 · test_split_equal_parts_2d](https://github.com/onnx/onnx/tree/v1.18.0/onnx/backend/test/data/node/test_split_equal_parts_2d)
- [2025-05-12 · ONNX 1.18.0](https://github.com/onnx/onnx/releases/tag/v1.18.0)
- [Split in ONNX — equal parts 1d opset18](/blog/ai-onnx-split-equal-parts-1d-opset18/)
- [2026-06 tutorial archive](/blog/month/2026-06/)

## Reflections

Both `Split` runs report one change. Editing flat index 6 moves the output at `[1, 0]` from `7` to `8`. Editing 0 changes `[0, 0]` from `1` to `2`. A count alone would miss a misplaced value.

Compare this run with [`test_split_equal_parts_2d_opset13`](/blog/ai-onnx-split-equal-parts-2d-opset13/). Start with `num_outputs` (`2` here, omitted there). Check shapes separately from values to see where the setting makes a difference.

## A question to consider

If the two results in `test_split_equal_parts_2d` were swapped, what would a count-only test miss? How would you check both `[1, 0]` and `[0, 0]`?
