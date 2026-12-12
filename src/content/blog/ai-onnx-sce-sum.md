---
title: "SoftmaxCrossEntropyLoss in ONNX — sum"
description: "Trace SoftmaxCrossEntropyLoss on fixture test_sce_sum at opset 13. Change one element, hold the other feeds fixed and count the output values that move beyond tolerance."
pubDate: 2026-07-06
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["AI Engineering", "ONNX", "Model Testing"]
featured: false
draft: false
summaryZh: "在 ONNX 13 号算子集中观察交叉熵损失。固定 test_sce_sum 的形状与其他输入，改动一个元素，并逐项统计输出差异。"
---

A changed class logit can affect the loss even when its class is not the target.

At flat index 7 in `x`, change `0.891773` to `1.891773`. One value changes in `z`.

## Inputs and operator settings
| Input | Type | Shape | First values |
|---|---|---|---|
| `x` | `float32` | `[3, 5]` | `0.5488135, 0.7151893, 0.6027634, 0.5448832` |
| `y` | `int64` | `[3]` | `1, 4, 3` |

Explicit node attributes are `{"reduction": "sum"}`.

## Run the experiment
```shell
python -m pip install onnx==1.18.0 numpy==2.2.6 protobuf==5.29.5
```

```python
from onnx_lab import probe

probe("test_sce_sum", 7)
```

## What changed in the output

```text
x[flat 7]: 0.891773 -> 1.891773
z: [] -> []
changed = 1
first []: 4.684155 -> 5.034676
```

## Try a different input position

```python
probe("test_sce_sum", 0)
```

```text
x[flat 0]: 0.5488135 -> 1.548814
z: [] -> []
changed = 1
first []: 4.684155 -> 4.973788
```

## Sources and further reading
- [2025-05-12 · ONNX 1.18.0 · test_sce_sum](https://github.com/onnx/onnx/tree/v1.18.0/onnx/backend/test/data/node/test_sce_sum)
- [2025-05-12 · ONNX 1.18.0](https://github.com/onnx/onnx/releases/tag/v1.18.0)
- [SoftmaxCrossEntropyLoss in ONNX — sum log prob](/blog/ai-onnx-sce-sum-log-prob/)
- [2026-07 tutorial archive](/blog/month/2026-07/)

## Reflections

Edits at flat indices 7 and 0 both reach `[]` in `z`. Its original value of `4.684155` becomes `5.034676` and `4.973788` in the separate runs. One output position can respond to more than one input.

## A question to consider

In `test_sce_sum`, change both inputs together. Could you predict the change at `[]` by adding the two separate effects?
