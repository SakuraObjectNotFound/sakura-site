---
title: "GridSample in ONNX — bilinear"
description: "Trace GridSample on fixture test_gridsample_bilinear at opset 22. Change one element, hold the other feeds fixed and count the output values that move beyond tolerance."
pubDate: 2026-09-16
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["AI Engineering", "ONNX", "Model Testing"]
featured: false
draft: false
summaryZh: "在 ONNX 22 号算子集中观察网格采样。固定 test_gridsample_bilinear 的形状与其他输入，改动一个元素，并逐项统计输出差异。"
---

Interpolation mode and boundary handling select which source pixels reach an output.

At flat index 3 in `X`, change `3` to `4`. 5 values change in `Y`.

## Inputs and operator settings
| Input | Type | Shape | First values |
|---|---|---|---|
| `X` | `float32` | `[1, 1, 3, 2]` | `0, 1, 2, 3` |
| `Grid` | `float32` | `[1, 2, 4, 2]` | `-1, -1, -0.5, -0.5` |

Explicit node attributes are `{"mode": "linear"}`.

## Run the experiment
```shell
python -m pip install onnx==1.18.0 numpy==2.2.6 protobuf==5.29.5
```

```python
from onnx_lab import probe

probe("test_gridsample_bilinear", 3)
```

## What changed in the output

```text
X[flat 3]: 3 -> 4
Y: [1, 1, 2, 4] -> [1, 1, 2, 4]
changed = 5
first [0, 0, 0, 2]: 1.7 -> 1.91
```

## Try a different input position

```python
probe("test_gridsample_bilinear", 0)
```

```text
X[flat 0]: 0 -> 1
Y: [1, 1, 2, 4] -> [1, 1, 2, 4]
changed = 4
first [0, 0, 0, 0]: 0 -> 0.25
```

## Sources and further reading
- [2025-05-12 · ONNX 1.18.0 · test_gridsample_bilinear](https://github.com/onnx/onnx/tree/v1.18.0/onnx/backend/test/data/node/test_gridsample_bilinear)
- [2025-05-12 · ONNX 1.18.0](https://github.com/onnx/onnx/releases/tag/v1.18.0)
- [GridSample in ONNX — zeros padding](/blog/ai-onnx-gridsample-zeros-padding/)
- [2026-09 tutorial archive](/blog/month/2026-09/)

## Reflections

Each run starts from the original `GridSample` fixture. Perturbing `X` at flat index 3 (`3` to `4`) changes 5 entries in `Y`, compared with 4 at index 0 (`0` to `1`). Both the location and the value at that location can matter. I would isolate them in a third run.

## A question to consider

In `test_gridsample_bilinear`, use the same starting value at indices 3 and 0 and repeat both runs. Would the counts follow the values or the positions?
