---
title: "ArgMax in ONNX — no keepdims select last index"
description: "Trace ArgMax on fixture test_argmax_no_keepdims_example_select_last_index at opset 13. Change one element, hold the other feeds fixed and count the output values that move beyond tolerance."
pubDate: 2026-11-18
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["AI Engineering", "ONNX", "Model Testing"]
featured: false
draft: false
summaryZh: "在 ONNX 13 号算子集中观察最大值的索引。固定 test_argmax_no_keepdims_example_select_last_index 的形状与其他输入，改动一个元素，并逐项统计输出差异。"
---

A score can move while the winning index stays in place. Check ties as well as the selected axis.

At flat index 2 in `data`, change `3` to `4`. All values in `result` stay within tolerance.

## Inputs and operator settings
| Input | Type | Shape | First values |
|---|---|---|---|
| `data` | `float32` | `[2, 2]` | `2, 2, 3, 10` |

Explicit node attributes are `{"axis": 1, "keepdims": 0, "select_last_index": 1}`.

## Run the experiment
```shell
python -m pip install onnx==1.18.0 numpy==2.2.6 protobuf==5.29.5
```

```python
from onnx_lab import probe

probe("test_argmax_no_keepdims_example_select_last_index", 2)
```

## What changed in the output

```text
data[flat 2]: 3 -> 4
result: [2] -> [2]
changed = 0
```

## Sources and further reading
- [2025-05-12 · ONNX 1.18.0 · test_argmax_no_keepdims_example_select_last_index](https://github.com/onnx/onnx/tree/v1.18.0/onnx/backend/test/data/node/test_argmax_no_keepdims_example_select_last_index)
- [2025-05-12 · ONNX 1.18.0](https://github.com/onnx/onnx/releases/tag/v1.18.0)
- [ArgMax in ONNX — no keepdims](/blog/ai-onnx-argmax-no-keepdims-example/)
- [2026-11 tutorial archive](/blog/month/2026-11/)

## Reflections
Changing `data` produced no difference above tolerance in `result`. I would move the probe or cross a value boundary before drawing a conclusion about sensitivity.

## A question to consider
None of the 2 values in `result` crossed the tolerance. Which input could distinguish a rounding effect from a change masked by the operator?
