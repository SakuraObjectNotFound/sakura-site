---
title: "Max in ONNX — int32"
description: "Trace Max on fixture test_max_int32 at opset 13. Change one element, hold the other feeds fixed and count the output values that move beyond tolerance."
pubDate: 2026-07-20
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["AI Engineering", "ONNX", "Model Testing"]
featured: false
draft: false
summaryZh: "在 ONNX 13 号算子集中观察逐元素最大值。固定 test_max_int32 的形状与其他输入，改动一个元素，并逐项统计输出差异。"
---

Changing a losing operand can leave the winning value untouched.

At flat index 1 in `data_0`, change `2` to `3`. All values in `result` stay within tolerance.

## Inputs and operator settings
| Input | Type | Shape | First values |
|---|---|---|---|
| `data_0` | `int32` | `[3]` | `3, 2, 1` |
| `data_1` | `int32` | `[3]` | `1, 4, 4` |

This node uses default attributes.

## Run the experiment
```shell
python -m pip install onnx==1.18.0 numpy==2.2.6 protobuf==5.29.5
```

```python
from onnx_lab import probe

probe("test_max_int32", 1)
```

## What changed in the output

```text
data_0[flat 1]: 2 -> 3
result: [3] -> [3]
changed = 0
```

## Sources and further reading
- [2025-05-12 · ONNX 1.18.0 · test_max_int32](https://github.com/onnx/onnx/tree/v1.18.0/onnx/backend/test/data/node/test_max_int32)
- [2025-05-12 · ONNX 1.18.0](https://github.com/onnx/onnx/releases/tag/v1.18.0)
- [Max in ONNX — a one-element change](/blog/ai-onnx-max-example/)
- [2026-07 tutorial archive](/blog/month/2026-07/)

## Reflections
Changing `data_0` produced no difference above tolerance in `result`. I would move the probe or cross a value boundary before drawing a conclusion about sensitivity.

## A question to consider
None of the 3 values in `result` crossed the tolerance. Which input could distinguish a rounding effect from a change masked by the operator?
