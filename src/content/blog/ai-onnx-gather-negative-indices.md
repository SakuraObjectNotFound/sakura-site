---
title: "Gather in ONNX — negative indices"
description: "A little commotion at the input. Every output difference stays within tolerance. Hold the other inputs fixed in test_gather_negative_indices (opset 13) while flat index 5 of data goes from 5 to 6."
pubDate: 2026-03-07
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["AI Engineering", "ONNX", "Model Testing"]
featured: false
draft: false
summaryZh: "输入这边忙着改数，输出那边全在容差里喝茶。在 ONNX Gather 的 test_gather_negative_indices 样例里，data 展平后下标 5 处的值从 5 改为 6，其余输入不动。"
---

A modified input position matters only if the index list references it.

At flat index 5 in `data`, change `5` to `6`. All values in `y` stay within tolerance.

## Inputs and operator settings
| Input | Type | Shape | First values |
|---|---|---|---|
| `data` | `float32` | `[10]` | `0, 1, 2, 3` |
| `indices` | `int64` | `[3]` | `0, -9, -10` |

Explicit node attributes are `{"axis": 0}`.

## Run the experiment
```shell
python -m pip install onnx==1.18.0 numpy==2.2.6 protobuf==5.29.5
```

```python
from onnx_lab import probe

probe("test_gather_negative_indices", 5)
```

## What changed in the output

```text
data[flat 5]: 5 -> 6
y: [3] -> [3]
changed = 0
```

## Try a different input position

```python
probe("test_gather_negative_indices", 0)
```

```text
data[flat 0]: 0 -> 1
y: [3] -> [3]
changed = 2
first [0]: 0 -> 1
```

## Sources and further reading
- [2025-05-12 · ONNX 1.18.0 · test_gather_negative_indices](https://github.com/onnx/onnx/tree/v1.18.0/onnx/backend/test/data/node/test_gather_negative_indices)
- [2025-05-12 · ONNX 1.18.0](https://github.com/onnx/onnx/releases/tag/v1.18.0)
- [2026-03 tutorial archive](/blog/month/2026-03/)

## Reflections

Each run starts from the original `Gather` fixture. Perturbing `data` at flat index 5 (`5` to `6`) changes 0 entries in `y`, compared with 2 at index 0 (`0` to `1`). Both the location and the value at that location can matter. I would isolate them in a third run.

## A question to consider

In `test_gather_negative_indices`, use the same starting value at indices 5 and 0 and repeat both runs. Would the counts follow the values or the positions?
