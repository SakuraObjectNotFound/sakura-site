---
title: "Shrink in ONNX — soft"
description: "Trace Shrink on fixture test_shrink_soft at opset 9. Change one element, hold the other feeds fixed and count the output values that move beyond tolerance."
pubDate: 2026-08-01
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["AI Engineering", "ONNX", "Model Testing"]
featured: false
draft: false
summaryZh: "在 ONNX 9 号算子集中观察收缩阈值。固定 test_shrink_soft 的形状与其他输入，改动一个元素，并逐项统计输出差异。"
---

Values in the dead zone can map to the same output even after a small change.

At flat index 2 in `x`, change `0` to `1`. All values in `y` stay within tolerance.

## Inputs and operator settings
| Input | Type | Shape | First values |
|---|---|---|---|
| `x` | `float32` | `[5]` | `-2, -1, 0, 1` |

Explicit node attributes are `{"bias": 1.5, "lambd": 1.5}`.

## Run the experiment
```shell
python -m pip install onnx==1.18.0 numpy==2.2.6 protobuf==5.29.5
```

```python
from onnx_lab import probe

probe("test_shrink_soft", 2)
```

## What changed in the output

```text
x[flat 2]: 0 -> 1
y: [5] -> [5]
changed = 0
```

## Try a different input position

```python
probe("test_shrink_soft", 0)
```

```text
x[flat 0]: -2 -> -1
y: [5] -> [5]
changed = 1
first [0]: -0.5 -> 0
```

## Sources and further reading
- [2025-05-12 · ONNX 1.18.0 · test_shrink_soft](https://github.com/onnx/onnx/tree/v1.18.0/onnx/backend/test/data/node/test_shrink_soft)
- [2025-05-12 · ONNX 1.18.0](https://github.com/onnx/onnx/releases/tag/v1.18.0)
- [2026-08 tutorial archive](/blog/month/2026-08/)

## Reflections

Each run starts from the original `Shrink` fixture. Perturbing `x` at flat index 2 (`0` to `1`) changes 0 entries in `y`, compared with 1 at index 0 (`-2` to `-1`). Both the location and the value at that location can matter. I would isolate them in a third run.

Compare this run with [`test_shrink_hard`](/blog/ai-onnx-shrink-hard/). Start with `bias` (`1.5` here, omitted there). Check shapes separately from values to see where the setting makes a difference.

## A question to consider

In `test_shrink_soft`, use the same starting value at indices 2 and 0 and repeat both runs. Would the counts follow the values or the positions?
