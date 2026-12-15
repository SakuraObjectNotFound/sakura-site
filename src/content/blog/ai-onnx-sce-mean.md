---
title: "SoftmaxCrossEntropyLoss in ONNX — mean"
description: "Who moved? Take attendance and just one output position answers. In test_sce_mean (opset 13), flat index 7 of x goes from 0.891773 to 1.891773."
pubDate: 2026-04-19
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["AI Engineering", "ONNX", "Model Testing"]
featured: false
draft: false
summaryZh: "谁跟着变了？逐项点名，输出里只有一个位置应声。ONNX SoftmaxCrossEntropyLoss（opset 13，test_sce_mean）中，x 展平后下标 7 处的值从 0.891773 改为 1.891773。"
---

A changed class logit can affect the loss even when its class is not the target.

At flat index 7 in `x`, change `0.891773` to `1.891773`. One value changes in `z`.

## Inputs and operator settings
| Input | Type | Shape | First values |
|---|---|---|---|
| `x` | `float32` | `[3, 5]` | `0.5488135, 0.7151893, 0.6027634, 0.5448832` |
| `y` | `int64` | `[3]` | `1, 4, 3` |

Explicit node attributes are `{"reduction": "mean"}`.

## Run the experiment
```shell
python -m pip install onnx==1.18.0 numpy==2.2.6 protobuf==5.29.5
```

```python
from onnx_lab import probe

probe("test_sce_mean", 7)
```

## What changed in the output

```text
x[flat 7]: 0.891773 -> 1.891773
z: [] -> []
changed = 1
first []: 1.561385 -> 1.678225
```

## Try a different input position

```python
probe("test_sce_mean", 0)
```

```text
x[flat 0]: 0.5488135 -> 1.548814
z: [] -> []
changed = 1
first []: 1.561385 -> 1.657929
```

## Sources and further reading
- [2025-05-12 · ONNX 1.18.0 · test_sce_mean](https://github.com/onnx/onnx/tree/v1.18.0/onnx/backend/test/data/node/test_sce_mean)
- [2025-05-12 · ONNX 1.18.0](https://github.com/onnx/onnx/releases/tag/v1.18.0)
- [SoftmaxCrossEntropyLoss in ONNX — mean weight](/blog/ai-onnx-sce-mean-weight/)
- [2026-04 tutorial archive](/blog/month/2026-04/)

## Reflections

Edits at flat indices 7 and 0 both reach `[]` in `z`. Its original value of `1.561385` becomes `1.678225` and `1.657929` in the separate runs. One output position can respond to more than one input.

## A question to consider

In `test_sce_mean`, change both inputs together. Could you predict the change at `[]` by adding the two separate effects?
