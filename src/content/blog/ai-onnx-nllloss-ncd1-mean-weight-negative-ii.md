---
title: "NegativeLogLikelihoodLoss in ONNX — NCd1 mean weight negative ii"
description: "Trace NegativeLogLikelihoodLoss on fixture test_nllloss_NCd1_mean_weight_negative_ii at opset 22. Change one element, hold the other feeds fixed and count the output values that move beyond tolerance."
pubDate: 2026-06-09
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["AI Engineering", "ONNX", "Model Testing"]
featured: false
draft: false
summaryZh: "在 ONNX 22 号算子集中观察负对数似然损失。固定 test_nllloss_NCd1_mean_weight_negative_ii 的形状与其他输入，改动一个元素，并逐项统计输出差异。"
---

Archive date 2026-06-09. First published on 2026-12-12.

Labels choose score entries. Weights and reduction determine how selected scores are combined. The inputs come from the ONNX 1.18.0 node tests. Check the unmodified run against the supplied reference tensors before changing a single value in the first input.

## Inspect the inputs and operator attributes
| Input | Type | Shape | First values |
|---|---|---|---|
| `input` | `float32` | `[3, 5, 6]` | `0.5488135, 0.7151893, 0.6027634, 0.5448832` |
| `target` | `int64` | `[3, 6]` | `-1, 0, 3, 2` |
| `weight` | `float32` | `[5]` | `0.2884764, 0.4332881, 0.7561067, 0.3960983` |

Explicit node attributes are `{"ignore_index": -1, "reduction": "mean"}`.

## Reproduce the perturbation
In Python 3.13, install the versions below and save the [experiment helper](/labs/onnx_lab.py) as `onnx_lab.py`. Run the Python example in that directory. The ONNX wheel includes the model and reference tensors.
```shell
python -m pip install onnx==1.18.0 numpy==2.2.6 protobuf==5.29.5
```

```python
from onnx_lab import probe

probe("test_nllloss_NCd1_mean_weight_negative_ii", 45)
```

## See which outputs respond

```text
input[flat 45]: 0.6706378 -> 1.670638
loss: [] -> []
changed = 1
first []: -0.4426596 -> -0.5381241
```
Floating-point comparisons use relative tolerance 1e-5 and absolute tolerance 1e-6. Integers and booleans are compared exactly. A shape change is reported separately.

## Sources and further reading
- [2025-05-12 · ONNX 1.18.0 · test_nllloss_NCd1_mean_weight_negative_ii](https://github.com/onnx/onnx/tree/v1.18.0/onnx/backend/test/data/node/test_nllloss_NCd1_mean_weight_negative_ii)
- [2025-05-12 · ONNX 1.18.0](https://github.com/onnx/onnx/releases/tag/v1.18.0)
- [NegativeLogLikelihoodLoss in ONNX — NCd1d2 with weight](/blog/ai-onnx-nllloss-ncd1d2-with-weight/)
- [2026-06 tutorial archive](/blog/month/2026-06/)

## Reflections
I would put the first checkpoint on `loss` at `[]`. It moves from `-0.4426596` to `-0.5381241`, with 1 positions beyond tolerance in this output. Inspecting only the first element can miss that response.

## A question to consider
Move the same change to another valid position in `input` if one is available, or try a second value. Which output coordinates do you expect to move, and how would you check?
