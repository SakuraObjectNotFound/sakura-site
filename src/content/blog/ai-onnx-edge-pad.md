---
title: "Pad in ONNX — edge pad"
description: "One input stands up. 2 output positions follow. In test_edge_pad (opset 23), flat index 30 of x goes from 0 to 1."
pubDate: 2026-10-20
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["AI Engineering", "ONNX", "Model Testing"]
featured: false
draft: false
summaryZh: "输入只动一格，输出却有 2 处跟着起身。ONNX Pad（opset 23，test_edge_pad）中，x 展平后下标 30 处的值从 0 改为 1。"
---

The padding mode determines whether edge values are copied, reflected or replaced by a constant.

At flat index 30 in `x`, change `0` to `1`. 2 values change in `y`.

## Inputs and operator settings
| Input | Type | Shape | First values |
|---|---|---|---|
| `x` | `int32` | `[1, 3, 4, 5]` | `1, 0, 0, 2` |
| `pads` | `int64` | `[8]` | `0, 0, 1, 1` |

Explicit node attributes are `{"mode": "edge"}`.

## Run the experiment
```shell
python -m pip install onnx==1.18.0 numpy==2.2.6 protobuf==5.29.5
```

```python
from onnx_lab import probe

probe("test_edge_pad", 30)
```

## What changed in the output

```text
x[flat 30]: 0 -> 1
y: [1, 3, 6, 7] -> [1, 3, 6, 7]
changed = 2
first [0, 1, 3, 0]: 0 -> 1
```

## Try a different input position

```python
probe("test_edge_pad", 0)
```

```text
x[flat 0]: 1 -> 2
y: [1, 3, 6, 7] -> [1, 3, 6, 7]
changed = 4
first [0, 0, 0, 0]: 1 -> 2
```

## Sources and further reading
- [2025-05-12 · ONNX 1.18.0 · test_edge_pad](https://github.com/onnx/onnx/tree/v1.18.0/onnx/backend/test/data/node/test_edge_pad)
- [2025-05-12 · ONNX 1.18.0](https://github.com/onnx/onnx/releases/tag/v1.18.0)
- [Pad in ONNX — wrap pad](/blog/ai-onnx-wrap-pad/)
- [2026-10 tutorial archive](/blog/month/2026-10/)

## Reflections

Each run starts from the original `Pad` fixture. Perturbing `x` at flat index 30 (`0` to `1`) changes 2 entries in `y`, compared with 4 at index 0 (`1` to `2`). Both the location and the value at that location can matter. I would isolate them in a third run.

## A question to consider

In `test_edge_pad`, use the same starting value at indices 30 and 0 and repeat both runs. Would the counts follow the values or the positions?
