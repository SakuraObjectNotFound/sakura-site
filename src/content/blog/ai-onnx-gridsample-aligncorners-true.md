---
title: "GridSample in ONNX — aligncorners true"
description: "One number edited, 6 output differences to circle. In test_gridsample_aligncorners_true (opset 22), flat index 3 of X goes from 3 to 4."
pubDate: 2026-12-09
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["AI Engineering", "ONNX", "Model Testing"]
featured: false
draft: false
summaryZh: "只动了一个数，输出却要画 6 个圈才能标完。ONNX GridSample（opset 22，test_gridsample_aligncorners_true）中，X 展平后下标 3 处的值从 3 改为 4。"
---

Interpolation mode and boundary handling select which source pixels reach an output.

At flat index 3 in `X`, change `3` to `4`. 6 values change in `Y`.

## Inputs and operator settings
| Input | Type | Shape | First values |
|---|---|---|---|
| `X` | `float32` | `[1, 1, 3, 2]` | `0, 1, 2, 3` |
| `Grid` | `float32` | `[1, 2, 4, 2]` | `-1, -1, -0.5, -0.5` |

Explicit node attributes are `{"align_corners": 1, "mode": "linear"}`.

## Run the experiment
```shell
python -m pip install onnx==1.18.0 numpy==2.2.6 protobuf==5.29.5
```

```python
from onnx_lab import probe

probe("test_gridsample_aligncorners_true", 3)
```

## What changed in the output

```text
X[flat 3]: 3 -> 4
Y: [1, 1, 2, 4] -> [1, 1, 2, 4]
changed = 6
first [0, 0, 0, 1]: 1.25 -> 1.375
```

## Try a different input position

```python
probe("test_gridsample_aligncorners_true", 0)
```

```text
X[flat 0]: 0 -> 1
Y: [1, 1, 2, 4] -> [1, 1, 2, 4]
changed = 4
first [0, 0, 0, 0]: 0 -> 1
```

## Sources and further reading
- [2025-05-12 · ONNX 1.18.0 · test_gridsample_aligncorners_true](https://github.com/onnx/onnx/tree/v1.18.0/onnx/backend/test/data/node/test_gridsample_aligncorners_true)
- [2025-05-12 · ONNX 1.18.0](https://github.com/onnx/onnx/releases/tag/v1.18.0)
- [GridSample in ONNX — reflection padding](/blog/ai-onnx-gridsample-reflection-padding/)
- [2026-12 tutorial archive](/blog/month/2026-12/)

## Reflections

Each run starts from the original `GridSample` fixture. Perturbing `X` at flat index 3 (`3` to `4`) changes 6 entries in `Y`, compared with 4 at index 0 (`0` to `1`). Both the location and the value at that location can matter. I would isolate them in a third run.

## A question to consider

In `test_gridsample_aligncorners_true`, use the same starting value at indices 3 and 0 and repeat both runs. Would the counts follow the values or the positions?
