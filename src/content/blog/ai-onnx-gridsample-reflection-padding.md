---
title: "GridSample in ONNX — reflection padding"
description: "Hold the other inputs fixed in test_gridsample_reflection_padding (opset 22) while flat index 3 of X goes from 3 to 4. One input stands up. 6 output positions follow."
pubDate: 2026-10-25
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["AI Engineering", "ONNX", "Model Testing"]
featured: false
draft: false
summaryZh: "在 ONNX GridSample 的 test_gridsample_reflection_padding 样例里，X 展平后下标 3 处的值从 3 改为 4，其余输入不动。输入只动一格，输出却有 6 处跟着起身。"
---

Interpolation mode and boundary handling select which source pixels reach an output.

At flat index 3 in `X`, change `3` to `4`. 6 values change in `Y`.

## Inputs and operator settings
| Input | Type | Shape | First values |
|---|---|---|---|
| `X` | `float32` | `[1, 1, 3, 2]` | `0, 1, 2, 3` |
| `Grid` | `float32` | `[1, 2, 4, 2]` | `-10, -10, -5, -5` |

Explicit node attributes are `{"padding_mode": "reflection"}`.

## Run the experiment
```shell
python -m pip install onnx==1.18.0 numpy==2.2.6 protobuf==5.29.5
```

```python
from onnx_lab import probe

probe("test_gridsample_reflection_padding", 3)
```

## What changed in the output

```text
X[flat 3]: 3 -> 4
Y: [1, 1, 2, 4] -> [1, 1, 2, 4]
changed = 6
first [0, 0, 0, 0]: 2.5 -> 3
```

## Try a different input position

```python
probe("test_gridsample_reflection_padding", 0)
```

```text
X[flat 0]: 0 -> 1
Y: [1, 1, 2, 4] -> [1, 1, 2, 4]
changed = 3
first [0, 0, 0, 1]: 0 -> 1
```

## Sources and further reading
- [2025-05-12 · ONNX 1.18.0 · test_gridsample_reflection_padding](https://github.com/onnx/onnx/tree/v1.18.0/onnx/backend/test/data/node/test_gridsample_reflection_padding)
- [2025-05-12 · ONNX 1.18.0](https://github.com/onnx/onnx/releases/tag/v1.18.0)
- [GridSample in ONNX — bilinear](/blog/ai-onnx-gridsample-bilinear/)
- [2026-10 tutorial archive](/blog/month/2026-10/)

## Reflections

Each run starts from the original `GridSample` fixture. Perturbing `X` at flat index 3 (`3` to `4`) changes 6 entries in `Y`, compared with 3 at index 0 (`0` to `1`). Both the location and the value at that location can matter. I would isolate them in a third run.

## A question to consider

In `test_gridsample_reflection_padding`, use the same starting value at indices 3 and 0 and repeat both runs. Would the counts follow the values or the positions?
