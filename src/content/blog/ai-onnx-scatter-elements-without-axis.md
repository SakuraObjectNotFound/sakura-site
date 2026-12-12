---
title: "ScatterElements in ONNX — without axis"
description: "Trace ScatterElements on fixture test_scatter_elements_without_axis at opset 18. Change one element, hold the other feeds fixed and count the output values that move beyond tolerance."
pubDate: 2026-04-01
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["AI Engineering", "ONNX", "Model Testing"]
featured: false
draft: false
summaryZh: "在 ONNX 18 号算子集中观察按轴写入元素。固定 test_scatter_elements_without_axis 的形状与其他输入，改动一个元素，并逐项统计输出差异。"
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
