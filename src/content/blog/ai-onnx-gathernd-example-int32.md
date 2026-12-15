---
title: "GatherND in ONNX — int32"
description: "The output keeps a straight face. No difference clears the tolerance. Hold the other inputs fixed in test_gathernd_example_int32 (opset 13) while flat index 2 of data goes from 2 to 3."
pubDate: 2026-05-24
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["AI Engineering", "ONNX", "Model Testing"]
featured: false
draft: false
summaryZh: "这回输出很沉得住气，没一个位置超出容差。在 ONNX GatherND 的 test_gathernd_example_int32 样例里，data 展平后下标 2 处的值从 2 改为 3，其余输入不动。"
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
