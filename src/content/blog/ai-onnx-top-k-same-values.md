---
title: "TopK in ONNX — same values"
description: "Hold the other inputs fixed in test_top_k_same_values (opset 11) while flat index 2 of x goes from 0 to 1. One edit in the log, 4 changed output values on the tally."
pubDate: 2026-03-26
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["AI Engineering", "ONNX", "Model Testing"]
featured: false
draft: false
summaryZh: "在 ONNX TopK 的 test_top_k_same_values 样例里，x 展平后下标 2 处的值从 0 改为 1，其余输入不动。输入端只改一笔，输出端的清单却有 4 行变化要记。"
---

Inspect the values and indices together, especially when scores tie.

At flat index 2 in `x`, change `0` to `1`. One value changes in `values`. 3 values change in `indices`.

## Inputs and operator settings
| Input | Type | Shape | First values |
|---|---|---|---|
| `x` | `int64` | `[4]` | `0, 0, 0, 0` |
| `k` | `int64` | `[1]` | `3` |

Explicit node attributes are `{"axis": 0}`.

## Run the experiment
```shell
python -m pip install onnx==1.18.0 numpy==2.2.6 protobuf==5.29.5
```

```python
from onnx_lab import probe

probe("test_top_k_same_values", 2)
```

## What changed in the output

```text
x[flat 2]: 0 -> 1
values: [3] -> [3]
changed = 1
first [0]: 0 -> 1
indices: [3] -> [3]
changed = 3
first [0]: 0 -> 2
```

## Try a different input position

```python
probe("test_top_k_same_values", 0)
```

```text
x[flat 0]: 0 -> 1
values: [3] -> [3]
changed = 1
first [0]: 0 -> 1
indices: [3] -> [3]
changed = 0
```

## Sources and further reading
- [2025-05-12 · ONNX 1.18.0 · test_top_k_same_values](https://github.com/onnx/onnx/tree/v1.18.0/onnx/backend/test/data/node/test_top_k_same_values)
- [2025-05-12 · ONNX 1.18.0](https://github.com/onnx/onnx/releases/tag/v1.18.0)
- [TopK in ONNX — negative axis](/blog/ai-onnx-top-k-negative-axis/)
- [2026-03 tutorial archive](/blog/month/2026-03/)

## Reflections

Each run starts from the original `TopK` fixture. Perturbing `x` at flat index 2 (`0` to `1`) changes 3 entries in `indices`, compared with 0 at index 0 (`0` to `1`). Both the location and the value at that location can matter. I would isolate them in a third run.

## A question to consider

In `test_top_k_same_values`, use the same starting value at indices 2 and 0 and repeat both runs. Would the counts follow the values or the positions?
