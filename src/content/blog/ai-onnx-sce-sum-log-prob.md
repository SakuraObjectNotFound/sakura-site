---
title: "SoftmaxCrossEntropyLoss in ONNX — sum log prob"
description: "Trace SoftmaxCrossEntropyLoss on fixture test_sce_sum_log_prob at opset 13. Change one element, hold the other feeds fixed and count the output values that move beyond tolerance."
pubDate: 2026-04-22
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["AI Engineering", "ONNX", "Model Testing"]
featured: false
draft: false
summaryZh: "在 ONNX 13 号算子集中观察交叉熵损失。固定 test_sce_sum_log_prob 的形状与其他输入，改动一个元素，并逐项统计输出差异。"
---

A changed class logit can affect the loss even when its class is not the target.

At flat index 7 in `x`, change `0.891773` to `1.891773`. One value changes in `z`. 5 values change in `log_prob`.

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

probe("test_sce_sum_log_prob", 7)
```

## What changed in the output

```text
x[flat 7]: 0.891773 -> 1.891773
z: [] -> []
changed = 1
first []: 4.684155 -> 5.034676
log_prob: [3, 5] -> [3, 5]
changed = 5
first [1, 0]: -1.655161 -> -2.005683
```

## Sources and further reading
- [2025-05-12 · ONNX 1.18.0 · test_sce_sum_log_prob](https://github.com/onnx/onnx/tree/v1.18.0/onnx/backend/test/data/node/test_sce_sum_log_prob)
- [2025-05-12 · ONNX 1.18.0](https://github.com/onnx/onnx/releases/tag/v1.18.0)
- [SoftmaxCrossEntropyLoss in ONNX — mean](/blog/ai-onnx-sce-mean/)
- [2026-04 tutorial archive](/blog/month/2026-04/)

## Reflections
I would put the first checkpoint on `z` at `[]`. It moves from `4.684155` to `5.034676`, with just one value outside the tolerance. Inspecting only the first element can miss that response.

## A question to consider
All 1 values in `z` changed. Can you find an input for which at least one stays the same?
