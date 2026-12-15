---
title: "ReduceMax in ONNX — do not keepdims"
description: "Overlay the two outputs. Only one spot lights up beyond tolerance. In test_reduce_max_do_not_keepdims_example (opset 18), flat index 6 of data goes from 40 to 41."
pubDate: 2026-05-06
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["AI Engineering", "ONNX", "Model Testing"]
featured: false
draft: false
summaryZh: "把两份输出叠起来，容差之外只亮一个点。ONNX ReduceMax（opset 18，test_reduce_max_do_not_keepdims_example）中，data 展平后下标 6 处的值从 40 改为 41。"
---

A changed non-maximum can leave the reduction output unchanged.

At flat index 6 in `data`, change `40` to `41`. One value changes in `reduced`.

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

probe("test_reduce_max_do_not_keepdims_example", 6)
```

## What changed in the output

```text
data[flat 6]: 40 -> 41
reduced: [3, 2] -> [3, 2]
changed = 1
first [1, 0]: 40 -> 41
```

## Try a different input position

```python
probe("test_reduce_max_do_not_keepdims_example", 0)
```

```text
data[flat 0]: 5 -> 6
reduced: [3, 2] -> [3, 2]
changed = 0
```

## Sources and further reading
- [2025-05-12 · ONNX 1.18.0 · test_reduce_max_do_not_keepdims_example](https://github.com/onnx/onnx/tree/v1.18.0/onnx/backend/test/data/node/test_reduce_max_do_not_keepdims_example)
- [2025-05-12 · ONNX 1.18.0](https://github.com/onnx/onnx/releases/tag/v1.18.0)
- [ReduceMax in ONNX — negative axes keepdims](/blog/ai-onnx-reduce-max-negative-axes-keepdims-example/)
- [2026-05 tutorial archive](/blog/month/2026-05/)

## Reflections

Each run starts from the original `ReduceMax` fixture. Perturbing `data` at flat index 6 (`40` to `41`) changes one entry in `reduced`, compared with 0 at index 0 (`5` to `6`). Both the location and the value at that location can matter. I would isolate them in a third run.

Compare this run with [`test_reduce_max_keepdims_example`](/blog/ai-onnx-reduce-max-keepdims-example/). Start with `keepdims` (`0` here, `1` there). Check shapes separately from values to see where the setting makes a difference.

## A question to consider

In `test_reduce_max_do_not_keepdims_example`, use the same starting value at indices 6 and 0 and repeat both runs. Would the counts follow the values or the positions?
