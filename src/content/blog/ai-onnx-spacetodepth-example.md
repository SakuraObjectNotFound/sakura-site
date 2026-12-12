---
title: "SpaceToDepth in ONNX — a one-element change"
description: "Trace SpaceToDepth on fixture test_spacetodepth_example at opset 13. Change one element, hold the other feeds fixed and count the output values that move beyond tolerance."
pubDate: 2026-03-09
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["AI Engineering", "ONNX", "Model Testing"]
featured: false
draft: false
summaryZh: "在 ONNX 13 号算子集中观察空间位置转为通道。固定 test_spacetodepth_example 的形状与其他输入，改动一个元素，并逐项统计输出差异。"
---

A change moves into the channel axis according to the block layout.

At flat index 12 in `x`, change `3` to `4`. One value changes in `y`.

## Inputs and operator settings
| Input | Type | Shape | First values |
|---|---|---|---|
| `x` | `float32` | `[1, 1, 4, 6]` | `0, 6, 1, 7` |

Explicit node attributes are `{"blocksize": 2}`.

## Run the experiment
```shell
python -m pip install onnx==1.18.0 numpy==2.2.6 protobuf==5.29.5
```

```python
from onnx_lab import probe

probe("test_spacetodepth_example", 12)
```

## What changed in the output

```text
x[flat 12]: 3 -> 4
y: [1, 4, 2, 3] -> [1, 4, 2, 3]
changed = 1
first [0, 0, 1, 0]: 3 -> 4
```

## Sources and further reading
- [2025-05-12 · ONNX 1.18.0 · test_spacetodepth_example](https://github.com/onnx/onnx/tree/v1.18.0/onnx/backend/test/data/node/test_spacetodepth_example)
- [2025-05-12 · ONNX 1.18.0](https://github.com/onnx/onnx/releases/tag/v1.18.0)
- [2026-03 tutorial archive](/blog/month/2026-03/)

## Reflections
I would put the first checkpoint on `y` at `[0, 0, 1, 0]`. It moves from `3` to `4`, with just one value outside the tolerance. Inspecting only the first element can miss that response.

## A question to consider
In `y`, 23 of 24 positions stayed within tolerance. Compare one of those with a changed position. Which input indices could each depend on?
