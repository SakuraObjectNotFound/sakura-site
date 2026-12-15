---
title: "NegativeLogLikelihoodLoss in ONNX — NCd1d2 with weight"
description: "Overlay the two outputs. Only one spot lights up beyond tolerance. In test_nllloss_NCd1d2_with_weight (opset 22), flat index 270 of input goes from 0.9774951 to 1.977495."
pubDate: 2026-04-26
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["AI Engineering", "ONNX", "Model Testing"]
featured: false
draft: false
summaryZh: "把两份输出叠起来，容差之外只亮一个点。ONNX NegativeLogLikelihoodLoss（opset 22，test_nllloss_NCd1d2_with_weight）中，input 展平后下标 270 处的值从 0.9774951 改为 1.977495。"
---

Labels choose score entries. Weights and reduction determine how selected scores are combined.

At flat index 270 in `input`, change `0.9774951` to `1.977495`. One value changes in `loss`.

## Inputs and operator settings
| Input | Type | Shape | First values |
|---|---|---|---|
| `input` | `float32` | `[3, 5, 6, 6]` | `0.5488135, 0.7151893, 0.6027634, 0.5448832` |
| `target` | `int64` | `[3, 6, 6]` | `1, 4, 0, 0` |
| `weight` | `float32` | `[5]` | `0.5834042, 0.9364681, 0.9407817, 0.05250817` |

Explicit node attributes are `{"reduction": "none"}`.

## Run the experiment
```shell
python -m pip install onnx==1.18.0 numpy==2.2.6 protobuf==5.29.5
```

```python
from onnx_lab import probe

probe("test_nllloss_NCd1d2_with_weight", 270)
```

## What changed in the output

```text
input[flat 270]: 0.9774951 -> 1.977495
loss: [3, 6, 6] -> [3, 6, 6]
changed = 1
first [1, 3, 0]: -0.9196095 -> -1.860391
```

## Try a different input position

```python
probe("test_nllloss_NCd1d2_with_weight", 0)
```

```text
input[flat 0]: 0.5488135 -> 1.548814
loss: [3, 6, 6] -> [3, 6, 6]
changed = 0
```

## Sources and further reading
- [2025-05-12 · ONNX 1.18.0 · test_nllloss_NCd1d2_with_weight](https://github.com/onnx/onnx/tree/v1.18.0/onnx/backend/test/data/node/test_nllloss_NCd1d2_with_weight)
- [2025-05-12 · ONNX 1.18.0](https://github.com/onnx/onnx/releases/tag/v1.18.0)
- [NegativeLogLikelihoodLoss in ONNX — NCd1d2 reduction sum](/blog/ai-onnx-nllloss-ncd1d2-reduction-sum/)
- [2026-04 tutorial archive](/blog/month/2026-04/)

## Reflections

Each run starts from the original `NegativeLogLikelihoodLoss` fixture. Perturbing `input` at flat index 270 (`0.9774951` to `1.977495`) changes one entry in `loss`, compared with 0 at index 0 (`0.5488135` to `1.548814`). Both the location and the value at that location can matter. I would isolate them in a third run.

Compare the inputs here (`float32 [3, 5, 6, 6], int64 [3, 6, 6], float32 [5]`) with those in [`test_nllloss_NCd1d2`](/blog/ai-onnx-nllloss-ncd1d2/) (`float32 [3, 5, 6, 6], int64 [3, 6, 6]`). Map the flat offsets back to coordinates before comparing the two edits.

## A question to consider

In `test_nllloss_NCd1d2_with_weight`, use the same starting value at indices 270 and 0 and repeat both runs. Would the counts follow the values or the positions?
