---
title: "Gather in ONNX — 0"
description: "Trace Gather on fixture test_gather_0 at opset 13. Change one element, hold the other feeds fixed and count the output values that move beyond tolerance."
pubDate: 2026-11-10
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["AI Engineering", "ONNX", "Model Testing"]
featured: false
draft: false
summaryZh: "在 ONNX 13 号算子集中观察按索引取片。固定 test_gather_0 的形状与其他输入，改动一个元素，并逐项统计输出差异。"
---

A modified input position matters only if the index list references it.

At flat index 60 in `data`, change `-0.6724604` to `0.3275396`. All values in `y` stay within tolerance.

## Inputs and operator settings
| Input | Type | Shape | First values |
|---|---|---|---|
| `data` | `float32` | `[5, 4, 3, 2]` | `1.764052, 0.4001572, 0.978738, 2.240893` |
| `indices` | `int64` | `[3]` | `0, 1, 3` |

Explicit node attributes are `{"axis": 0}`.

## Run the experiment
```shell
python -m pip install onnx==1.18.0 numpy==2.2.6 protobuf==5.29.5
```

```python
from onnx_lab import probe

probe("test_gather_0", 60)
```

## What changed in the output

```text
data[flat 60]: -0.6724604 -> 0.3275396
y: [3, 4, 3, 2] -> [3, 4, 3, 2]
changed = 0
```

## Sources and further reading
- [2025-05-12 · ONNX 1.18.0 · test_gather_0](https://github.com/onnx/onnx/tree/v1.18.0/onnx/backend/test/data/node/test_gather_0)
- [2025-05-12 · ONNX 1.18.0](https://github.com/onnx/onnx/releases/tag/v1.18.0)
- [Gather in ONNX — 2d indices](/blog/ai-onnx-gather-2d-indices/)
- [2026-11 tutorial archive](/blog/month/2026-11/)

## Reflections
Changing `data` produced no difference above tolerance in `y`. I would move the probe or cross a value boundary before drawing a conclusion about sensitivity.

## A question to consider
None of the 72 values in `y` crossed the tolerance. Which input could distinguish a rounding effect from a change masked by the operator?
