---
title: "ScatterElements in ONNX — without axis"
description: "Roll call at the output. Exactly one value raises its hand. Hold the other inputs fixed in test_scatter_elements_without_axis (opset 18) while flat index 4 of data goes from 0 to 1."
pubDate: 2026-04-01
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["AI Engineering", "ONNX", "Model Testing"]
featured: false
draft: false
summaryZh: "满场输出，只有一处举手说数值变了。在 ONNX ScatterElements 的 test_scatter_elements_without_axis 样例里，data 展平后下标 4 处的值从 0 改为 1，其余输入不动。"
---

The index tensor can overwrite a changed value in the base tensor.

At flat index 4 in `data`, change `0` to `1`. One value changes in `y`.

## Inputs and operator settings
| Input | Type | Shape | First values |
|---|---|---|---|
| `data` | `float32` | `[3, 3]` | `0, 0, 0, 0` |
| `indices` | `int64` | `[2, 3]` | `1, 0, 2, 0` |
| `updates` | `float32` | `[2, 3]` | `1, 1.1, 1.2, 2` |

This node uses default attributes.

## Run the experiment
```shell
python -m pip install onnx==1.18.0 numpy==2.2.6 protobuf==5.29.5
```

```python
from onnx_lab import probe

probe("test_scatter_elements_without_axis", 4)
```

## What changed in the output

```text
data[flat 4]: 0 -> 1
y: [3, 3] -> [3, 3]
changed = 1
first [1, 1]: 0 -> 1
```

## Try a different input position

```python
probe("test_scatter_elements_without_axis", 0)
```

```text
data[flat 0]: 0 -> 1
y: [3, 3] -> [3, 3]
changed = 0
```

## Sources and further reading
- [2025-05-12 · ONNX 1.18.0 · test_scatter_elements_without_axis](https://github.com/onnx/onnx/tree/v1.18.0/onnx/backend/test/data/node/test_scatter_elements_without_axis)
- [2025-05-12 · ONNX 1.18.0](https://github.com/onnx/onnx/releases/tag/v1.18.0)
- [ScatterElements in ONNX — with axis](/blog/ai-onnx-scatter-elements-with-axis/)
- [2026-04 tutorial archive](/blog/month/2026-04/)

## Reflections

Each run starts from the original `ScatterElements` fixture. Perturbing `data` at flat index 4 (`0` to `1`) changes one entry in `y`, compared with 0 at index 0 (`0` to `1`). Both the location and the value at that location can matter. I would isolate them in a third run.

## A question to consider

In `test_scatter_elements_without_axis`, use the same starting value at indices 4 and 0 and repeat both runs. Would the counts follow the values or the positions?
