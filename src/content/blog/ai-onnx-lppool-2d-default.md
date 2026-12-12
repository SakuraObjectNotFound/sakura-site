---
title: "LpPool in ONNX — 2d default"
description: "Trace LpPool on fixture test_lppool_2d_default at opset 22. Change one element, hold the other feeds fixed and count the output values that move beyond tolerance."
pubDate: 2026-03-05
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["AI Engineering", "ONNX", "Model Testing"]
featured: false
draft: false
summaryZh: "在 ONNX 22 号算子集中观察局部范数池化。固定 test_lppool_2d_default 的形状与其他输入，改动一个元素，并逐项统计输出差异。"
---

The pooling region determines which windows include the changed value.

At flat index 1536 in `x`, change `-1.61936` to `-0.61936`. 2 values change in `y`.

## Inputs and operator settings
| Input | Type | Shape | First values |
|---|---|---|---|
| `x` | `float32` | `[1, 3, 32, 32]` | `1.764052, 0.4001572, 0.978738, 2.240893` |

Explicit node attributes are `{"kernel_shape": [2, 2], "p": 4}`.

## Run the experiment
```shell
python -m pip install onnx==1.18.0 numpy==2.2.6 protobuf==5.29.5
```

```python
from onnx_lab import probe

probe("test_lppool_2d_default", 1536)
```

## What changed in the output

```text
x[flat 1536]: -1.61936 -> -0.61936
y: [1, 3, 31, 31] -> [1, 3, 31, 31]
changed = 2
first [0, 1, 15, 0]: 1.664672 -> 0.9871916
```

## Try a different input position

```python
probe("test_lppool_2d_default", 0)
```

```text
x[flat 0]: 1.764052 -> 2.764052
y: [1, 3, 31, 31] -> [1, 3, 31, 31]
changed = 1
first [0, 0, 0, 0]: 2.252105 -> 2.937031
```

## Sources and further reading
- [2025-05-12 · ONNX 1.18.0 · test_lppool_2d_default](https://github.com/onnx/onnx/tree/v1.18.0/onnx/backend/test/data/node/test_lppool_2d_default)
- [2025-05-12 · ONNX 1.18.0](https://github.com/onnx/onnx/releases/tag/v1.18.0)
- [LpPool in ONNX — 2d strides](/blog/ai-onnx-lppool-2d-strides/)
- [2026-03 tutorial archive](/blog/month/2026-03/)

## Reflections

Each run starts from the original `LpPool` fixture. Perturbing `x` at flat index 1536 (`-1.61936` to `-0.61936`) changes 2 entries in `y`, compared with 1 at index 0 (`1.764052` to `2.764052`). Both the location and the value at that location can matter. I would isolate them in a third run.

Compare this run with [`test_lppool_2d_same_upper`](/blog/ai-onnx-lppool-2d-same-upper/). Start with `auto_pad` (omitted here, `"SAME_UPPER"` there). Check shapes separately from values to see where the setting makes a difference.

## A question to consider

In `test_lppool_2d_default`, use the same starting value at indices 1536 and 0 and repeat both runs. Would the counts follow the values or the positions?
