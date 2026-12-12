---
title: "NegativeLogLikelihoodLoss in ONNX — NCd1d2 with weight reduction sum"
description: "Trace NegativeLogLikelihoodLoss on fixture test_nllloss_NCd1d2_with_weight_reduction_sum at opset 22. Change one element, hold the other feeds fixed and count the output values that move beyond tolerance."
pubDate: 2026-09-22
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["AI Engineering", "ONNX", "Model Testing"]
featured: false
draft: false
summaryZh: "在 ONNX 22 号算子集中观察负对数似然损失。固定 test_nllloss_NCd1d2_with_weight_reduction_sum 的形状与其他输入，改动一个元素，并逐项统计输出差异。"
---

Labels choose score entries. Weights and reduction determine how selected scores are combined. The inputs come from the ONNX 1.18.0 node tests. Check the unmodified run against the supplied reference tensors before changing a single value in the first input.

At flat index 270 in `input`, change `0.9774951` to `1.977495`. One value changes in `loss`.

## Inputs and operator settings
| Input | Type | Shape | First values |
|---|---|---|---|
| `input` | `float32` | `[3, 5, 6, 6]` | `0.5488135, 0.7151893, 0.6027634, 0.5448832` |
| `target` | `int64` | `[3, 6, 6]` | `1, 4, 0, 0` |
| `weight` | `float32` | `[5]` | `0.5834042, 0.9364681, 0.9407817, 0.05250817` |

Explicit node attributes are `{"reduction": "sum"}`.

## Run the experiment
In Python 3.13, install the versions below and save the [experiment helper](/labs/onnx_lab.py) as `onnx_lab.py`. Run the Python example in that directory. The ONNX wheel includes the model and reference tensors.
```shell
python -m pip install onnx==1.18.0 numpy==2.2.6 protobuf==5.29.5
```

```python
from onnx_lab import probe

probe("test_nllloss_NCd1d2_with_weight_reduction_sum", 270)
```

## What changed in the output

```text
input[flat 270]: 0.9774951 -> 1.977495
loss: [] -> []
changed = 1
first []: -34.29766 -> -35.23845
```
Floating-point comparisons use relative tolerance 1e-5 and absolute tolerance 1e-6. Integers and booleans are compared exactly. A shape change is reported separately.

## Sources and further reading
- [2025-05-12 · ONNX 1.18.0 · test_nllloss_NCd1d2_with_weight_reduction_sum](https://github.com/onnx/onnx/tree/v1.18.0/onnx/backend/test/data/node/test_nllloss_NCd1d2_with_weight_reduction_sum)
- [2025-05-12 · ONNX 1.18.0](https://github.com/onnx/onnx/releases/tag/v1.18.0)
- [NegativeLogLikelihoodLoss in ONNX — NCd1d2](/blog/ai-onnx-nllloss-ncd1d2/)
- [2026-09 tutorial archive](/blog/month/2026-09/)

## Reflections
I would put the first checkpoint on `loss` at `[]`. It moves from `-34.29766` to `-35.23845`, with just one value outside the tolerance. Inspecting only the first element can miss that response.

## A question to consider
Move the same change to another valid position in `input` if one is available, or try a second value. Which output coordinates do you expect to move, and how would you check?
