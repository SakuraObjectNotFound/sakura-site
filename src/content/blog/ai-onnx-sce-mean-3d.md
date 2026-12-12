---
title: "SoftmaxCrossEntropyLoss in ONNX — mean 3d"
description: "Trace SoftmaxCrossEntropyLoss on fixture test_sce_mean_3d at opset 13. Change one element, hold the other feeds fixed and count the output values that move beyond tolerance."
pubDate: 2026-12-11
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["AI Engineering", "ONNX", "Model Testing"]
featured: false
draft: false
summaryZh: "在 ONNX 13 号算子集中观察交叉熵损失。固定 test_sce_mean_3d 的形状与其他输入，改动一个元素，并逐项统计输出差异。"
---

A changed class logit can affect the loss even when its class is not the target. The inputs come from the ONNX 1.18.0 node tests. Check the unmodified run against the supplied reference tensors before changing a single value in the first input.

At flat index 15 in `x`, change `0.0871293` to `1.087129`. One value changes in `z`.

## Inputs and operator settings
| Input | Type | Shape | First values |
|---|---|---|---|
| `x` | `float32` | `[3, 5, 2]` | `0.5488135, 0.7151893, 0.6027634, 0.5448832` |
| `y` | `int64` | `[3, 2]` | `3, 3, 2, 4` |

Explicit node attributes are `{"reduction": "mean"}`.

## Run the experiment
In Python 3.13, install the versions below and save the [experiment helper](/labs/onnx_lab.py) as `onnx_lab.py`. Run the Python example in that directory. The ONNX wheel includes the model and reference tensors.
```shell
python -m pip install onnx==1.18.0 numpy==2.2.6 protobuf==5.29.5
```

```python
from onnx_lab import probe

probe("test_sce_mean_3d", 15)
```

## What changed in the output

```text
x[flat 15]: 0.0871293 -> 1.087129
z: [] -> []
changed = 1
first []: 1.692594 -> 1.721238
```
Floating-point comparisons use relative tolerance 1e-5 and absolute tolerance 1e-6. Integers and booleans are compared exactly. A shape change is reported separately.

## Sources and further reading
- [2025-05-12 · ONNX 1.18.0 · test_sce_mean_3d](https://github.com/onnx/onnx/tree/v1.18.0/onnx/backend/test/data/node/test_sce_mean_3d)
- [2025-05-12 · ONNX 1.18.0](https://github.com/onnx/onnx/releases/tag/v1.18.0)
- [SoftmaxCrossEntropyLoss in ONNX — none](/blog/ai-onnx-sce-none/)
- [2026-12 tutorial archive](/blog/month/2026-12/)

## Reflections
I would put the first checkpoint on `z` at `[]`. It moves from `1.692594` to `1.721238`, with just one value outside the tolerance. Inspecting only the first element can miss that response.

## A question to consider
Move the same change to another valid position in `x` if one is available, or try a second value. Which output coordinates do you expect to move, and how would you check?
