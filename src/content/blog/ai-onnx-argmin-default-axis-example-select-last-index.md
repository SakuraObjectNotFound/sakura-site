---
title: "ArgMin in ONNX — default axis select last index"
description: "Trace ArgMin on fixture test_argmin_default_axis_example_select_last_index at opset 13. Change one element, hold the other feeds fixed and count the output values that move beyond tolerance."
pubDate: 2026-04-12
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["AI Engineering", "ONNX", "Model Testing"]
featured: false
draft: false
summaryZh: "在 ONNX 13 号算子集中观察最小值的索引。固定 test_argmin_default_axis_example_select_last_index 的形状与其他输入，改动一个元素，并逐项统计输出差异。"
---

Increasing the current minimum can move the selected index. Ties depend on the selection rule.

At flat index 2 in `data`, change `3` to `4`. All values in `result` stay within tolerance.

## Inputs and operator settings
| Input | Type | Shape | First values |
|---|---|---|---|
| `data` | `float32` | `[2, 2]` | `2, 2, 3, 10` |

Explicit node attributes are `{"keepdims": 1, "select_last_index": 1}`.

## Run the experiment
```shell
python -m pip install onnx==1.18.0 numpy==2.2.6 protobuf==5.29.5
```

```python
from onnx_lab import probe

probe("test_argmin_default_axis_example_select_last_index", 2)
```

## What changed in the output

```text
data[flat 2]: 3 -> 4
result: [1, 2] -> [1, 2]
changed = 0
```

## Try a different input position

```python
probe("test_argmin_default_axis_example_select_last_index", 0)
```

```text
data[flat 0]: 2 -> 3
result: [1, 2] -> [1, 2]
changed = 1
first [0, 0]: 0 -> 1
```

## Sources and further reading
- [2025-05-12 · ONNX 1.18.0 · test_argmin_default_axis_example_select_last_index](https://github.com/onnx/onnx/tree/v1.18.0/onnx/backend/test/data/node/test_argmin_default_axis_example_select_last_index)
- [2025-05-12 · ONNX 1.18.0](https://github.com/onnx/onnx/releases/tag/v1.18.0)
- [ArgMin in ONNX — keepdims](/blog/ai-onnx-argmin-keepdims-example/)
- [2026-04 tutorial archive](/blog/month/2026-04/)

## Reflections

Each run starts from the original `ArgMin` fixture. Perturbing `data` at flat index 2 (`3` to `4`) changes 0 entries in `result`, compared with 1 at index 0 (`2` to `3`). Both the location and the value at that location can matter. I would isolate them in a third run.

## A question to consider

In `test_argmin_default_axis_example_select_last_index`, use the same starting value at indices 2 and 0 and repeat both runs. Would the counts follow the values or the positions?
