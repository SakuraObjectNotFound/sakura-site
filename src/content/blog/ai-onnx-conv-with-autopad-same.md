---
title: "Conv in ONNX — with autopad same"
description: "Trace Conv on fixture test_conv_with_autopad_same at opset 22. Change one element, hold the other feeds fixed and count the output values that move beyond tolerance."
pubDate: 2026-04-25
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["AI Engineering", "ONNX", "Model Testing"]
featured: false
draft: false
summaryZh: "在 ONNX 22 号算子集中观察卷积窗口。固定 test_conv_with_autopad_same 的形状与其他输入，改动一个元素，并逐项统计输出差异。"
---

One input location can contribute to several output receptive fields.

At flat index 12 in `x`, change `12` to `13`. One value changes in `y`.

## Inputs and operator settings
| Input | Type | Shape | First values |
|---|---|---|---|
| `x` | `float32` | `[1, 1, 5, 5]` | `0, 1, 2, 3` |
| `W` | `float32` | `[1, 1, 3, 3]` | `1, 1, 1, 1` |

Explicit node attributes are `{"auto_pad": "SAME_LOWER", "kernel_shape": [3, 3], "strides": [2, 2]}`.

## Run the experiment
```shell
python -m pip install onnx==1.18.0 numpy==2.2.6 protobuf==5.29.5
```

```python
from onnx_lab import probe

probe("test_conv_with_autopad_same", 12)
```

## What changed in the output

```text
x[flat 12]: 12 -> 13
y: [1, 1, 3, 3] -> [1, 1, 3, 3]
changed = 1
first [0, 0, 1, 1]: 108 -> 109
```

## Try a different input position

```python
probe("test_conv_with_autopad_same", 0)
```

```text
x[flat 0]: 0 -> 1
y: [1, 1, 3, 3] -> [1, 1, 3, 3]
changed = 1
first [0, 0, 0, 0]: 12 -> 13
```

## Sources and further reading
- [2025-05-12 · ONNX 1.18.0 · test_conv_with_autopad_same](https://github.com/onnx/onnx/tree/v1.18.0/onnx/backend/test/data/node/test_conv_with_autopad_same)
- [2025-05-12 · ONNX 1.18.0](https://github.com/onnx/onnx/releases/tag/v1.18.0)
- [2026-04 tutorial archive](/blog/month/2026-04/)

## Reflections

Both `Conv` runs report one change. Editing flat index 12 moves the output at `[0, 0, 1, 1]` from `108` to `109`. Editing 0 changes `[0, 0, 0, 0]` from `12` to `13`. A count alone would miss a misplaced value.

## A question to consider

If the two results in `test_conv_with_autopad_same` were swapped, what would a count-only test miss? How would you check both `[0, 0, 1, 1]` and `[0, 0, 0, 0]`?
