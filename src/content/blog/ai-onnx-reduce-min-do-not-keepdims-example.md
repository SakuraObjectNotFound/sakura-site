---
title: "ReduceMin in ONNX — do not keepdims"
description: "The detective comes back empty-handed. Every difference is within tolerance. In test_reduce_min_do_not_keepdims_example (opset 18), flat index 6 of data goes from 40 to 41."
pubDate: 2026-04-28
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["AI Engineering", "ONNX", "Model Testing"]
featured: false
draft: false
summaryZh: "数值侦探这次空手而归，逐项检查也没有差异越过容差。ONNX ReduceMin（opset 18，test_reduce_min_do_not_keepdims_example）中，data 展平后下标 6 处的值从 40 改为 41。"
---

The minimum changes only when the selected value or one of its competitors moves past it.

At flat index 6 in `data`, change `40` to `41`. All values in `reduced` stay within tolerance.

## Inputs and operator settings
| Input | Type | Shape | First values |
|---|---|---|---|
| `data` | `float32` | `[3, 2, 2]` | `5, 1, 20, 2` |
| `axes` | `int64` | `[1]` | `1` |

Explicit node attributes are `{"keepdims": 0}`.

## Run the experiment
```shell
python -m pip install onnx==1.18.0 numpy==2.2.6 protobuf==5.29.5
```

```python
from onnx_lab import probe

probe("test_reduce_min_do_not_keepdims_example", 6)
```

## What changed in the output

```text
data[flat 6]: 40 -> 41
reduced: [3, 2] -> [3, 2]
changed = 0
```

## Try a different input position

```python
probe("test_reduce_min_do_not_keepdims_example", 0)
```

```text
data[flat 0]: 5 -> 6
reduced: [3, 2] -> [3, 2]
changed = 1
first [0, 0]: 5 -> 6
```

## Sources and further reading
- [2025-05-12 · ONNX 1.18.0 · test_reduce_min_do_not_keepdims_example](https://github.com/onnx/onnx/tree/v1.18.0/onnx/backend/test/data/node/test_reduce_min_do_not_keepdims_example)
- [2025-05-12 · ONNX 1.18.0](https://github.com/onnx/onnx/releases/tag/v1.18.0)
- [ReduceMin in ONNX — negative axes keepdims](/blog/ai-onnx-reduce-min-negative-axes-keepdims-example/)
- [2026-04 tutorial archive](/blog/month/2026-04/)

## Reflections

Each run starts from the original `ReduceMin` fixture. Perturbing `data` at flat index 6 (`40` to `41`) changes 0 entries in `reduced`, compared with 1 at index 0 (`5` to `6`). Both the location and the value at that location can matter. I would isolate them in a third run.

Compare this run with [`test_reduce_min_keepdims_example`](/blog/ai-onnx-reduce-min-keepdims-example/). Start with `keepdims` (`0` here, `1` there). Check shapes separately from values to see where the setting makes a difference.

## A question to consider

In `test_reduce_min_do_not_keepdims_example`, use the same starting value at indices 6 and 0 and repeat both runs. Would the counts follow the values or the positions?
