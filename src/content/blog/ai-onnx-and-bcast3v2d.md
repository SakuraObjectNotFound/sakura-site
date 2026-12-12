---
title: "And in ONNX — bcast3v2d"
description: "Trace And on fixture test_and_bcast3v2d at opset 7. Change one element, hold the other feeds fixed and count the output values that move beyond tolerance."
pubDate: 2026-07-13
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["AI Engineering", "ONNX", "Model Testing"]
featured: false
draft: false
summaryZh: "在 ONNX 7 号算子集中观察逻辑与。固定 test_and_bcast3v2d 的形状与其他输入，改动一个元素，并逐项统计输出差异。"
---

The other input masks a change wherever its value is false.

At flat index 30 in `x`, change `True` to `False`. One value changes in `and`.

## Inputs and operator settings
| Input | Type | Shape | First values |
|---|---|---|---|
| `x` | `bool` | `[3, 4, 5]` | `False, False, True, False` |
| `y` | `bool` | `[4, 5]` | `False, False, True, True` |

This node uses default attributes.

## Run the experiment
```shell
python -m pip install onnx==1.18.0 numpy==2.2.6 protobuf==5.29.5
```

```python
from onnx_lab import probe

probe("test_and_bcast3v2d", 30)
```

## What changed in the output

```text
x[flat 30]: True -> False
and: [3, 4, 5] -> [3, 4, 5]
changed = 1
first [1, 2, 0]: True -> False
```

## Sources and further reading
- [2025-05-12 · ONNX 1.18.0 · test_and_bcast3v2d](https://github.com/onnx/onnx/tree/v1.18.0/onnx/backend/test/data/node/test_and_bcast3v2d)
- [2025-05-12 · ONNX 1.18.0](https://github.com/onnx/onnx/releases/tag/v1.18.0)
- [And in ONNX — 4d](/blog/ai-onnx-and4d/)
- [2026-07 tutorial archive](/blog/month/2026-07/)

## Reflections
I would put the first checkpoint on `and` at `[1, 2, 0]`. It moves from `True` to `False`, with just one value outside the tolerance. Inspecting only the first element can miss that response.

## A question to consider
In `and`, 59 of 60 positions stayed within tolerance. Compare one of those with a changed position. Which input indices could each depend on?
