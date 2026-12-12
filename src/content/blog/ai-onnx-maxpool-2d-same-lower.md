---
title: "MaxPool in ONNX — 2d same lower"
description: "Trace MaxPool on fixture test_maxpool_2d_same_lower at opset 22. Change one element, hold the other feeds fixed and count the output values that move beyond tolerance."
pubDate: 2026-02-13
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["AI Engineering", "ONNX", "Model Testing"]
featured: false
draft: false
summaryZh: "在 ONNX 22 号算子集中观察局部最大池化。固定 test_maxpool_2d_same_lower 的形状与其他输入，改动一个元素，并逐项统计输出差异。"
---

A changed value affects a window only if it changes the winning value or index.

At flat index 1536 in `x`, change `-1.61936` to `-0.61936`. One value changes in `y`.

## Inputs and operator settings
| Input | Type | Shape | First values |
|---|---|---|---|
| `x` | `float32` | `[1, 3, 32, 32]` | `1.764052, 0.4001572, 0.978738, 2.240893` |

Explicit node attributes are `{"auto_pad": "SAME_LOWER", "kernel_shape": [2, 2]}`.

## Run the experiment
```shell
python -m pip install onnx==1.18.0 numpy==2.2.6 protobuf==5.29.5
```

```python
from onnx_lab import probe

probe("test_maxpool_2d_same_lower", 1536)
```

## What changed in the output

```text
x[flat 1536]: -1.61936 -> -0.61936
y: [1, 3, 32, 32] -> [1, 3, 32, 32]
changed = 1
first [0, 1, 16, 0]: -0.8958158 -> -0.61936
```

## Try a different input position

```python
probe("test_maxpool_2d_same_lower", 0)
```

```text
x[flat 0]: 1.764052 -> 2.764052
y: [1, 3, 32, 32] -> [1, 3, 32, 32]
changed = 4
first [0, 0, 0, 0]: 1.764052 -> 2.764052
```

## Sources and further reading
- [2025-05-12 · ONNX 1.18.0 · test_maxpool_2d_same_lower](https://github.com/onnx/onnx/tree/v1.18.0/onnx/backend/test/data/node/test_maxpool_2d_same_lower)
- [2025-05-12 · ONNX 1.18.0](https://github.com/onnx/onnx/releases/tag/v1.18.0)
- [MaxPool in ONNX — with argmax 2d precomputed pads](/blog/ai-onnx-maxpool-with-argmax-2d-precomputed-pads/)
- [2026-02 tutorial archive](/blog/month/2026-02/)

## Reflections

Each run starts from the original `MaxPool` fixture. Perturbing `x` at flat index 1536 (`-1.61936` to `-0.61936`) changes one entry in `y`, compared with 4 at index 0 (`1.764052` to `2.764052`). Both the location and the value at that location can matter. I would isolate them in a third run.

## A question to consider

In `test_maxpool_2d_same_lower`, use the same starting value at indices 1536 and 0 and repeat both runs. Would the counts follow the values or the positions?
