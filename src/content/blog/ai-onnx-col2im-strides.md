---
title: "Col2Im in ONNX — strides"
description: "Trace Col2Im on fixture test_col2im_strides at opset 18. Change one element, hold the other feeds fixed and count the output values that move beyond tolerance."
pubDate: 2026-10-27
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["AI Engineering", "ONNX", "Model Testing"]
featured: false
draft: false
summaryZh: "在 ONNX 18 号算子集中观察将列块还原到图像。固定 test_col2im_strides 的形状与其他输入，改动一个元素，并逐项统计输出差异。"
---

Overlapping blocks can contribute to the same output pixel.

At flat index 18 in `input`, change `0` to `1`. One value changes in `output`.

## Inputs and operator settings
| Input | Type | Shape | First values |
|---|---|---|---|
| `input` | `float32` | `[1, 9, 4]` | `0, 0, 0, 0` |
| `image_shape` | `int64` | `[2]` | `5, 5` |
| `block_shape` | `int64` | `[2]` | `3, 3` |

Explicit node attributes are `{"strides": [2, 2]}`.

## Run the experiment
```shell
python -m pip install onnx==1.18.0 numpy==2.2.6 protobuf==5.29.5
```

```python
from onnx_lab import probe

probe("test_col2im_strides", 18)
```

## What changed in the output

```text
input[flat 18]: 0 -> 1
output: [1, 1, 5, 5] -> [1, 1, 5, 5]
changed = 1
first [0, 0, 3, 1]: 0 -> 1
```

## Try a different input position

```python
probe("test_col2im_strides", 0)
```

```text
input[flat 0]: 0 -> 1
output: [1, 1, 5, 5] -> [1, 1, 5, 5]
changed = 1
first [0, 0, 0, 0]: 0 -> 1
```

## Sources and further reading
- [2025-05-12 · ONNX 1.18.0 · test_col2im_strides](https://github.com/onnx/onnx/tree/v1.18.0/onnx/backend/test/data/node/test_col2im_strides)
- [2025-05-12 · ONNX 1.18.0](https://github.com/onnx/onnx/releases/tag/v1.18.0)
- [Col2Im in ONNX — pads](/blog/ai-onnx-col2im-pads/)
- [2026-10 tutorial archive](/blog/month/2026-10/)

## Reflections

Both `Col2Im` runs report one change. Editing flat index 18 moves the output at `[0, 0, 3, 1]` from `0` to `1`. Editing 0 changes `[0, 0, 0, 0]` from `0` to `1`. A count alone would miss a misplaced value.

## A question to consider

If the two results in `test_col2im_strides` were swapped, what would a count-only test miss? How would you check both `[0, 0, 3, 1]` and `[0, 0, 0, 0]`?
