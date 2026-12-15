---
title: "GatherND in ONNX — int32 batch dim1"
description: "In test_gathernd_example_int32_batch_dim1 (opset 13), flat index 4 of data goes from 4 to 5. Roll call at the output. Exactly one value raises its hand."
pubDate: 2026-07-28
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["AI Engineering", "ONNX", "Model Testing"]
featured: false
draft: false
summaryZh: "ONNX GatherND（opset 13，test_gathernd_example_int32_batch_dim1）中，data 展平后下标 4 处的值从 4 改为 5。满场输出，只有一处举手说数值变了。"
---

The length of each index tuple controls the slice copied into the output.

At flat index 4 in `data`, change `4` to `5`. One value changes in `output`.

## Inputs and operator settings
| Input | Type | Shape | First values |
|---|---|---|---|
| `data` | `int32` | `[2, 2, 2]` | `0, 1, 2, 3` |
| `indices` | `int64` | `[2, 1]` | `1, 0` |

Explicit node attributes are `{"batch_dims": 1}`.

## Run the experiment
```shell
python -m pip install onnx==1.18.0 numpy==2.2.6 protobuf==5.29.5
```

```python
from onnx_lab import probe

probe("test_gathernd_example_int32_batch_dim1", 4)
```

## What changed in the output

```text
data[flat 4]: 4 -> 5
output: [2, 2] -> [2, 2]
changed = 1
first [1, 0]: 4 -> 5
```

## Try a different input position

```python
probe("test_gathernd_example_int32_batch_dim1", 0)
```

```text
data[flat 0]: 0 -> 1
output: [2, 2] -> [2, 2]
changed = 0
```

## Sources and further reading
- [2025-05-12 · ONNX 1.18.0 · test_gathernd_example_int32_batch_dim1](https://github.com/onnx/onnx/tree/v1.18.0/onnx/backend/test/data/node/test_gathernd_example_int32_batch_dim1)
- [2025-05-12 · ONNX 1.18.0](https://github.com/onnx/onnx/releases/tag/v1.18.0)
- [GatherND in ONNX — int32](/blog/ai-onnx-gathernd-example-int32/)
- [2026-07 tutorial archive](/blog/month/2026-07/)

## Reflections

Each run starts from the original `GatherND` fixture. Perturbing `data` at flat index 4 (`4` to `5`) changes one entry in `output`, compared with 0 at index 0 (`0` to `1`). Both the location and the value at that location can matter. I would isolate them in a third run.

Compare this run with [`test_gathernd_example_float32`](/blog/ai-onnx-gathernd-example-float32/). Start with `batch_dims` (`1` here, omitted there). Check shapes separately from values to see where the setting makes a difference.

## A question to consider

In `test_gathernd_example_int32_batch_dim1`, use the same starting value at indices 4 and 0 and repeat both runs. Would the counts follow the values or the positions?
