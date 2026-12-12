---
title: "GatherND in ONNX — float32"
description: "Trace GatherND on fixture test_gathernd_example_float32 at opset 13. Change one element, hold the other feeds fixed and count the output values that move beyond tolerance."
pubDate: 2026-10-15
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["AI Engineering", "ONNX", "Model Testing"]
featured: false
draft: false
summaryZh: "在 ONNX 13 号算子集中观察多维坐标取值。固定 test_gathernd_example_float32 的形状与其他输入，改动一个元素，并逐项统计输出差异。"
---

The length of each index tuple controls the slice copied into the output.

At flat index 4 in `data`, change `4` to `5`. One value changes in `output`.

## Inputs and operator settings
| Input | Type | Shape | First values |
|---|---|---|---|
| `data` | `float32` | `[2, 2, 2]` | `0, 1, 2, 3` |
| `indices` | `int64` | `[2, 1, 2]` | `0, 1, 1, 0` |

This node uses default attributes.

## Run the experiment
```shell
python -m pip install onnx==1.18.0 numpy==2.2.6 protobuf==5.29.5
```

```python
from onnx_lab import probe

probe("test_gathernd_example_float32", 4)
```

## What changed in the output

```text
data[flat 4]: 4 -> 5
output: [2, 1, 2] -> [2, 1, 2]
changed = 1
first [1, 0, 0]: 4 -> 5
```

## Try a different input position

```python
probe("test_gathernd_example_float32", 0)
```

```text
data[flat 0]: 0 -> 1
output: [2, 1, 2] -> [2, 1, 2]
changed = 0
```

## Sources and further reading
- [2025-05-12 · ONNX 1.18.0 · test_gathernd_example_float32](https://github.com/onnx/onnx/tree/v1.18.0/onnx/backend/test/data/node/test_gathernd_example_float32)
- [2025-05-12 · ONNX 1.18.0](https://github.com/onnx/onnx/releases/tag/v1.18.0)
- [GatherND in ONNX — int32 batch dim1](/blog/ai-onnx-gathernd-example-int32-batch-dim1/)
- [2026-10 tutorial archive](/blog/month/2026-10/)

## Reflections

Each run starts from the original `GatherND` fixture. Perturbing `data` at flat index 4 (`4` to `5`) changes one entry in `output`, compared with 0 at index 0 (`0` to `1`). Both the location and the value at that location can matter. I would isolate them in a third run.

Compare this run with [`test_gathernd_example_int32_batch_dim1`](/blog/ai-onnx-gathernd-example-int32-batch-dim1/). Start with `batch_dims` (omitted here, `1` there). Check shapes separately from values to see where the setting makes a difference.

## A question to consider

In `test_gathernd_example_float32`, use the same starting value at indices 4 and 0 and repeat both runs. Would the counts follow the values or the positions?
