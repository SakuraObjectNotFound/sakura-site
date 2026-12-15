---
title: "TopK in ONNX — same values 2d"
description: "Spot the difference gets busy with 4 changed output values. Hold the other inputs fixed in test_top_k_same_values_2d (opset 11) while flat index 6 of x goes from 1 to 2."
pubDate: 2026-05-28
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["AI Engineering", "ONNX", "Model Testing"]
featured: false
draft: false
summaryZh: "找不同有点费眼睛，这一轮输出共变了 4 处。在 ONNX TopK 的 test_top_k_same_values_2d 样例里，x 展平后下标 6 处的值从 1 改为 2，其余输入不动。"
---

Inspect the values and indices together, especially when scores tie.

At flat index 6 in `x`, change `1` to `2`. One value changes in `values`. 3 values change in `indices`.

## Inputs and operator settings
| Input | Type | Shape | First values |
|---|---|---|---|
| `x` | `int64` | `[3, 4]` | `0, 0, 0, 0` |
| `k` | `int64` | `[1]` | `3` |

Explicit node attributes are `{"axis": 1}`.

## Run the experiment
```shell
python -m pip install onnx==1.18.0 numpy==2.2.6 protobuf==5.29.5
```

```python
from onnx_lab import probe

probe("test_top_k_same_values_2d", 6)
```

## What changed in the output

```text
x[flat 6]: 1 -> 2
values: [3, 3] -> [3, 3]
changed = 1
first [1, 0]: 1 -> 2
indices: [3, 3] -> [3, 3]
changed = 3
first [1, 0]: 0 -> 2
```

## Try a different input position

```python
probe("test_top_k_same_values_2d", 0)
```

```text
x[flat 0]: 0 -> 1
values: [3, 3] -> [3, 3]
changed = 1
first [0, 0]: 0 -> 1
indices: [3, 3] -> [3, 3]
changed = 0
```

## Sources and further reading
- [2025-05-12 · ONNX 1.18.0 · test_top_k_same_values_2d](https://github.com/onnx/onnx/tree/v1.18.0/onnx/backend/test/data/node/test_top_k_same_values_2d)
- [2025-05-12 · ONNX 1.18.0](https://github.com/onnx/onnx/releases/tag/v1.18.0)
- [TopK in ONNX — same values](/blog/ai-onnx-top-k-same-values/)
- [2026-05 tutorial archive](/blog/month/2026-05/)

## Reflections

Each run starts from the original `TopK` fixture. Perturbing `x` at flat index 6 (`1` to `2`) changes 3 entries in `indices`, compared with 0 at index 0 (`0` to `1`). Both the location and the value at that location can matter. I would isolate them in a third run.

## A question to consider

In `test_top_k_same_values_2d`, use the same starting value at indices 6 and 0 and repeat both runs. Would the counts follow the values or the positions?
