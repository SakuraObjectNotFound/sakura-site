---
title: "ArgMax in ONNX — default axis"
description: "The detective comes back empty-handed. Every difference is within tolerance. In test_argmax_default_axis_example (opset 13), flat index 2 of data goes from 3 to 4."
pubDate: 2026-03-14
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["AI Engineering", "ONNX", "Model Testing"]
featured: false
draft: false
summaryZh: "数值侦探这次空手而归，逐项检查也没有差异越过容差。ONNX ArgMax（opset 13，test_argmax_default_axis_example）中，data 展平后下标 2 处的值从 3 改为 4。"
---

A score can move while the winning index stays in place. Check ties as well as the selected axis.

At flat index 2 in `data`, change `3` to `4`. All values in `result` stay within tolerance.

## Inputs and operator settings
| Input | Type | Shape | First values |
|---|---|---|---|
| `data` | `float32` | `[2, 2]` | `2, 1, 3, 10` |

Explicit node attributes are `{"keepdims": 1}`.

## Run the experiment
```shell
python -m pip install onnx==1.18.0 numpy==2.2.6 protobuf==5.29.5
```

```python
from onnx_lab import probe

probe("test_argmax_default_axis_example", 2)
```

## What changed in the output

```text
data[flat 2]: 3 -> 4
result: [1, 2] -> [1, 2]
changed = 0
```

## Try a different input position

```python
probe("test_argmax_default_axis_example", 0)
```

```text
data[flat 0]: 2 -> 3
result: [1, 2] -> [1, 2]
changed = 1
first [0, 0]: 1 -> 0
```

## Sources and further reading
- [2025-05-12 · ONNX 1.18.0 · test_argmax_default_axis_example](https://github.com/onnx/onnx/tree/v1.18.0/onnx/backend/test/data/node/test_argmax_default_axis_example)
- [2025-05-12 · ONNX 1.18.0](https://github.com/onnx/onnx/releases/tag/v1.18.0)
- [2026-03 tutorial archive](/blog/month/2026-03/)

## Reflections

Each run starts from the original `ArgMax` fixture. Perturbing `data` at flat index 2 (`3` to `4`) changes 0 entries in `result`, compared with 1 at index 0 (`2` to `3`). Both the location and the value at that location can matter. I would isolate them in a third run.

Compare this run with [`test_argmax_keepdims_example_select_last_index`](/blog/ai-onnx-argmax-keepdims-example-select-last-index/). Start with `axis` (omitted here, `1` there). Check shapes separately from values to see where the setting makes a difference.

## A question to consider

In `test_argmax_default_axis_example`, use the same starting value at indices 2 and 0 and repeat both runs. Would the counts follow the values or the positions?
