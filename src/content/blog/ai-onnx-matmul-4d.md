---
title: "MatMul in ONNX — 4d"
description: "One edit in the log, 3 changed output values on the tally. In test_matmul_4d (opset 13), flat index 12 of a goes from 1.488252 to 2.488252."
pubDate: 2026-06-06
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["AI Engineering", "ONNX", "Model Testing"]
featured: false
draft: false
summaryZh: "输入端只改一笔，输出端的清单却有 3 行变化要记。ONNX MatMul（opset 13，test_matmul_4d）中，a 展平后下标 12 处的值从 1.488252 改为 2.488252。"
---

A change in one input row can propagate across several output columns.

At flat index 12 in `a`, change `1.488252` to `2.488252`. 3 values change in `c`.

## Inputs and operator settings
| Input | Type | Shape | First values |
|---|---|---|---|
| `a` | `float32` | `[1, 2, 3, 4]` | `1.139401, -1.234826, 0.4023416, -0.6848101` |
| `b` | `float32` | `[1, 2, 4, 3]` | `0.01050002, 1.785871, 0.1269121, 0.4019894` |

This node uses default attributes.

## Run the experiment
```shell
python -m pip install onnx==1.18.0 numpy==2.2.6 protobuf==5.29.5
```

```python
from onnx_lab import probe

probe("test_matmul_4d", 12)
```

## What changed in the output

```text
a[flat 12]: 1.488252 -> 2.488252
c: [1, 2, 3, 3] -> [1, 2, 3, 3]
changed = 3
first [0, 1, 0, 0]: 4.291556 -> 6.214498
```

## Try a different input position

```python
probe("test_matmul_4d", 0)
```

```text
a[flat 0]: 1.139401 -> 2.139401
c: [1, 2, 3, 3] -> [1, 2, 3, 3]
changed = 3
first [0, 0, 0, 0]: -2.326604 -> -2.316103
```

## Sources and further reading
- [2025-05-12 · ONNX 1.18.0 · test_matmul_4d](https://github.com/onnx/onnx/tree/v1.18.0/onnx/backend/test/data/node/test_matmul_4d)
- [2025-05-12 · ONNX 1.18.0](https://github.com/onnx/onnx/releases/tag/v1.18.0)
- [2026-06 tutorial archive](/blog/month/2026-06/)

## Reflections

I changed flat indices 12 and 0 of `a` in separate `MatMul` runs. Each run changed 3 entries in `c`. The first reported coordinates were `[0, 1, 0, 0]` and `[0, 0, 0, 0]`. I would print both full `positions` arrays and intersect them to find outputs affected by both edits.

## A question to consider

In `test_matmul_4d`, can `first` tell you how much the two sets of 3 positions overlap? Which indices would you retain?
