---
title: "Pad in ONNX — constant pad negative axes"
description: "Trace Pad on fixture test_constant_pad_negative_axes at opset 23. Change one element, hold the other feeds fixed and count the output values that move beyond tolerance."
pubDate: 2026-10-27
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["AI Engineering", "ONNX", "Model Testing"]
featured: false
draft: false
summaryZh: "在 ONNX 23 号算子集中观察边界填充。固定 test_constant_pad_negative_axes 的形状与其他输入，改动一个元素，并逐项统计输出差异。"
---

The padding mode determines whether edge values are copied, reflected or replaced by a constant.

At flat index 30 in `x`, change `0.1549474` to `1.154947`. One value changes in `y`.

## Inputs and operator settings
| Input | Type | Shape | First values |
|---|---|---|---|
| `x` | `float32` | `[1, 3, 4, 5]` | `1.764052, 0.4001572, 0.978738, 2.240893` |
| `pads` | `int64` | `[4]` | `0, 3, 0, 4` |
| `value` | `float32` | `[]` | `1.2` |
| `axes` | `int64` | `[2]` | `-3, -1` |

Explicit node attributes are `{"mode": "constant"}`.

## Run the experiment
```shell
python -m pip install onnx==1.18.0 numpy==2.2.6 protobuf==5.29.5
```

```python
from onnx_lab import probe

probe("test_constant_pad_negative_axes", 30)
```

## What changed in the output

```text
x[flat 30]: 0.1549474 -> 1.154947
y: [1, 3, 4, 12] -> [1, 3, 4, 12]
changed = 1
first [0, 1, 2, 3]: 0.1549474 -> 1.154947
```

## Try a different input position

```python
probe("test_constant_pad_negative_axes", 0)
```

```text
x[flat 0]: 1.764052 -> 2.764052
y: [1, 3, 4, 12] -> [1, 3, 4, 12]
changed = 1
first [0, 0, 0, 3]: 1.764052 -> 2.764052
```

## Sources and further reading
- [2025-05-12 · ONNX 1.18.0 · test_constant_pad_negative_axes](https://github.com/onnx/onnx/tree/v1.18.0/onnx/backend/test/data/node/test_constant_pad_negative_axes)
- [2025-05-12 · ONNX 1.18.0](https://github.com/onnx/onnx/releases/tag/v1.18.0)
- [Pad in ONNX — edge pad](/blog/ai-onnx-edge-pad/)
- [2026-10 tutorial archive](/blog/month/2026-10/)

## Reflections

Both `Pad` runs report one change. Editing flat index 30 moves the output at `[0, 1, 2, 3]` from `0.1549474` to `1.154947`. Editing 0 changes `[0, 0, 0, 3]` from `1.764052` to `2.764052`. A count alone would miss a misplaced value.

I would compare the first runs of `test_constant_pad_negative_axes` and [`test_constant_pad_axes`](/blog/ai-onnx-constant-pad-axes/). If you kept just the output shape and the change count, could you identify which fixture you ran?

## A question to consider

If the two results in `test_constant_pad_negative_axes` were swapped, what would a count-only test miss? How would you check both `[0, 1, 2, 3]` and `[0, 0, 0, 3]`?
