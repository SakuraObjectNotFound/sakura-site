---
title: "Xor in ONNX — bcast4v4d"
description: "Trace Xor on fixture test_xor_bcast4v4d at opset 7. Change one element, hold the other feeds fixed and count the output values that move beyond tolerance."
pubDate: 2026-06-04
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["AI Engineering", "ONNX", "Model Testing"]
featured: false
draft: false
summaryZh: "在 ONNX 7 号算子集中观察逻辑异或。固定 test_xor_bcast4v4d 的形状与其他输入，改动一个元素，并逐项统计输出差异。"
---

Flip one input bit and check the matching positions after broadcasting.

At flat index 12 in `x`, change `False` to `True`. 15 values change in `xor`.

## Inputs and operator settings
| Input | Type | Shape | First values |
|---|---|---|---|
| `x` | `bool` | `[1, 4, 1, 6]` | `False, True, False, True` |
| `y` | `bool` | `[3, 1, 5, 6]` | `False, True, True, True` |

This node uses default attributes.

## Run the experiment
```shell
python -m pip install onnx==1.18.0 numpy==2.2.6 protobuf==5.29.5
```

```python
from onnx_lab import probe

probe("test_xor_bcast4v4d", 12)
```

## What changed in the output

```text
x[flat 12]: False -> True
xor: [3, 4, 5, 6] -> [3, 4, 5, 6]
changed = 15
first [0, 2, 0, 0]: False -> True
```

## Try a different input position

```python
probe("test_xor_bcast4v4d", 0)
```

```text
x[flat 0]: False -> True
xor: [3, 4, 5, 6] -> [3, 4, 5, 6]
changed = 15
first [0, 0, 0, 0]: False -> True
```

## Sources and further reading
- [2025-05-12 · ONNX 1.18.0 · test_xor_bcast4v4d](https://github.com/onnx/onnx/tree/v1.18.0/onnx/backend/test/data/node/test_xor_bcast4v4d)
- [2025-05-12 · ONNX 1.18.0](https://github.com/onnx/onnx/releases/tag/v1.18.0)
- [Xor in ONNX — bcast3v1d](/blog/ai-onnx-xor-bcast3v1d/)
- [2026-06 tutorial archive](/blog/month/2026-06/)

## Reflections

I changed flat indices 12 and 0 of `x` in separate `Xor` runs. Each run changed 15 entries in `xor`. The first reported coordinates were `[0, 2, 0, 0]` and `[0, 0, 0, 0]`. I would print both full `positions` arrays and intersect them to find outputs affected by both edits.

## A question to consider

In `test_xor_bcast4v4d`, can `first` tell you how much the two sets of 15 positions overlap? Which indices would you retain?
