---
title: "Split in ONNX — 2d uneven split opset18"
description: "Who moved? Take attendance and just one output position answers. Hold the other inputs fixed in test_split_2d_uneven_split_opset18 (opset 18) while flat index 8 of input goes from 9 to 10."
pubDate: 2026-11-27
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["AI Engineering", "ONNX", "Model Testing"]
featured: false
draft: false
summaryZh: "谁跟着变了？逐项点名，输出里只有一个位置应声。在 ONNX Split 的 test_split_2d_uneven_split_opset18 样例里，input 展平后下标 8 处的值从 9 改为 10，其余输入不动。"
---

The split boundaries identify the output that receives a particular input coordinate.

At flat index 8 in `input`, change `9` to `10`. One value changes in `output_1`. All values in `output_2` stay within tolerance. All values in `output_3` stay within tolerance.

## Inputs and operator settings
| Input | Type | Shape | First values |
|---|---|---|---|
| `input` | `float32` | `[2, 8]` | `1, 2, 3, 4` |

Explicit node attributes are `{"axis": 1, "num_outputs": 3}`.

## Run the experiment
```shell
python -m pip install onnx==1.18.0 numpy==2.2.6 protobuf==5.29.5
```

```python
from onnx_lab import probe

probe("test_split_2d_uneven_split_opset18", 8)
```

## What changed in the output

```text
input[flat 8]: 9 -> 10
output_1: [2, 3] -> [2, 3]
changed = 1
first [1, 0]: 9 -> 10
output_2: [2, 3] -> [2, 3]
changed = 0
output_3: [2, 2] -> [2, 2]
changed = 0
```

## Try a different input position

```python
probe("test_split_2d_uneven_split_opset18", 0)
```

```text
input[flat 0]: 1 -> 2
output_1: [2, 3] -> [2, 3]
changed = 1
first [0, 0]: 1 -> 2
output_2: [2, 3] -> [2, 3]
changed = 0
output_3: [2, 2] -> [2, 2]
changed = 0
```

## Sources and further reading
- [2025-05-12 · ONNX 1.18.0 · test_split_2d_uneven_split_opset18](https://github.com/onnx/onnx/tree/v1.18.0/onnx/backend/test/data/node/test_split_2d_uneven_split_opset18)
- [2025-05-12 · ONNX 1.18.0](https://github.com/onnx/onnx/releases/tag/v1.18.0)
- [Split in ONNX — equal parts 2d opset13](/blog/ai-onnx-split-equal-parts-2d-opset13/)
- [2026-11 tutorial archive](/blog/month/2026-11/)

## Reflections

Both `Split` runs report one change. Editing flat index 8 moves the output at `[1, 0]` from `9` to `10`. Editing 0 changes `[0, 0]` from `1` to `2`. A count alone would miss a misplaced value.

## A question to consider

If the two results in `test_split_2d_uneven_split_opset18` were swapped, what would a count-only test miss? How would you check both `[1, 0]` and `[0, 0]`?
