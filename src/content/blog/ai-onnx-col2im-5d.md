---
title: "Col2Im in ONNX — 5d"
description: "Hold the other inputs fixed in test_col2im_5d (opset 18) while flat index 60 of input goes from 61 to 62. Who moved? Take attendance and just one output position answers."
pubDate: 2026-11-12
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["AI Engineering", "ONNX", "Model Testing"]
featured: false
draft: false
summaryZh: "在 ONNX Col2Im 的 test_col2im_5d 样例里，input 展平后下标 60 处的值从 61 改为 62，其余输入不动。谁跟着变了？逐项点名，输出里只有一个位置应声。"
---

Overlapping blocks can contribute to the same output pixel.

At flat index 60 in `input`, change `61` to `62`. One value changes in `output`.

## Inputs and operator settings
| Input | Type | Shape | First values |
|---|---|---|---|
| `input` | `float32` | `[1, 10, 12]` | `1, 6, 11, 16` |
| `image_shape` | `int64` | `[3]` | `3, 4, 5` |
| `block_shape` | `int64` | `[3]` | `1, 1, 5` |

This node uses default attributes.

## Run the experiment
```shell
python -m pip install onnx==1.18.0 numpy==2.2.6 protobuf==5.29.5
```

```python
from onnx_lab import probe

probe("test_col2im_5d", 60)
```

## What changed in the output

```text
input[flat 60]: 61 -> 62
output: [1, 2, 3, 4, 5] -> [1, 2, 3, 4, 5]
changed = 1
first [0, 1, 0, 0, 0]: 61 -> 62
```

## Try a different input position

```python
probe("test_col2im_5d", 0)
```

```text
input[flat 0]: 1 -> 2
output: [1, 2, 3, 4, 5] -> [1, 2, 3, 4, 5]
changed = 1
first [0, 0, 0, 0, 0]: 1 -> 2
```

## Sources and further reading
- [2025-05-12 · ONNX 1.18.0 · test_col2im_5d](https://github.com/onnx/onnx/tree/v1.18.0/onnx/backend/test/data/node/test_col2im_5d)
- [2025-05-12 · ONNX 1.18.0](https://github.com/onnx/onnx/releases/tag/v1.18.0)
- [Col2Im in ONNX — strides](/blog/ai-onnx-col2im-strides/)
- [2026-11 tutorial archive](/blog/month/2026-11/)

## Reflections

Both `Col2Im` runs report one change. Editing flat index 60 moves the output at `[0, 1, 0, 0, 0]` from `61` to `62`. Editing 0 changes `[0, 0, 0, 0, 0]` from `1` to `2`. A count alone would miss a misplaced value.

## A question to consider

If the two results in `test_col2im_5d` were swapped, what would a count-only test miss? How would you check both `[0, 1, 0, 0, 0]` and `[0, 0, 0, 0, 0]`?
