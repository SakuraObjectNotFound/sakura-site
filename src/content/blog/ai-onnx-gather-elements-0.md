---
title: "GatherElements in ONNX — 0"
description: "Trace GatherElements on fixture test_gather_elements_0 at opset 13. Change one element, hold the other feeds fixed and count the output values that move beyond tolerance."
pubDate: 2026-01-02
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["AI Engineering", "ONNX", "Model Testing"]
featured: false
draft: false
summaryZh: "在 ONNX 13 号算子集中观察按元素索引。固定 test_gather_elements_0 的形状与其他输入，改动一个元素，并逐项统计输出差异。"
---

Each output follows a coordinate assembled from its index tensor and the selected axis.

At flat index 2 in `data`, change `3` to `4`. One value changes in `y`.

## Inputs and operator settings
| Input | Type | Shape | First values |
|---|---|---|---|
| `data` | `float32` | `[2, 2]` | `1, 2, 3, 4` |
| `indices` | `int64` | `[2, 2]` | `0, 0, 1, 0` |

Explicit node attributes are `{"axis": 1}`.

## Run the experiment
```shell
python -m pip install onnx==1.18.0 numpy==2.2.6 protobuf==5.29.5
```

```python
from onnx_lab import probe

probe("test_gather_elements_0", 2)
```

## What changed in the output

```text
data[flat 2]: 3 -> 4
y: [2, 2] -> [2, 2]
changed = 1
first [1, 1]: 3 -> 4
```

## Try a different input position

```python
probe("test_gather_elements_0", 0)
```

```text
data[flat 0]: 1 -> 2
y: [2, 2] -> [2, 2]
changed = 2
first [0, 0]: 1 -> 2
```

## Sources and further reading
- [2025-05-12 · ONNX 1.18.0 · test_gather_elements_0](https://github.com/onnx/onnx/tree/v1.18.0/onnx/backend/test/data/node/test_gather_elements_0)
- [2025-05-12 · ONNX 1.18.0](https://github.com/onnx/onnx/releases/tag/v1.18.0)
- [2026-01 tutorial archive](/blog/month/2026-01/)

## Reflections

Each run starts from the original `GatherElements` fixture. Perturbing `data` at flat index 2 (`3` to `4`) changes one entry in `y`, compared with 2 at index 0 (`1` to `2`). Both the location and the value at that location can matter. I would isolate them in a third run.

## A question to consider

In `test_gather_elements_0`, use the same starting value at indices 2 and 0 and repeat both runs. Would the counts follow the values or the positions?
