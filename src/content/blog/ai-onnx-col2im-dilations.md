---
title: "Col2Im in ONNX — dilations"
description: "Who moved? Take attendance and just one output position answers. Hold the other inputs fixed in test_col2im_dilations (opset 18) while flat index 10 of input goes from 3 to 4."
pubDate: 2026-04-26
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["AI Engineering", "ONNX", "Model Testing"]
featured: false
draft: false
summaryZh: "谁跟着变了？逐项点名，输出里只有一个位置应声。在 ONNX Col2Im 的 test_col2im_dilations 样例里，input 展平后下标 10 处的值从 3 改为 4，其余输入不动。"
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

## Try a different input position

```python
probe("test_col2im_dilations", 0)
```

```text
input[flat 0]: 1 -> 2
output: [1, 1, 6, 6] -> [1, 1, 6, 6]
changed = 1
first [0, 0, 0, 0]: 1 -> 2
```

## Sources and further reading
- [2025-05-12 · ONNX 1.18.0 · test_col2im_dilations](https://github.com/onnx/onnx/tree/v1.18.0/onnx/backend/test/data/node/test_col2im_dilations)
- [2025-05-12 · ONNX 1.18.0](https://github.com/onnx/onnx/releases/tag/v1.18.0)
- [Col2Im in ONNX — a one-element change](/blog/ai-onnx-col2im/)
- [2026-04 tutorial archive](/blog/month/2026-04/)

## Reflections

Both `Col2Im` runs report one change. Editing flat index 10 moves the output at `[0, 0, 1, 0]` from `8` to `9`. Editing 0 changes `[0, 0, 0, 0]` from `1` to `2`. A count alone would miss a misplaced value.

## A question to consider

If the two results in `test_col2im_dilations` were swapped, what would a count-only test miss? How would you check both `[0, 0, 1, 0]` and `[0, 0, 0, 0]`?
