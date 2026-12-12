---
title: "GatherND in ONNX — int32"
description: "Trace GatherND on fixture test_gathernd_example_int32 at opset 13. Change one element, hold the other feeds fixed and count the output values that move beyond tolerance."
pubDate: 2026-05-24
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["AI Engineering", "ONNX", "Model Testing"]
featured: false
draft: false
summaryZh: "在 ONNX 13 号算子集中观察多维坐标取值。固定 test_gathernd_example_int32 的形状与其他输入，改动一个元素，并逐项统计输出差异。"
---

The length of each index tuple controls the slice copied into the output.

At flat index 2 in `data`, change `2` to `3`. All values in `output` stay within tolerance.

## Inputs and operator settings
| Input | Type | Shape | First values |
|---|---|---|---|
| `data` | `int32` | `[2, 2]` | `0, 1, 2, 3` |
| `indices` | `int64` | `[2, 2]` | `0, 0, 1, 1` |

This node uses default attributes.

## Run the experiment
```shell
python -m pip install onnx==1.18.0 numpy==2.2.6 protobuf==5.29.5
```

```python
from onnx_lab import probe

probe("test_gathernd_example_int32", 2)
```

## What changed in the output

```text
data[flat 2]: 2 -> 3
output: [2] -> [2]
changed = 0
```

## Try a different input position

```python
probe("test_gathernd_example_int32", 0)
```

```text
data[flat 0]: 0 -> 1
output: [2] -> [2]
changed = 1
first [0]: 0 -> 1
```

## Sources and further reading
- [2025-05-12 · ONNX 1.18.0 · test_gathernd_example_int32](https://github.com/onnx/onnx/tree/v1.18.0/onnx/backend/test/data/node/test_gathernd_example_int32)
- [2025-05-12 · ONNX 1.18.0](https://github.com/onnx/onnx/releases/tag/v1.18.0)
- [2026-05 tutorial archive](/blog/month/2026-05/)

## Reflections

Each run starts from the original `GatherND` fixture. Perturbing `data` at flat index 2 (`2` to `3`) changes 0 entries in `output`, compared with 1 at index 0 (`0` to `1`). Both the location and the value at that location can matter. I would isolate them in a third run.

## A question to consider

In `test_gathernd_example_int32`, use the same starting value at indices 2 and 0 and repeat both runs. Would the counts follow the values or the positions?
