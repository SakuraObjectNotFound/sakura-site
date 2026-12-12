---
title: "Xor in ONNX — 2d"
description: "Trace Xor on fixture test_xor2d at opset 7. Change one element, hold the other feeds fixed and count the output values that move beyond tolerance."
pubDate: 2026-11-06
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["AI Engineering", "ONNX", "Model Testing"]
featured: false
draft: false
summaryZh: "在 ONNX 7 号算子集中观察逻辑异或。固定 test_xor2d 的形状与其他输入，改动一个元素，并逐项统计输出差异。"
---

Flip one input bit and check the matching positions after broadcasting.

At flat index 6 in `x`, change `True` to `False`. One value changes in `xor`.

## Inputs and operator settings
| Input | Type | Shape | First values |
|---|---|---|---|
| `x` | `bool` | `[3, 4]` | `True, True, True, True` |
| `y` | `bool` | `[3, 4]` | `True, True, True, True` |

This node uses default attributes.

## Run the experiment
```shell
python -m pip install onnx==1.18.0 numpy==2.2.6 protobuf==5.29.5
```

```python
from onnx_lab import probe

probe("test_xor2d", 6)
```

## What changed in the output

```text
x[flat 6]: True -> False
xor: [3, 4] -> [3, 4]
changed = 1
first [1, 2]: False -> True
```

## Sources and further reading
- [2025-05-12 · ONNX 1.18.0 · test_xor2d](https://github.com/onnx/onnx/tree/v1.18.0/onnx/backend/test/data/node/test_xor2d)
- [2025-05-12 · ONNX 1.18.0](https://github.com/onnx/onnx/releases/tag/v1.18.0)
- [Xor in ONNX — bcast3v2d](/blog/ai-onnx-xor-bcast3v2d/)
- [2026-11 tutorial archive](/blog/month/2026-11/)

## Reflections
I would put the first checkpoint on `xor` at `[1, 2]`. It moves from `False` to `True`, with just one value outside the tolerance. Inspecting only the first element can miss that response.

## A question to consider
In `xor`, 11 of 12 positions stayed within tolerance. Compare one of those with a changed position. Which input indices could each depend on?
