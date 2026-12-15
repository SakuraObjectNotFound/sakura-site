---
title: "TopK in ONNX — negative axis"
description: "Hold the other inputs fixed in test_top_k_negative_axis (opset 11) while flat index 6 of x goes from 6 to 7. One pebble dropped. The ripple reaches 3 output positions."
pubDate: 2026-03-08
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["AI Engineering", "ONNX", "Model Testing"]
featured: false
draft: false
summaryZh: "在 ONNX TopK 的 test_top_k_negative_axis 样例里，x 展平后下标 6 处的值从 6 改为 7，其余输入不动。一颗石子落下去，输出里数到了 3 处涟漪。"
---

Inspect the values and indices together, especially when scores tie.

At flat index 6 in `x`, change `6` to `7`. One value changes in `values`. 2 values change in `indices`.

## Inputs and operator settings
| Input | Type | Shape | First values |
|---|---|---|---|
| `x` | `float32` | `[3, 4]` | `0, 1, 2, 3` |
| `k` | `int64` | `[1]` | `3` |

Explicit node attributes are `{"axis": -1}`.

## Run the experiment
```shell
python -m pip install onnx==1.18.0 numpy==2.2.6 protobuf==5.29.5
```

```python
from onnx_lab import probe

probe("test_top_k_negative_axis", 6)
```

## What changed in the output

```text
x[flat 6]: 6 -> 7
values: [3, 3] -> [3, 3]
changed = 1
first [1, 1]: 6 -> 7
indices: [3, 3] -> [3, 3]
changed = 2
first [1, 0]: 3 -> 2
```

## Try a different input position

```python
probe("test_top_k_negative_axis", 0)
```

```text
x[flat 0]: 0 -> 1
values: [3, 3] -> [3, 3]
changed = 0
indices: [3, 3] -> [3, 3]
changed = 1
first [0, 2]: 1 -> 0
```

## Sources and further reading
- [2025-05-12 · ONNX 1.18.0 · test_top_k_negative_axis](https://github.com/onnx/onnx/tree/v1.18.0/onnx/backend/test/data/node/test_top_k_negative_axis)
- [2025-05-12 · ONNX 1.18.0](https://github.com/onnx/onnx/releases/tag/v1.18.0)
- [TopK in ONNX — a one-element change](/blog/ai-onnx-top-k/)
- [2026-03 tutorial archive](/blog/month/2026-03/)

## Reflections

Each run starts from the original `TopK` fixture. Perturbing `x` at flat index 6 (`6` to `7`) changes 2 entries in `indices`, compared with 1 at index 0 (`0` to `1`). Both the location and the value at that location can matter. I would isolate them in a third run.

Compare this run with [`test_top_k`](/blog/ai-onnx-top-k/). Start with `axis` (`-1` here, `1` there). Check shapes separately from values to see where the setting makes a difference.

## A question to consider

In `test_top_k_negative_axis`, use the same starting value at indices 6 and 0 and repeat both runs. Would the counts follow the values or the positions?
