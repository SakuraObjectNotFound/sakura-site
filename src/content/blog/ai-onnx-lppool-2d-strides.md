---
title: "LpPool in ONNX — 2d strides"
description: "Trace LpPool on fixture test_lppool_2d_strides at opset 22. Change one element, hold the other feeds fixed and count the output values that move beyond tolerance."
pubDate: 2026-02-24
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["AI Engineering", "ONNX", "Model Testing"]
featured: false
draft: false
summaryZh: "在 ONNX 22 号算子集中观察局部范数池化。固定 test_lppool_2d_strides 的形状与其他输入，改动一个元素，并逐项统计输出差异。"
---

The pooling region determines which windows include the changed value.

At flat index 1536 in `x`, change `-1.61936` to `-0.61936`. 2 values change in `y`.

## Inputs and operator settings
| Input | Type | Shape | First values |
|---|---|---|---|
| `x` | `float32` | `[1, 3, 32, 32]` | `1.764052, 0.4001572, 0.978738, 2.240893` |

Explicit node attributes are `{"kernel_shape": [5, 5], "p": 2, "strides": [3, 3]}`.

## Run the experiment
```shell
python -m pip install onnx==1.18.0 numpy==2.2.6 protobuf==5.29.5
```

```python
from onnx_lab import probe

probe("test_lppool_2d_strides", 1536)
```

## What changed in the output

```text
x[flat 1536]: -1.61936 -> -0.61936
y: [1, 3, 10, 10] -> [1, 3, 10, 10]
changed = 2
first [0, 1, 4, 0]: 4.526786 -> 4.272362
```

## Try a different input position

```python
probe("test_lppool_2d_strides", 0)
```

```text
x[flat 0]: 1.764052 -> 2.764052
y: [1, 3, 10, 10] -> [1, 3, 10, 10]
changed = 1
first [0, 0, 0, 0]: 5.645143 -> 6.032888
```

## Sources and further reading
- [2025-05-12 · ONNX 1.18.0 · test_lppool_2d_strides](https://github.com/onnx/onnx/tree/v1.18.0/onnx/backend/test/data/node/test_lppool_2d_strides)
- [2025-05-12 · ONNX 1.18.0](https://github.com/onnx/onnx/releases/tag/v1.18.0)
- [2026-02 tutorial archive](/blog/month/2026-02/)

## Reflections

Each run starts from the original `LpPool` fixture. Perturbing `x` at flat index 1536 (`-1.61936` to `-0.61936`) changes 2 entries in `y`, compared with 1 at index 0 (`1.764052` to `2.764052`). Both the location and the value at that location can matter. I would isolate them in a third run.

Compare this run with [`test_lppool_2d_default`](/blog/ai-onnx-lppool-2d-default/). Start with `kernel_shape` (`[5, 5]` here, `[2, 2]` there). Check shapes separately from values to see where the setting makes a difference.

## A question to consider

In `test_lppool_2d_strides`, use the same starting value at indices 1536 and 0 and repeat both runs. Would the counts follow the values or the positions?
