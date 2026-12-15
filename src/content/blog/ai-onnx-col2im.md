---
title: "Col2Im in ONNX — a one-element change"
description: "Just one footprint at the output clears the tolerance. Hold the other inputs fixed in test_col2im (opset 18) while flat index 12 of input goes from 13 to 14."
pubDate: 2026-04-08
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["AI Engineering", "ONNX", "Model Testing"]
featured: false
draft: false
summaryZh: "输出端只留下一枚超过容差的脚印。在 ONNX Col2Im 的 test_col2im 样例里，input 展平后下标 12 处的值从 13 改为 14，其余输入不动。"
---

Overlapping blocks can contribute to the same output pixel.

At flat index 12 in `input`, change `13` to `14`. One value changes in `output`.

## Inputs and operator settings
| Input | Type | Shape | First values |
|---|---|---|---|
| `input` | `float32` | `[1, 5, 5]` | `1, 6, 11, 16` |
| `image_shape` | `int64` | `[2]` | `5, 5` |
| `block_shape` | `int64` | `[2]` | `1, 5` |

This node uses default attributes.

## Run the experiment
```shell
python -m pip install onnx==1.18.0 numpy==2.2.6 protobuf==5.29.5
```

```python
from onnx_lab import probe

probe("test_col2im", 12)
```

## What changed in the output

```text
input[flat 12]: 13 -> 14
output: [1, 1, 5, 5] -> [1, 1, 5, 5]
changed = 1
first [0, 0, 2, 2]: 13 -> 14
```

## Try a different input position

```python
probe("test_col2im", 0)
```

```text
input[flat 0]: 1 -> 2
output: [1, 1, 5, 5] -> [1, 1, 5, 5]
changed = 1
first [0, 0, 0, 0]: 1 -> 2
```

## Sources and further reading
- [2025-05-12 · ONNX 1.18.0 · test_col2im](https://github.com/onnx/onnx/tree/v1.18.0/onnx/backend/test/data/node/test_col2im)
- [2025-05-12 · ONNX 1.18.0](https://github.com/onnx/onnx/releases/tag/v1.18.0)
- [2026-04 tutorial archive](/blog/month/2026-04/)

## Reflections

Both `Col2Im` runs report one change. Editing flat index 12 moves the output at `[0, 0, 2, 2]` from `13` to `14`. Editing 0 changes `[0, 0, 0, 0]` from `1` to `2`. A count alone would miss a misplaced value.

## A question to consider

If the two results in `test_col2im` were swapped, what would a count-only test miss? How would you check both `[0, 0, 2, 2]` and `[0, 0, 0, 0]`?
