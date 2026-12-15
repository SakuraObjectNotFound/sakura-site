---
title: "ArgMax in ONNX — negative axis keepdims"
description: "Yes, the edit went through. Every output difference is within tolerance. Hold the other inputs fixed in test_argmax_negative_axis_keepdims_example (opset 13) while flat index 2 of data goes from 3 to 4."
pubDate: 2026-07-15
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["AI Engineering", "ONNX", "Model Testing"]
featured: false
draft: false
summaryZh: "先别怀疑没按保存，差异确实全在容差以内。在 ONNX ArgMax 的 test_argmax_negative_axis_keepdims_example 样例里，data 展平后下标 2 处的值从 3 改为 4，其余输入不动。"
---

A score can move while the winning index stays in place. Check ties as well as the selected axis.

At flat index 2 in `data`, change `3` to `4`. All values in `result` stay within tolerance.

## Inputs and operator settings
| Input | Type | Shape | First values |
|---|---|---|---|
| `data` | `float32` | `[2, 2]` | `2, 1, 3, 10` |

Explicit node attributes are `{"axis": -1, "keepdims": 1}`.

## Run the experiment
```shell
python -m pip install onnx==1.18.0 numpy==2.2.6 protobuf==5.29.5
```

```python
from onnx_lab import probe

probe("test_argmax_negative_axis_keepdims_example", 2)
```

## What changed in the output

```text
data[flat 2]: 3 -> 4
result: [2, 1] -> [2, 1]
changed = 0
```

## Try a different input position

```python
probe("test_argmax_negative_axis_keepdims_example", 0)
```

```text
data[flat 0]: 2 -> 3
result: [2, 1] -> [2, 1]
changed = 0
```

## Sources and further reading
- [2025-05-12 · ONNX 1.18.0 · test_argmax_negative_axis_keepdims_example](https://github.com/onnx/onnx/tree/v1.18.0/onnx/backend/test/data/node/test_argmax_negative_axis_keepdims_example)
- [2025-05-12 · ONNX 1.18.0](https://github.com/onnx/onnx/releases/tag/v1.18.0)
- [ArgMax in ONNX — keepdims](/blog/ai-onnx-argmax-keepdims-example/)
- [2026-07 tutorial archive](/blog/month/2026-07/)

## Reflections

In `ArgMax`, neither the first edit (`3` to `4`) nor the second (`2` to `3`) changed `result` beyond tolerance. That covers just two changes, at indices 2 and 0. I would keep those input pairs alongside a positive control that does affect the output.

Compare this run with [`test_argmax_no_keepdims_example`](/blog/ai-onnx-argmax-no-keepdims-example/). Start with `axis` (`-1` here, `1` there). Check shapes separately from values to see where the setting makes a difference.

## A question to consider

Look at the inputs for `test_argmax_negative_axis_keepdims_example`. Which value would you change first to make at least one difference visible in `result`, and why?
