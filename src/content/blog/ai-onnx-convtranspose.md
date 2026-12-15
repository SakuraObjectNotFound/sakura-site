---
title: "ConvTranspose in ONNX — a one-element change"
description: "Hold the other inputs fixed in test_convtranspose (opset 22) while flat index 4 of X goes from 4 to 5. One edit in the log, 18 changed output values on the tally."
pubDate: 2026-03-25
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["AI Engineering", "ONNX", "Model Testing"]
featured: false
draft: false
summaryZh: "在 ONNX ConvTranspose 的 test_convtranspose 样例里，X 展平后下标 4 处的值从 4 改为 5，其余输入不动。输入端只改一笔，输出端的清单却有 18 行变化要记。"
---

One input position distributes contributions across the output kernel footprint.

At flat index 4 in `X`, change `4` to `5`. 18 values change in `Y`.

## Inputs and operator settings
| Input | Type | Shape | First values |
|---|---|---|---|
| `X` | `float32` | `[1, 1, 3, 3]` | `0, 1, 2, 3` |
| `W` | `float32` | `[1, 2, 3, 3]` | `1, 1, 1, 1` |

This node uses default attributes.

## Run the experiment
```shell
python -m pip install onnx==1.18.0 numpy==2.2.6 protobuf==5.29.5
```

```python
from onnx_lab import probe

probe("test_convtranspose", 4)
```

## What changed in the output

```text
X[flat 4]: 4 -> 5
Y: [1, 2, 5, 5] -> [1, 2, 5, 5]
changed = 18
first [0, 0, 1, 1]: 8 -> 9
```

## Try a different input position

```python
probe("test_convtranspose", 0)
```

```text
X[flat 0]: 0 -> 1
Y: [1, 2, 5, 5] -> [1, 2, 5, 5]
changed = 18
first [0, 0, 0, 0]: 0 -> 1
```

## Sources and further reading
- [2025-05-12 · ONNX 1.18.0 · test_convtranspose](https://github.com/onnx/onnx/tree/v1.18.0/onnx/backend/test/data/node/test_convtranspose)
- [2025-05-12 · ONNX 1.18.0](https://github.com/onnx/onnx/releases/tag/v1.18.0)
- [ConvTranspose in ONNX — 3d](/blog/ai-onnx-convtranspose-3d/)
- [2026-03 tutorial archive](/blog/month/2026-03/)

## Reflections

I changed flat indices 4 and 0 of `X` in separate `ConvTranspose` runs. Each run changed 18 entries in `Y`. The first reported coordinates were `[0, 0, 1, 1]` and `[0, 0, 0, 0]`. I would print both full `positions` arrays and intersect them to find outputs affected by both edits.

## A question to consider

In `test_convtranspose`, can `first` tell you how much the two sets of 18 positions overlap? Which indices would you retain?
