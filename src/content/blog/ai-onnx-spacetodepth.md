---
title: "SpaceToDepth in ONNX — a one-element change, input shape [2, 2, 6, 6]"
description: "Trace SpaceToDepth on fixture test_spacetodepth at opset 13. Change one element, hold the other feeds fixed and count the output values that move beyond tolerance."
pubDate: 2026-09-11
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["AI Engineering", "ONNX", "Model Testing"]
featured: false
draft: false
summaryZh: "在 ONNX 13 号算子集中观察空间位置转为通道。固定 test_spacetodepth 的形状与其他输入，改动一个元素，并逐项统计输出差异。"
---

A change moves into the channel axis according to the block layout.

At flat index 72 in `x`, change `0.9767611` to `1.976761`. One value changes in `y`.

## Inputs and operator settings
| Input | Type | Shape | First values |
|---|---|---|---|
| `x` | `float32` | `[2, 2, 6, 6]` | `0.5488135, 0.7151893, 0.6027634, 0.5448832` |

Explicit node attributes are `{"blocksize": 2}`.

## Run the experiment
```shell
python -m pip install onnx==1.18.0 numpy==2.2.6 protobuf==5.29.5
```

```python
from onnx_lab import probe

probe("test_spacetodepth", 72)
```

## What changed in the output

```text
x[flat 72]: 0.9767611 -> 1.976761
y: [2, 8, 3, 3] -> [2, 8, 3, 3]
changed = 1
first [1, 0, 0, 0]: 0.9767611 -> 1.976761
```

## Try a different input position

```python
probe("test_spacetodepth", 0)
```

```text
x[flat 0]: 0.5488135 -> 1.548814
y: [2, 8, 3, 3] -> [2, 8, 3, 3]
changed = 1
first [0, 0, 0, 0]: 0.5488135 -> 1.548814
```

## Sources and further reading
- [2025-05-12 · ONNX 1.18.0 · test_spacetodepth](https://github.com/onnx/onnx/tree/v1.18.0/onnx/backend/test/data/node/test_spacetodepth)
- [2025-05-12 · ONNX 1.18.0](https://github.com/onnx/onnx/releases/tag/v1.18.0)
- [SpaceToDepth in ONNX — a one-element change](/blog/ai-onnx-spacetodepth-example/)
- [2026-09 tutorial archive](/blog/month/2026-09/)

## Reflections

Both `SpaceToDepth` runs report one change. Editing flat index 72 moves the output at `[1, 0, 0, 0]` from `0.9767611` to `1.976761`. Editing 0 changes `[0, 0, 0, 0]` from `0.5488135` to `1.548814`. A count alone would miss a misplaced value.

## A question to consider

If the two results in `test_spacetodepth` were swapped, what would a count-only test miss? How would you check both `[1, 0, 0, 0]` and `[0, 0, 0, 0]`?
