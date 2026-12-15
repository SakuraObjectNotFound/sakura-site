---
title: "Gather in ONNX — 0"
description: "Hold the other inputs fixed in test_gather_0 (opset 13) while flat index 60 of data goes from -0.6724604 to 0.3275396. The outputs keep the secret. No clue lies outside tolerance."
pubDate: 2026-11-10
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["AI Engineering", "ONNX", "Model Testing"]
featured: false
draft: false
summaryZh: "在 ONNX Gather 的 test_gather_0 样例里，data 展平后下标 60 处的值从 -0.6724604 改为 0.3275396，其余输入不动。输出集体保密，容差之外找不到一条线索。"
---

A modified input position matters only if the index list references it.

At flat index 60 in `data`, change `-0.6724604` to `0.3275396`. All values in `y` stay within tolerance.

## Inputs and operator settings
| Input | Type | Shape | First values |
|---|---|---|---|
| `data` | `float32` | `[5, 4, 3, 2]` | `1.764052, 0.4001572, 0.978738, 2.240893` |
| `indices` | `int64` | `[3]` | `0, 1, 3` |

Explicit node attributes are `{"axis": 0}`.

## Run the experiment
```shell
python -m pip install onnx==1.18.0 numpy==2.2.6 protobuf==5.29.5
```

```python
from onnx_lab import probe

probe("test_gather_0", 60)
```

## What changed in the output

```text
data[flat 60]: -0.6724604 -> 0.3275396
y: [3, 4, 3, 2] -> [3, 4, 3, 2]
changed = 0
```

## Try a different input position

```python
probe("test_gather_0", 0)
```

```text
data[flat 0]: 1.764052 -> 2.764052
y: [3, 4, 3, 2] -> [3, 4, 3, 2]
changed = 1
first [0, 0, 0, 0]: 1.764052 -> 2.764052
```

## Sources and further reading
- [2025-05-12 · ONNX 1.18.0 · test_gather_0](https://github.com/onnx/onnx/tree/v1.18.0/onnx/backend/test/data/node/test_gather_0)
- [2025-05-12 · ONNX 1.18.0](https://github.com/onnx/onnx/releases/tag/v1.18.0)
- [Gather in ONNX — 2d indices](/blog/ai-onnx-gather-2d-indices/)
- [2026-11 tutorial archive](/blog/month/2026-11/)

## Reflections

Each run starts from the original `Gather` fixture. Perturbing `data` at flat index 60 (`-0.6724604` to `0.3275396`) changes 0 entries in `y`, compared with 1 at index 0 (`1.764052` to `2.764052`). Both the location and the value at that location can matter. I would isolate them in a third run.

Compare this run with [`test_gather_1`](/blog/ai-onnx-gather-1/). Start with `axis` (`0` here, `1` there). Check shapes separately from values to see where the setting makes a difference.

## A question to consider

In `test_gather_0`, use the same starting value at indices 60 and 0 and repeat both runs. Would the counts follow the values or the positions?
