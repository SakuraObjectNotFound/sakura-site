---
title: "GridSample in ONNX — a one-element change"
description: "Trace GridSample on fixture test_gridsample at opset 22. Change one element, hold the other feeds fixed and count the output values that move beyond tolerance."
pubDate: 2026-02-04
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["AI Engineering", "ONNX", "Model Testing"]
featured: false
draft: false
summaryZh: "在 ONNX 22 号算子集中观察网格采样。固定 test_gridsample 的形状与其他输入，改动一个元素，并逐项统计输出差异。"
---

Interpolation mode and boundary handling select which source pixels reach an output.

At flat index 8 in `X`, change `8` to `9`. 6 values change in `Y`.

## Inputs and operator settings
| Input | Type | Shape | First values |
|---|---|---|---|
| `X` | `float32` | `[1, 1, 4, 4]` | `0, 1, 2, 3` |
| `Grid` | `float32` | `[1, 6, 6, 2]` | `-1, -1, -0.6, -1` |

Explicit node attributes are `{"align_corners": 0, "mode": "linear", "padding_mode": "zeros"}`.

## Run the experiment
```shell
python -m pip install onnx==1.18.0 numpy==2.2.6 protobuf==5.29.5
```

```python
from onnx_lab import probe

probe("test_gridsample", 8)
```

## What changed in the output

```text
X[flat 8]: 8 -> 9
Y: [1, 1, 6, 6] -> [1, 1, 6, 6]
changed = 6
first [0, 0, 2, 0]: 2.2 -> 2.25
```

## Try a different input position

```python
probe("test_gridsample", 0)
```

```text
X[flat 0]: 0 -> 1
Y: [1, 1, 6, 6] -> [1, 1, 6, 6]
changed = 4
first [0, 0, 0, 0]: 0 -> 0.25
```

## Sources and further reading
- [2025-05-12 · ONNX 1.18.0 · test_gridsample](https://github.com/onnx/onnx/tree/v1.18.0/onnx/backend/test/data/node/test_gridsample)
- [2025-05-12 · ONNX 1.18.0](https://github.com/onnx/onnx/releases/tag/v1.18.0)
- [2026-02 tutorial archive](/blog/month/2026-02/)

## Reflections

Each run starts from the original `GridSample` fixture. Perturbing `X` at flat index 8 (`8` to `9`) changes 6 entries in `Y`, compared with 4 at index 0 (`0` to `1`). Both the location and the value at that location can matter. I would isolate them in a third run.

## A question to consider

In `test_gridsample`, use the same starting value at indices 8 and 0 and repeat both runs. Would the counts follow the values or the positions?
