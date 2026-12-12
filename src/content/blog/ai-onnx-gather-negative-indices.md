---
title: "Gather in ONNX — negative indices"
description: "Trace Gather on fixture test_gather_negative_indices at opset 13. Change one element, hold the other feeds fixed and count the output values that move beyond tolerance."
pubDate: 2026-03-07
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["AI Engineering", "ONNX", "Model Testing"]
featured: false
draft: false
summaryZh: "在 ONNX 13 号算子集中观察按索引取片。固定 test_gather_negative_indices 的形状与其他输入，改动一个元素，并逐项统计输出差异。"
---

A modified input position matters only if the index list references it.

At flat index 5 in `data`, change `5` to `6`. All values in `y` stay within tolerance.

## Inputs and operator settings
| Input | Type | Shape | First values |
|---|---|---|---|
| `data` | `float32` | `[10]` | `0, 1, 2, 3` |
| `indices` | `int64` | `[3]` | `0, -9, -10` |

Explicit node attributes are `{"axis": 0}`.

## Run the experiment
```shell
python -m pip install onnx==1.18.0 numpy==2.2.6 protobuf==5.29.5
```

```python
from onnx_lab import probe

probe("test_gather_negative_indices", 5)
```

## What changed in the output

```text
data[flat 5]: 5 -> 6
y: [3] -> [3]
changed = 0
```

## Sources and further reading
- [2025-05-12 · ONNX 1.18.0 · test_gather_negative_indices](https://github.com/onnx/onnx/tree/v1.18.0/onnx/backend/test/data/node/test_gather_negative_indices)
- [2025-05-12 · ONNX 1.18.0](https://github.com/onnx/onnx/releases/tag/v1.18.0)
- [2026-03 tutorial archive](/blog/month/2026-03/)

## Reflections
Changing `data` produced no difference above tolerance in `y`. I would move the probe or cross a value boundary before drawing a conclusion about sensitivity.

## A question to consider
None of the 3 values in `y` crossed the tolerance. Which input could distinguish a rounding effect from a change masked by the operator?
