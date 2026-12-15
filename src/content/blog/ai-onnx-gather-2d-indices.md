---
title: "Gather in ONNX — 2d indices"
description: "In test_gather_2d_indices (opset 13), flat index 4 of data goes from 1.867558 to 2.867558. We marked the input. No trace exceeds tolerance at the output."
pubDate: 2026-03-14
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["AI Engineering", "ONNX", "Model Testing"]
featured: false
draft: false
summaryZh: "ONNX Gather（opset 13，test_gather_2d_indices）中，data 展平后下标 4 处的值从 1.867558 改为 2.867558。给输入留个记号，输出端却找不到超出容差的痕迹。"
---

A modified input position matters only if the index list references it.

At flat index 4 in `data`, change `1.867558` to `2.867558`. All values in `y` stay within tolerance.

## Inputs and operator settings
| Input | Type | Shape | First values |
|---|---|---|---|
| `data` | `float32` | `[3, 3]` | `1.764052, 0.4001572, 0.978738, 2.240893` |
| `indices` | `int64` | `[1, 2]` | `0, 2` |

Explicit node attributes are `{"axis": 1}`.

## Run the experiment
```shell
python -m pip install onnx==1.18.0 numpy==2.2.6 protobuf==5.29.5
```

```python
from onnx_lab import probe

probe("test_gather_2d_indices", 4)
```

## What changed in the output

```text
data[flat 4]: 1.867558 -> 2.867558
y: [3, 1, 2] -> [3, 1, 2]
changed = 0
```

## Try a different input position

```python
probe("test_gather_2d_indices", 0)
```

```text
data[flat 0]: 1.764052 -> 2.764052
y: [3, 1, 2] -> [3, 1, 2]
changed = 1
first [0, 0, 0]: 1.764052 -> 2.764052
```

## Sources and further reading
- [2025-05-12 · ONNX 1.18.0 · test_gather_2d_indices](https://github.com/onnx/onnx/tree/v1.18.0/onnx/backend/test/data/node/test_gather_2d_indices)
- [2025-05-12 · ONNX 1.18.0](https://github.com/onnx/onnx/releases/tag/v1.18.0)
- [Gather in ONNX — negative indices](/blog/ai-onnx-gather-negative-indices/)
- [2026-03 tutorial archive](/blog/month/2026-03/)

## Reflections

Each run starts from the original `Gather` fixture. Perturbing `data` at flat index 4 (`1.867558` to `2.867558`) changes 0 entries in `y`, compared with 1 at index 0 (`1.764052` to `2.764052`). Both the location and the value at that location can matter. I would isolate them in a third run.

## A question to consider

In `test_gather_2d_indices`, use the same starting value at indices 4 and 0 and repeat both runs. Would the counts follow the values or the positions?
